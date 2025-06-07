export async function POST(req) {
  const body = await req.json();

  const sheetUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  if (!sheetUrl) {
    return new Response("Missing Google Sheet URL", { status: 500 });
  }

  const response = await fetch(sheetUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return new Response("Failed to forward to Google Sheets", { status: 500 });
  }

  return new Response("OK", { status: 200 });
}
