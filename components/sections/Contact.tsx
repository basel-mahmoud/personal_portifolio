"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  body: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const whatsappUrl = "https://wa.me/971501459005";
  const emailUrl = "mailto:baselsemsam@gmail.com";
  const resumeUrl = "/resume/Basel-Mahmoud-CV.pdf";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="border-b border-border bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <SectionLabel label="Contact" />

        <div className="mx-auto mt-10 max-w-3xl border border-border bg-background px-6 py-12 text-center md:px-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-text-secondary">
            Get In Touch
          </p>
          <TextReveal
            text="Ready to build something meaningful?"
            as="h2"
            className="mt-4 font-serif text-5xl leading-[0.95] text-text-primary md:text-6xl"
          />
          <motion.p
            className="mx-auto mt-4 max-w-xl text-base text-text-secondary"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Open for freelance collaborations and full-time opportunities. I usually reply within a day.
          </motion.p>
          <p className="mt-6 text-lg font-medium text-text-primary">
            baselsemsam@gmail.com
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-accent bg-accent px-5 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-surface-bright transition-colors hover:bg-accent-dim"
              data-hoverable
            >
              WhatsApp
            </a>
            <a
              href={emailUrl}
              className="border border-border bg-surface px-5 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-text-primary transition-colors hover:border-accent/45"
              data-hoverable
            >
              Email
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border bg-surface px-5 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-text-primary transition-colors hover:border-accent/45"
              data-hoverable
            >
              Resume
            </a>
          </div>

          <details className="mx-auto mt-8 max-w-xl border border-border bg-surface text-left">
            <summary className="cursor-pointer px-4 py-3 font-sans text-[11px] uppercase tracking-[0.18em] text-text-secondary">
              Send a detailed message
            </summary>
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 border-t border-border px-4 py-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block font-sans text-[11px] uppercase tracking-[0.15em] text-text-secondary"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  className="w-full border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-accent"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block font-sans text-[11px] uppercase tracking-[0.15em] text-text-secondary"
                >
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="w-full border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-accent"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block font-sans text-[11px] uppercase tracking-[0.15em] text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  {...register("body")}
                  className="w-full resize-none border border-border bg-background px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-accent"
                  placeholder="Tell me about your project..."
                />
                {errors.body && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.body.message}
                  </p>
                )}
              </div>

              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className="flex items-center gap-2 border border-accent bg-accent px-6 py-2 font-sans text-[11px] uppercase tracking-[0.18em] text-surface-bright transition-colors hover:bg-accent-dim disabled:opacity-50"
                  data-hoverable
                >
                  {status === "loading" && <Loader2 size={14} className="animate-spin" />}
                  {status === "success" && <Check size={14} />}
                  {status === "loading"
                    ? "Sending"
                    : status === "success"
                    ? "Sent"
                    : status === "error"
                    ? "Try Again"
                    : "Send Message"}
                </button>
              </MagneticButton>

              {status === "error" && (
                <p className="text-sm text-destructive">
                  Something went wrong. Please try again.
                </p>
              )}
            </motion.form>
          </details>
        </div>
      </div>
    </section>
  );
}
