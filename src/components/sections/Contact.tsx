"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { socialLinks } from "@/data/social";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { buildMailto } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;
type SubmitStatus = "idle" | "sending" | "success" | "error";

const initialState: FormState = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

const projectTypes = [
  "New application",
  "Existing platform improvements",
  "Backend / API work",
  "Team collaboration",
  "Other",
];

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.projectType) {
    errors.projectType = "Please select a project type.";
  }

  if (!values.message.trim()) {
    errors.message = "Please include a short message.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Please share a bit more detail (at least 20 characters).";
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const reduceMotion = useReducedMotion();

  function resetForm() {
    setValues(initialState);
    setErrors({});
    setStatus("idle");
    setStatusMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      const firstErrorField = Object.keys(nextErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      message: values.message.trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Could not send the message.");
      }

      setStatus("success");
      setStatusMessage("");
      setValues(initialState);
    } catch {
      const mailto = buildMailto({
        email: siteConfig.email,
        name: payload.name,
        senderEmail: payload.email,
        projectType: payload.projectType,
        message: payload.message,
      });
      window.location.href = mailto;
      setStatus("success");
      setStatusMessage("");
    }
  }

  return (
    <section id="contact" className="section-pad border-t border-border bg-bg-secondary/50">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-5">Contact</p>
            <h2 className="display text-[clamp(2.5rem,5vw,4.4rem)]">
              Have a Project in Mind?
            </h2>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-text-secondary">
              Whether you need a new application, improvements to an existing
              platform or an extra developer for your team, let&apos;s discuss
              what you&apos;re building.
            </p>

            <div className="mt-10 space-y-5">
              <div>
                <p className="eyebrow mb-2">Email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="focus-ring text-lg text-text-primary transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </div>

              <div>
                <p className="eyebrow mb-3">Elsewhere</p>
                <ul className="flex flex-wrap gap-4">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="focus-ring text-sm text-text-secondary transition-colors hover:text-text-primary"
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            {status === "success" ? (
              <motion.div
                className="contact-success relative flex min-h-[32rem] flex-col overflow-hidden border border-border bg-bg-main p-6 sm:p-8"
                role="status"
                initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="contact-success__glow" aria-hidden="true" />
                <div className="contact-success__grid" aria-hidden="true" />

                <div className="relative z-10 flex h-full min-h-[28rem] flex-col justify-between">
                  <div>
                    <p className="eyebrow">Transmission complete</p>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="contact-success__mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                          <path
                            d="M4.5 12.5 9.5 17.5 19.5 6.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="square"
                          />
                        </svg>
                      </span>
                      <p className="mono text-[0.7rem] tracking-[0.2em] text-text-secondary uppercase">
                        Delivered to inbox
                      </p>
                    </div>
                  </div>

                  <div className="max-w-lg py-10">
                    <h3 className="display text-[clamp(2.4rem,5vw,3.6rem)]">
                      Email sent.
                    </h3>
                    <div className="mt-5 h-px w-16 bg-accent/70" />
                    <p className="mt-6 text-[1.08rem] leading-relaxed text-text-secondary">
                      I&apos;ll get back to you soon with next steps.
                    </p>
                    <dl className="mt-8 grid gap-3 border border-border bg-bg-secondary/50 p-4 sm:grid-cols-2">
                      <div>
                        <dt className="mono text-[0.62rem] tracking-[0.16em] text-text-secondary uppercase">
                          Channel
                        </dt>
                        <dd className="mt-1.5 text-sm text-text-primary">
                          Direct email
                        </dd>
                      </div>
                      <div>
                        <dt className="mono text-[0.62rem] tracking-[0.16em] text-text-secondary uppercase">
                          Destination
                        </dt>
                        <dd className="mt-1.5 truncate text-sm text-text-primary">
                          {siteConfig.email}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn btn-secondary focus-ring contact-success__again"
                    >
                      Missed something? Send another email
                    </button>
                    <p className="mono text-[0.68rem] tracking-[0.14em] text-text-secondary uppercase">
                      Avg. reply · under 24h
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="min-h-[32rem] border border-border bg-bg-main p-6 sm:p-8"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="mb-2 block text-sm">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      className="field"
                      value={values.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                    />
                    {errors.name ? (
                      <p id="name-error" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="mb-2 block text-sm">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="field"
                      value={values.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                    />
                    {errors.email ? (
                      <p id="email-error" className="field-error" role="alert">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="projectType" className="mb-2 block text-sm">
                      Project type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="field"
                      value={values.projectType}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? "projectType-error" : undefined
                      }
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          projectType: event.target.value,
                        }))
                      }
                    >
                      <option value="">Select a project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType ? (
                      <p id="projectType-error" className="field-error" role="alert">
                        {errors.projectType}
                      </p>
                    ) : null}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-sm">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className="field min-h-36"
                      value={values.message}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      onChange={(event) =>
                        setValues((current) => ({
                          ...current,
                          message: event.target.value,
                        }))
                      }
                    />
                    {errors.message ? (
                      <p id="message-error" className="field-error" role="alert">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="secondary"
                    className="contact-submit w-full sm:w-auto"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </Button>
                  {status === "error" ? (
                    <p className="text-sm text-[#c97878]" role="status">
                      {statusMessage || "Could not send the message."}
                    </p>
                  ) : (
                    <p className="text-sm text-text-secondary">
                      Sends directly to{" "}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="focus-ring text-text-primary transition-colors hover:text-accent"
                      >
                        {siteConfig.email}
                      </a>
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
