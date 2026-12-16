import { getStore } from "@netlify/blobs";
import initialMenu from "../../menu.json" with { type: "json" };

export default async (req) => {
  const store = getStore("kings-cafe-menu");
  if (req.method === "GET") {
    try {
      const saved = await store.get("menu", { type: "json" });
      return Response.json(saved || initialMenu);
    } catch { return Response.json(initialMenu); }
  }
  if (req.method === "PUT") {
    const expected = Netlify.env.get("ADMIN_PASSWORD");
    if (!expected || req.headers.get("x-admin-password") !== expected)
      return new Response("Unauthorized", { status: 401 });
    let data;
    try { data = await req.json(); } catch { return new Response("Invalid JSON", { status: 400 }); }
    for (const key of ["pizzas","burgers","sandwiches","momos","starters","beverages","toppings"])
      if (!Array.isArray(data[key])) return new Response(`Invalid ${key}`, { status: 400 });
    data.settings = data.settings || initialMenu.settings;
    await store.setJSON("menu", data);
    return Response.json(data);
  }
  return new Response("Method not allowed", { status: 405 });
};
export const config = { path: "/.netlify/functions/menu" };
