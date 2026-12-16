"use client";
import { useRef, useState } from "react";

const steps = [
  { id: "name", label: "What should we call you?", type: "text" },
  { id: "email", label: "Where can we reach you?", type: "email" },
  { id: "brief", label: "What are you making?", type: "text" },
];

// Three-step form. The final step posts to /api/contact, which still returns 501 until Resend is connected.
export default function Contact() {
  const [step, setStep] = useState(0);
  const [vals, setVals] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const input = useRef<HTMLInputElement>(null);
  const s = steps[step], last = step === steps.length - 1;

  async function next(e: React.FormEvent) {
    e.preventDefault();
    if (!last) { setStep(step + 1); return; }
    setStatus("sending");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(vals) });
      setStatus(r.ok ? "sent" : "error");
    } catch { setStatus("error"); }
  }

  return (
    <section id="contact" className="bg-azure px-[4vw] py-28 text-mist">
      <h2 className="mb-16 font-display text-[clamp(3rem,7.8vw,7rem)] font-bold leading-[.9] tracking-[-.05em]">GOT SOMETHING GOOD IN MIND?</h2>
      {status === "sent" ? <p className="font-display text-3xl font-medium">Thanks, we’ll be in touch.</p> : (
        <form onSubmit={next} className="flex max-w-[900px] flex-col items-stretch gap-8 md:flex-row md:items-end md:gap-12">
          <div className="flex-1">
            <p className="mb-3">Step {step + 1} of {steps.length}</p>
            <label htmlFor={s.id} className="block font-display text-[1.75rem] font-medium">{s.label}</label>
            <input key={s.id} id={s.id} ref={input} type={s.type} required autoFocus={step > 0} value={vals[s.id] ?? ""}
              onChange={(e) => setVals({ ...vals, [s.id]: e.target.value })}
              className="mt-3 w-full border-0 border-b-[3px] border-mist bg-transparent py-3 text-3xl text-mist outline-none focus-visible:border-sky" />
            {status === "error" && <p role="alert" className="mt-4">Sending isn’t available yet. Please try again later.</p>}
          </div>
          <div className="flex gap-3">
            {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="rounded-full border border-mist px-7 py-[18px] font-semibold">Back</button>}
            <button type="submit" disabled={status === "sending"} className="rounded-full bg-mist px-9 py-[18px] font-semibold text-ink">{last ? "Send" : "Next"}</button>
          </div>
        </form>
      )}
    </section>
  );
}
