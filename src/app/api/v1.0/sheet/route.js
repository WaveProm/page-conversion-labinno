export async function POST(req) {
  try {
    const payload = await req.json();
    const sheetUrl =
      "https://script.google.com/macros/s/AKfycbwMD19QfsvUjA0ljRqeWyHTjjMyGqwZfxSxrD0jYb2GlQ-Dpw9946V6CVyv2TpOehP27w/exec";

    const response = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: "Failed to send to sheet" }, { status: 500 });
  }
}
