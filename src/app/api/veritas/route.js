export async function POST(req) {
  const body = await req.json();
  const sheetUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!sheetUrl) {
    return new Response("Missing Google Sheet URL", { status: 500 });
  }

  const res = await fetch(sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return res.ok
    ? new Response("OK", { status: 200 })
    : new Response("Failed to forward to Google Sheets", { status: 500 });
}
