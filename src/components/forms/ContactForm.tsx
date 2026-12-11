"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import type { ApiActionResponse } from "@/types/forms";

interface ContactResponseData {
  referenceId: string;
  deliveredExternally: boolean;
}

export function ContactForm() {
  const [formLoadedAt, setFormLoadedAt] = useState<number>(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot anti-spam

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [status, setStatus] = useState<{
    type: "success" | "info" | "error";
    message: string;
    referenceId?: string;
  } | null>(null);

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          acceptPrivacy,
          website,
          submittedAt: formLoadedAt,
        }),
      });

      const result = (await response.json()) as ApiActionResponse<ContactResponseData>;

      if (!response.ok || !result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setStatus({
          type: "error",
          message:
            result.message || "No se pudo enviar tu consulta. Revisa los datos.",
        });
        return;
      }

      setStatus({
        type:
          result.code === "VALIDATED_NO_EXTERNAL_PROVIDER" ? "info" : "success",
        message: result.message,
        referenceId: result.data?.referenceId,
      });

      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setAcceptPrivacy(false);
    } catch {
      setStatus({
        type: "error",
        message: "Error de red al conectar con el servidor. Inténtalo de nuevo.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-[#E2D9C8] bg-white p-6 sm:p-8"
      noValidate
    >
      <div>
        <h2 className="font-editorial text-2xl font-semibold text-[#3C1E11]">
          Envíanos un mensaje
        </h2>
        <p className="mt-1.5 text-sm text-[#6B5446]">
          ¿Dudas sobre tipos de huevo, disponibilidad o pedidos recurrentes? Escríbenos y te
          responderemos con cercanía.
        </p>
      </div>

      {status && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed ${
            status.type === "success"
              ? "border-[#8A4F00]/40 bg-[#FFF4D1] text-[#3C1E11]"
              : status.type === "info"
                ? "border-[#8A6540]/40 bg-[#F3EAD8] text-[#2A1A10]"
                : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          {status.type === "error" ? (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <div>
            <p>{status.message}</p>
            {status.referenceId && (
              <p className="mt-1 font-mono text-xs font-semibold">
                Referencia: {status.referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Campo trampa anti-spam (honeypot) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Sitio web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
          >
            Nombre *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
          >
            Correo electrónico *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
          >
            Teléfono (opcional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
          >
            Asunto *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ej.: Consulta sobre tipos de huevo o pedidos"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 text-sm text-[#2A1A10]"
          />
          {fieldErrors.subject?.[0] && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.subject[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold tracking-[0.08em] text-[#3C1E11] uppercase"
        >
          Mensaje *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntanos en qué podemos ayudarte..."
          className="mt-1.5 w-full rounded-xl border border-[#D8CCB7] bg-[#FAF7F2] px-3.5 py-3 text-sm text-[#2A1A10]"
        />
        {fieldErrors.message?.[0] && (
          <p className="mt-1 text-xs text-red-700">{fieldErrors.message[0]}</p>
        )}
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#6B5446]">
        <input
          type="checkbox"
          checked={acceptPrivacy}
          onChange={(e) => setAcceptPrivacy(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#D8CCB7] accent-[#3C1E11]"
        />
        <span>
          He leído y acepto la{" "}
          <Link
            href="/legal/politica-privacidad"
            className="font-semibold text-[#3C1E11] underline"
          >
            Política de privacidad
          </Link>{" "}
          para que atendáis mi consulta.
        </span>
      </label>
      {fieldErrors.acceptPrivacy?.[0] && (
        <p className="text-xs text-red-700">{fieldErrors.acceptPrivacy[0]}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#3C1E11] px-7 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2A140B] disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? "Enviando consulta..." : "Enviar consulta"}</span>
      </button>
    </form>
  );
}
