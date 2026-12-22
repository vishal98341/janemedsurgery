/* Receives the consultation form and emails it to JaneMED.
   Needs these Vercel environment variables (the mailbox that sends the email):
   SMTP_HOST, SMTP_USER, SMTP_PASS, and optionally SMTP_PORT (465 by default, or 587).
   Optional ENQUIRY_TO changes who receives enquiries. Enquiry contents are never logged. */
const nodemailer = require("nodemailer");

const FIELDS = [
  ["name", "Name", 120], ["email", "Email", 200], ["phone", "Phone / WhatsApp", 60], ["country", "Country", 80],
  ["proc", "Procedure", 80], ["method", "Preferred consultation", 40], ["time", "Timeframe", 60],
  ["prev", "Previous surgery", 20], ["cond", "Medical conditions", 3000], ["msg", "Message", 5000]
];
const LONG = new Set(["cond", "msg"]);

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false }); }

  // Only accept the form from this website
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  let from = "";
  try { from = new URL(req.headers.origin).host; } catch {}
  if (from !== host) return res.status(403).json({ ok: false });

  let body;
  try { body = typeof req.body === "string" ? JSON.parse(req.body) : req.body; } catch {}
  if (!body || typeof body !== "object") return res.status(400).json({ ok: false });
  if (body.website) return res.status(200).json({ ok: true }); // hidden field: only spam robots fill it in

  const v = {};
  for (const [k, , max] of FIELDS) {
    const s = typeof body[k] === "string" ? body[k].trim().slice(0, max) : "";
    v[k] = LONG.has(k) ? s : s.replace(/[\r\n\t]+/g, " ");
  }
  if (!v.name || !v.country || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v.email) || body.consent !== true)
    return res.status(400).json({ ok: false });

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Enquiry form: SMTP_HOST, SMTP_USER or SMTP_PASS is missing in Vercel.");
    return res.status(503).json({ ok: false });
  }
  const port = Number(process.env.SMTP_PORT) || 465;
  try {
    await nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port !== 587, requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 7000, greetingTimeout: 7000, socketTimeout: 8000
    }).sendMail({
      from: { name: "JaneMED website", address: SMTP_USER },
      to: process.env.ENQUIRY_TO || "info@janemedsurgical.com",
      replyTo: { name: v.name, address: v.email },
      subject: `Consultation enquiry: ${v.name} (${v.country})`,
      text: "New consultation request from the website.\n\n"
        + FIELDS.map(([k, label]) => `${label}: ${v[k] || "Not specified"}`).join("\n")
        + "\n\nPress Reply to answer this person directly."
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Enquiry form: email could not be sent.", e.code || "", e.responseCode || "");
    return res.status(502).json({ ok: false });
  }
};
