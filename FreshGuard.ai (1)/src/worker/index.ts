import { Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import {
  getOAuthRedirectUrl,
  exchangeCodeForSessionToken,
  deleteSession,
  authMiddleware,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono<{ Bindings: Env }>();

// Authentication endpoints
app.get("/api/oauth/google/redirect_url", async (c) => {
  const redirectUrl = await getOAuthRedirectUrl("google", {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get("/api/logout", async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === "string") {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// User profile endpoints
app.get("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user")!;
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE user_id = ?"
  )
    .bind(user.id)
    .first();

  if (!profile) {
    // Create default profile
    const result = await c.env.DB.prepare(
      "INSERT INTO user_profiles (user_id, household_name) VALUES (?, ?)"
    )
      .bind(user.id, null)
      .run();

    const newProfile = await c.env.DB.prepare(
      "SELECT * FROM user_profiles WHERE id = ?"
    )
      .bind(result.meta.last_row_id)
      .first();

    return c.json(newProfile);
  }

  return c.json(profile);
});

const updateProfileSchema = z.object({
  household_name: z.string().optional(),
});

app.put(
  "/api/profile",
  authMiddleware,
  zValidator("json", updateProfileSchema),
  async (c) => {
    const user = c.get("user")!;
    const body = c.req.valid("json");

    await c.env.DB.prepare(
      "UPDATE user_profiles SET household_name = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?"
    )
      .bind(body.household_name, user.id)
      .run();

    const profile = await c.env.DB.prepare(
      "SELECT * FROM user_profiles WHERE user_id = ?"
    )
      .bind(user.id)
      .first();

    return c.json(profile);
  }
);

// Food items endpoints
app.get("/api/food-items", authMiddleware, async (c) => {
  const user = c.get("user")!;
  
  const { results } = await c.env.DB.prepare(
    "SELECT * FROM food_items WHERE user_id = ? ORDER BY expiry_date ASC, created_at DESC"
  )
    .bind(user.id)
    .all();

  return c.json(results);
});

const createFoodItemSchema = z.object({
  name: z.string().min(1),
  category: z.string().optional(),
  expiry_date: z.string().optional(),
  purchase_date: z.string().optional(),
  quantity: z.string().optional(),
  status: z.string().optional(),
  notes: z.string().optional(),
  image_key: z.string().optional(),
});

app.post(
  "/api/food-items",
  authMiddleware,
  zValidator("json", createFoodItemSchema),
  async (c) => {
    const user = c.get("user")!;
    const body = c.req.valid("json");

    // Calculate status based on expiry date
    let status = body.status || "fresh";
    if (body.expiry_date) {
      const expiryDate = new Date(body.expiry_date);
      const today = new Date();
      const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysUntilExpiry < 0) {
        status = "expired";
      } else if (daysUntilExpiry <= 5) {
        status = "near_expiry";
      } else {
        status = "fresh";
      }
    }

    const result = await c.env.DB.prepare(
      `INSERT INTO food_items (user_id, name, category, expiry_date, purchase_date, quantity, status, notes, image_key) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        user.id,
        body.name,
        body.category || null,
        body.expiry_date || null,
        body.purchase_date || null,
        body.quantity || null,
        status,
        body.notes || null,
        body.image_key || null
      )
      .run();

    const newItem = await c.env.DB.prepare(
      "SELECT * FROM food_items WHERE id = ?"
    )
      .bind(result.meta.last_row_id)
      .first();

    return c.json(newItem, 201);
  }
);

const updateFoodItemSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().optional(),
  expiry_date: z.string().optional(),
  purchase_date: z.string().optional(),
  quantity: z.string().optional(),
  status: z.string().optional(),
  notes: z.string().optional(),
  image_key: z.string().optional(),
});

app.put(
  "/api/food-items/:id",
  authMiddleware,
  zValidator("json", updateFoodItemSchema),
  async (c) => {
    const user = c.get("user")!;
    const id = c.req.param("id");
    const body = c.req.valid("json");

    // Verify ownership
    const existing = await c.env.DB.prepare(
      "SELECT * FROM food_items WHERE id = ? AND user_id = ?"
    )
      .bind(id, user.id)
      .first();

    if (!existing) {
      return c.json({ error: "Food item not found" }, 404);
    }

    // Calculate status if expiry date is provided
    let status = body.status;
    if (body.expiry_date) {
      const expiryDate = new Date(body.expiry_date);
      const today = new Date();
      const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysUntilExpiry < 0) {
        status = "expired";
      } else if (daysUntilExpiry <= 5) {
        status = "near_expiry";
      } else {
        status = "fresh";
      }
    }

    const updates = [];
    const bindings = [];

    if (body.name !== undefined) {
      updates.push("name = ?");
      bindings.push(body.name);
    }
    if (body.category !== undefined) {
      updates.push("category = ?");
      bindings.push(body.category);
    }
    if (body.expiry_date !== undefined) {
      updates.push("expiry_date = ?");
      bindings.push(body.expiry_date);
    }
    if (body.purchase_date !== undefined) {
      updates.push("purchase_date = ?");
      bindings.push(body.purchase_date);
    }
    if (body.quantity !== undefined) {
      updates.push("quantity = ?");
      bindings.push(body.quantity);
    }
    if (status !== undefined) {
      updates.push("status = ?");
      bindings.push(status);
    }
    if (body.notes !== undefined) {
      updates.push("notes = ?");
      bindings.push(body.notes);
    }
    if (body.image_key !== undefined) {
      updates.push("image_key = ?");
      bindings.push(body.image_key);
    }

    updates.push("updated_at = CURRENT_TIMESTAMP");

    await c.env.DB.prepare(
      `UPDATE food_items SET ${updates.join(", ")} WHERE id = ? AND user_id = ?`
    )
      .bind(...bindings, id, user.id)
      .run();

    const updatedItem = await c.env.DB.prepare(
      "SELECT * FROM food_items WHERE id = ?"
    )
      .bind(id)
      .first();

    return c.json(updatedItem);
  }
);

app.delete("/api/food-items/:id", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const id = c.req.param("id");

  // Verify ownership
  const existing = await c.env.DB.prepare(
    "SELECT * FROM food_items WHERE id = ? AND user_id = ?"
  )
    .bind(id, user.id)
    .first();

  if (!existing) {
    return c.json({ error: "Food item not found" }, 404);
  }

  // Delete associated image if exists
  if (existing.image_key) {
    try {
      await c.env.R2_BUCKET.delete(existing.image_key as string);
    } catch (error) {
      console.error("Failed to delete image from R2:", error);
    }
  }

  await c.env.DB.prepare("DELETE FROM food_items WHERE id = ? AND user_id = ?")
    .bind(id, user.id)
    .run();

  return c.json({ success: true });
});

// Image upload endpoint
app.post("/api/upload-image", authMiddleware, async (c) => {
  const user = c.get("user")!;
  const formData = await c.req.formData();
  const file = formData.get("image") as File;

  if (!file) {
    return c.json({ error: "No file provided" }, 400);
  }

  // Generate unique key
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(7);
  const extension = file.name.split(".").pop() || "jpg";
  const key = `food-images/${user.id}/${timestamp}-${randomString}.${extension}`;

  // Upload to R2
  await c.env.R2_BUCKET.put(key, file.stream(), {
    httpMetadata: {
      contentType: file.type,
    },
  });

  return c.json({ key, url: `/api/images/${key}` });
});

// Image retrieval endpoint
app.get("/api/images/*", async (c) => {
  const key = c.req.path.replace("/api/images/", "");
  const object = await c.env.R2_BUCKET.get(key);

  if (!object) {
    return c.json({ error: "Image not found" }, 404);
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000");

  return c.body(object.body, { headers });
});

export default app;
