import type { NextApiRequest, NextApiResponse } from "next";

type Payload = {
  name: string;
  email: string;
  message: string;
};

type ApiResponse =
  | { ok: true }
  | { ok: false; fallback: boolean; reason: string };

function parseBody(req: NextApiRequest): unknown {
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body) as unknown;
    } catch {
      return null;
    }
  }

  return req.body;
}

const MAX_MESSAGE = 3000;

function escapeHtml(raw: string) {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function validate(payload: Payload): string | null {
  const { name, email, message } = payload;

  if (typeof name !== "string" || name.trim().length < 2 || name.length > 120) {
    return "invalid_name";
  }
  const emailTrim = typeof email === "string" ? email.trim() : "";
  if (
    emailTrim.length === 0 ||
    emailTrim.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)
  ) {
    return "invalid_email";
  }

  const msgTrim = typeof message === "string" ? message.trim() : "";
  if (msgTrim.length < 10 || msgTrim.length > MAX_MESSAGE) {
    return "invalid_message";
  }

  return null;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      ok: false,
      fallback: false,
      reason: "method",
    });
  }

  const parsed = parseBody(req);
  if (parsed === null) {
    return res.status(400).json({
      ok: false,
      fallback: false,
      reason: "json",
    });
  }

  const payload =
    parsed && typeof parsed === "object"
      ? (parsed as Partial<Payload>)
      : undefined;
  const sanitized: Payload = {
    name: typeof payload?.name === "string" ? payload.name.trim() : "",
    email: typeof payload?.email === "string" ? payload.email.trim() : "",
    message: typeof payload?.message === "string" ? payload.message.trim() : "",
  };

  const invalid = validate(sanitized);
  if (invalid) {
    return res.status(400).json({
      ok: false,
      fallback: false,
      reason: invalid,
    });
  }

  const formspreeId = process.env.CONTACT_FORMSPREE_FORM_ID?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo = process.env.CONTACT_NOTIFY_EMAIL?.trim();

  if (resendKey && notifyTo) {
    const from =
      process.env.CONTACT_EMAIL_FROM?.trim() ||
      "Portfolio <onboarding@resend.dev>";

    const subject = `[Portfolio inquiry] ${sanitized.name}`;
    const htmlLines = escapeHtml(sanitized.message).split(/\r?\n/);
    const html = `
      <p><strong>Name:</strong> ${escapeHtml(sanitized.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(sanitized.email)}</p>
      <p><strong>Message:</strong></p>
      <p>${htmlLines.join("<br />")}</p>
    `.trim();

    const resendResp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        reply_to: sanitized.email,
        to: [notifyTo],
        subject,
        html,
      }),
    });

    if (resendResp.ok) {
      return res.status(200).json({ ok: true });
    }

    return res.status(502).json({
      ok: false,
      fallback: true,
      reason: "resend_failed",
    });
  }

  if (formspreeId) {
    const fsResp = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: sanitized.name,
        email: sanitized.email,
        _replyto: sanitized.email,
        message: sanitized.message,
        _subject: `[Portfolio] ${sanitized.name}`,
      }),
    });

    if (fsResp.ok) {
      return res.status(200).json({ ok: true });
    }

    return res.status(502).json({
      ok: false,
      fallback: true,
      reason: "formspree_failed",
    });
  }

  return res.status(200).json({
    ok: false,
    fallback: true,
    reason: "not_configured",
  });
}
