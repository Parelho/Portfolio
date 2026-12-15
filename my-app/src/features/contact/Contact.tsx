import { useState, type FormEvent } from "react";

const formId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? "";
const formIsConfigured = /^[a-z0-9]+$/i.test(formId);
const fieldClass =
  "mt-2 block w-full rounded-lg border border-white/20 bg-neutral-950 px-3 py-2.5 text-white focus:border-sky-200 focus:outline-none";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || !formIsConfigured) return;

    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="contact-title" className="px-6 pt-32 pb-16">
      <div className="mx-auto max-w-xl">
        <h2 id="contact-title" className="text-center text-4xl font-bold sm:text-5xl">
          Contato
        </h2>

        {formIsConfigured ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-white/12 bg-white/4 p-5 sm:p-7">
            <label className="block">
              Nome
              <input className={fieldClass} name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label className="block">
              E-mail
              <input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="block">
              Celular <span className="text-sm text-neutral-400">(opcional)</span>
              <input className={fieldClass} name="phone" type="tel" autoComplete="tel" maxLength={32} />
            </label>
            <label className="block">
              Mensagem
              <textarea className={fieldClass} name="message" rows={5} required maxLength={3000} />
            </label>
            <input type="hidden" name="_gotcha" />
            <p className="text-sm leading-relaxed text-neutral-400">
              Usarei seus dados para responder à mensagem. O envio é processado pelo Formspree.
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-full bg-sky-100 px-5 py-2.5 font-semibold text-neutral-950 hover:bg-sky-200 disabled:opacity-60"
            >
              {status === "sending" ? "Enviando…" : "Enviar mensagem"}
            </button>
            <div role="status" className="text-sm">
              {status === "sent" && <p className="text-emerald-300">Mensagem enviada. Obrigado pelo contato!</p>}
              {status === "error" && <p className="text-rose-300">Não foi possível enviar. Tente novamente.</p>}
            </div>
          </form>
        ) : (
          <p className="mt-8 text-center text-neutral-300">
            Entre em contato pelo{" "}
            <a className="text-sky-100 underline" href="https://www.linkedin.com/in/vinicius-parelho/">
              LinkedIn
            </a>.
          </p>
        )}
      </div>
    </section>
  );
}
