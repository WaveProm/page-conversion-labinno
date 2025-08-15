import nodemailer from "nodemailer";
import * as yup from "yup";

const serverSchema = yup.object({
  fields: yup
    .object({
      name: yup.string().trim().min(2).max(100).required(),
      email: yup.string().trim().email().required(),
      phone: yup
        .string()
        .trim()
        .matches(/^[\d+\s().-]{6,20}$/)
        .required(),
      message: yup.string().trim().min(10).max(2000).required(),
    })
    .required(),
  data: yup.object().default({}),
});

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function nl2br(str = "") {
  return String(str).replace(/\n/g, "<br/>");
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { fields, data } = await serverSchema.validate(body, {
      abortEarly: false,
    });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // mail.infomaniak.com
      port: Number(process.env.SMTP_PORT), // 465
      secure: true, // true pour 465 (SSL/TLS)
      auth: {
        user: process.env.SMTP_USER, // info@labinno-construction.ch
        pass: process.env.SMTP_PASS, // mot de passe
      },
    });

    const to = process.env.FORM_TO || "contact@labinno-construction.ch";
    const subject = "Nouvelle demande via formulaire";
    const text = `Nouvelle soumission de formulaire

Nom: ${fields.name}
Email: ${fields.email}
Téléphone: ${fields.phone}

Message:
${fields.message}

Meta (data):
${JSON.stringify(data, null, 2)}

Horodatage: ${new Date().toISOString()}`;

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;line-height:1.5">
        <h2 style="margin:0 0 8px">Nouvelle soumission de formulaire</h2>
        <p><strong>Nom:</strong> ${escapeHtml(fields.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>
        <p><strong>Téléphone:</strong> ${escapeHtml(fields.phone)}</p>
        <p><strong>Message:</strong><br/>${nl2br(
          escapeHtml(fields.message)
        )}</p>
        <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
        <p><strong>Meta (data):</strong></p>
        <pre style="background:#f7f7f7;padding:12px;border-radius:8px;overflow:auto">${escapeHtml(
          JSON.stringify(data, null, 2)
        )}</pre>
        <p style="color:#666;font-size:12px">Horodatage: ${new Date().toISOString()}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Formulaire SDB" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
      replyTo: fields.email,
    });

    return Response.json({ ok: true });
  } catch (err) {
    if (err?.name === "ValidationError") {
      const details = {};
      err.inner?.forEach((e) => {
        if (e.path) details[e.path] = e.message;
      });
      return Response.json(
        { error: "Invalid payload", details },
        { status: 400 }
      );
    }
    console.error("send-email error:", err);
    return Response.json({ error: "Mail send failed" }, { status: 500 });
  }
}
