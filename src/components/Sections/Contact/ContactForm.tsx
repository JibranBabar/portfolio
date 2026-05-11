import { FC, memo, useCallback, useMemo, useState } from "react";

import { CONTACT_INBOX_EMAIL } from "../../../data/data";

interface FormData {
  name: string;
  email: string;
  message: string;
}

type ContactApiResponse =
  | { ok: true }
  | { ok: false; fallback: boolean; reason: string };

const MAX_MESSAGE = 3000;

const ContactForm: FC = memo(() => {
  const defaultData = useMemo(
    () => ({
      name: "",
      email: "",
      message: "",
    }),
    [],
  );

  const [data, setData] = useState<FormData>(defaultData);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(
      event: React.ChangeEvent<T>,
    ): void => {
      const { name, value } = event.target;
      setData((previous) => ({ ...previous, [name]: value }));
    },
    [],
  );

  const openMailtoFallback = useCallback(() => {
    const subject = `[Portfolio] Message from ${data.name}`;
    const bodyLines = [
      `From: ${data.name}`,
      `Email: ${data.email}`,
      "",
      data.message,
    ];

    const mailtoUrl = `mailto:${CONTACT_INBOX_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;
  }, [data]);

  const handleSendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      setErrorMessage(null);
      setStatus("submitting");

      try {
        const apiResponse = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        let payload: ContactApiResponse | undefined;
        try {
          payload = (await apiResponse.json()) as ContactApiResponse;
        } catch {
          payload = undefined;
        }

        if (payload?.ok) {
          setStatus("success");
          setData(defaultData);
          return;
        }

        if (payload && "fallback" in payload && payload.fallback) {
          openMailtoFallback();
          setStatus("idle");
          return;
        }

        setStatus("error");

        switch (payload?.reason) {
          case "invalid_name":
            setErrorMessage("Please enter a valid name.");
            break;
          case "invalid_email":
            setErrorMessage("Please enter a valid email address.");
            break;
          case "invalid_message":
            setErrorMessage(
              `Message should be meaningful (10–${MAX_MESSAGE} characters).`,
            );
            break;
          default:
            setErrorMessage(
              "Could not submit the form. Configure Resend / Formspree (see README) or use Email below.",
            );
        }
      } catch {
        openMailtoFallback();
        setStatus("idle");
      }
    },
    [data, defaultData, openMailtoFallback],
  );

  const inputClasses =
    "rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-neutral-100 shadow-inner shadow-black/10 placeholder:text-neutral-500 focus:border-orange-400/50 focus:outline-none focus:ring-2 focus:ring-orange-500/40";

  return (
    <form
      className="grid min-h-[320px] grid-cols-1 gap-y-4 rounded-2xl border border-white/10 bg-neutral-950/45 p-6 shadow-card ring-1 ring-white/10 backdrop-blur-xl sm:p-7"
      method="POST"
      onSubmit={handleSendMessage}
    >
      <p className="text-xs leading-relaxed text-neutral-400">
        Submits to <span className="text-neutral-300">/api/contact</span>.
        Backend email is optional (
        <span className="text-neutral-300">Resend</span> or{" "}
        <span className="text-neutral-300">Formspree</span>). If unset, opens
        your mail app.
      </p>
      <input
        className={inputClasses}
        name="name"
        onChange={onChange}
        placeholder="Name"
        required
        type="text"
      />
      <input
        autoComplete="email"
        className={inputClasses}
        name="email"
        onChange={onChange}
        placeholder="Email"
        required
        type="email"
      />
      <textarea
        className={inputClasses}
        maxLength={MAX_MESSAGE}
        minLength={10}
        name="message"
        onChange={onChange}
        placeholder="Message"
        required
        rows={6}
      />
      {errorMessage ? (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      ) : null}
      {status === "success" ? (
        <p className="text-sm text-green-400" role="status">
          Thanks — your note was delivered. I will get back when I can.
        </p>
      ) : null}
      <button
        aria-busy={status === "submitting"}
        aria-label="Submit contact form"
        className="w-max rounded-full border border-orange-400/90 bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 outline-none transition hover:bg-orange-400 focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={status === "submitting"}
        type="submit"
      >
        {status === "submitting" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
});

ContactForm.displayName = "ContactForm";
export default ContactForm;
