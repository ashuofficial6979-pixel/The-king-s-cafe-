
import { getStore } from "@netlify/blobs";
import initialMenu from "../../menu.json" with { type: "json" };

const store = getStore("kings-cafe-menu");

function json(data, status = 200) {
  return Response.json(data, { status });
}

function authorized(req) {
  const expected = Netlify.env.get("ADMIN_PASSWORD");
  return expected && req.headers.get("x-admin-password") === expected;
}

export default async (req) => {
  const url = new URL(req.url);

  // CUSTOMER: Display uploaded image
  if (req.method === "GET" && url.searchParams.has("image")) {
    const id = url.searchParams.get("image");

    if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id)) {
      return new Response("Invalid image ID", { status: 400 });
    }

    const result = await store.getWithMetadata("image-" + id, {
      type: "arrayBuffer"
    });

    if (!result || !result.data) {
      return new Response("Image not found", { status: 404 });
    }

    return new Response(result.data, {
      headers: {
        "Content-Type": result.metadata?.contentType || "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    });
  }

  // CUSTOMER: Get menu
  if (req.method === "GET") {
    try {
      const saved = await store.get("menu", { type: "json" });
      return json(saved || initialMenu);
    } catch (error) {
      console.error("Menu read error:", error);
      return json(initialMenu);
    }
  }

  // ADMIN: Check password
  if (!authorized(req)) {
    return new Response("Unauthorized", { status: 401 });
  }

  // ADMIN: Upload image
  if (req.method === "POST") {
    try {
      const form = await req.formData();
      const file = form.get("image");
      const id = form.get("id");

      if (!file || typeof file.arrayBuffer !== "function") {
        return new Response("Image missing", { status: 400 });
      }

      if (!/^[a-zA-Z0-9_-]{1,100}$/.test(id || "")) {
        return new Response("Invalid image ID", { status: 400 });
      }

      const allowed = [
        "image/jpeg",
        "image/png",
        "image/webp"
      ];

      if (!allowed.includes(file.type)) {
        return new Response("Only JPG, PNG and WebP images allowed", {
          status: 400
        });
      }

      if (file.size > 4 * 1024 * 1024) {
        return new Response("Image must be under 4 MB", {
          status: 400
        });
      }

      await store.set("image-" + id, await file.arrayBuffer(), {
        metadata: {
          contentType: file.type
        }
      });

      return json({
        success: true,
        imageUrl: "/.netlify/functions/menu?image=" + id
      });

    } catch (error) {
      console.error("Image upload error:", error);
      return new Response("Image upload failed", { status: 500 });
    }
  }

  // ADMIN: Save menu
  if (req.method === "PUT") {
    let data;

    try {
      data = await req.json();
    } catch {
      return new Response("Invalid JSON", { status: 400 });
    }

    for (const key of [
      "pizzas",
      "burgers",
      "sandwiches",
      "momos",
      "starters",
      "beverages",
      "toppings"
    ]) {
      if (!Array.isArray(data[key])) {
        return new Response("Invalid " + key, { status: 400 });
      }
    }

    data.settings = data.settings || initialMenu.settings;

    try {
      await store.setJSON("menu", data);
      return json(data);
    } catch (error) {
      console.error("Menu save error:", error);
      return new Response("Menu save failed", { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/.netlify/functions/menu"
};
