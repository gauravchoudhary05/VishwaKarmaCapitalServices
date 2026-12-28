"use client";

import { useState } from "react";
import { RevealSection } from "@/components/ui/RevealSection";
import {
  ALL_SERVICES,
  BRAND,
  buildWhatsAppUrl,
  CONTACT_DETAILS,
  FINANCE_SECTION,
  INSURANCE_SECTION,
} from "@/data/content";
import { formatInr } from "@/lib/emi";
import { useServiceSelection } from "@/lib/selection-context";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

interface SubmittedPayload {
  readonly fullName: string;
  readonly phone: string;
  readonly email: string;
  readonly serviceCategory: string;
  readonly serviceTitle: string;
  readonly notes: string;
  readonly emiLine: string | null;
}

interface Web3FormsResponse {
  readonly success?: boolean;
  readonly message?: string;
}

function buildInquirySummaryText(payload: SubmittedPayload): string {
  const lines = [
    `Name: ${payload.fullName}`,
    `Phone / WhatsApp: ${payload.phone}`,
    `Category: ${payload.serviceCategory}`,
    `Service: ${payload.serviceTitle}`,
  ];
  if (payload.email) {
    lines.push(`Email: ${payload.email}`);
  }
  if (payload.emiLine) {
    lines.push(`EMI Estimate: ${payload.emiLine}`);
  }
  if (payload.notes) {
    lines.push(`Notes: ${payload.notes}`);
  }
  return lines.join("\n");
}

function buildMailtoDraftHref(payload: SubmittedPayload): string {
  const subject = `Consultation Request: ${payload.serviceTitle} — ${payload.fullName}`;
  const body = `Hello VishwaKarma Capital Services,\n\nPlease review my consultation request:\n\n${buildInquirySummaryText(payload)}`;
  return `${CONTACT_DETAILS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function ConsultationForm() {
  const {
    inquiryServiceId,
    emiSummary,
    requestConsultationForService,
    clearEmiEstimate,
  } = useServiceSelection();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [showWhatsAppDraft, setShowWhatsAppDraft] = useState(false);

  const selectedService =
    ALL_SERVICES.find((item) => item.id === inquiryServiceId) ??
    ALL_SERVICES[0];

  const serviceCategoryHeading =
    selectedService.category === "insurance"
      ? INSURANCE_SECTION.heading
      : FINANCE_SECTION.heading;

  const emiSummaryText = emiSummary
    ? `${emiSummary.loanType} — Principal ${formatInr(emiSummary.principalInr)}, ${emiSummary.tenureMonths} months at ${emiSummary.interestRate}% p.a. (Indicative EMI: ${formatInr(emiSummary.monthlyEmi)}/mo)`
    : null;

  const currentDraftPayload: SubmittedPayload = {
    fullName: fullName.trim() || "Client",
    phone: phone.trim() || "Not provided",
    email: email.trim(),
    serviceCategory: serviceCategoryHeading,
    serviceTitle: selectedService.title,
    notes: notes.trim(),
    emiLine: emiSummaryText,
  };

  const whatsAppDraftMessage = submitted
    ? `Hello VishwaKarma Capital Services, I have requested a consultation callback.\n\n${buildInquirySummaryText(submitted)}`
    : `Hello VishwaKarma Capital Services, I would like guidance regarding ${selectedService.title}.${
        emiSummaryText ? ` Reference estimate: ${emiSummaryText}.` : ""
      }`;

  const whatsAppHref = buildWhatsAppUrl(whatsAppDraftMessage);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    if (!isValidIndianMobile(phone)) {
      nextErrors.phone =
        "Please enter a valid 10-digit Indian mobile number (e.g., 98XXXXXXXX).";
    }

    if (email.trim() !== "" && !isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address or leave blank.";
    }

    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidId = nextErrors.fullName
        ? "callback-name"
        : nextErrors.phone
          ? "callback-phone"
          : "callback-email";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    if (botcheck) {
      return;
    }

    const payload: SubmittedPayload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      serviceCategory: serviceCategoryHeading,
      serviceTitle: selectedService.title,
      notes: notes.trim(),
      emiLine: emiSummaryText,
    };

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitError(
        `Email delivery key is not configured yet (set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local). You can still send these details directly to ${CONTACT_DETAILS.email} or on WhatsApp below.`,
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const requestBody: Record<string, string | boolean> = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Callback Request: ${payload.serviceTitle} — ${payload.fullName}`,
        from_name: BRAND.name,
        name: payload.fullName,
        phone: payload.phone,
        service_category: payload.serviceCategory,
        selected_service: payload.serviceTitle,
        emi_estimate: payload.emiLine ?? "None attached",
        notes: payload.notes || "None provided",
        botcheck: false,
      };

      if (payload.email) {
        requestBody.email = payload.email;
        requestBody.replyto = payload.email;
      }

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const result = (await response.json()) as Web3FormsResponse;

      if (!response.ok || !result.success) {
        setSubmitError(
          result.message ||
            `We could not email your request right now. Please try again or email ${CONTACT_DETAILS.email} directly.`,
        );
        return;
      }

      setSubmitted(payload);
    } catch {
      setSubmitError(
        `Network error while sending your request. Please try again or send your inquiry directly to ${CONTACT_DETAILS.email} or WhatsApp.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(null);
    setFullName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setBotcheck(false);
    setErrors({});
    setSubmitError(null);
  }

  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className="border-b border-hairline bg-surface"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
              <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
                Advisory Desk
              </p>
            </div>

            <h2
              id="consultation-heading"
              className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-navy md:text-4xl"
            >
              Request a Callback
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-charcoal">
              Compare plans, choose transparent terms, and complete
              documentation smoothly—all under one roof.
            </p>

            <div className="mt-8 overflow-hidden rounded-lg border border-hairline bg-alabaster/45">
              <div className="border-b border-hairline bg-alabaster px-5 py-3.5">
                <h3 className="font-sans text-xs font-semibold tracking-[0.08em] text-navy uppercase">
                  Direct Contact Details
                </h3>
              </div>

              <dl className="divide-y divide-hairline">
                <div className="px-5 py-4">
                  <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                    Director
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    {CONTACT_DETAILS.director}
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                    Phone
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy tabular-nums">
                    <a
                      href={CONTACT_DETAILS.phoneHref}
                      className="underline-offset-4 hover:underline"
                    >
                      {CONTACT_DETAILS.phone}
                    </a>
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                    WhatsApp
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy tabular-nums">
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {CONTACT_DETAILS.whatsapp}
                    </a>
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy">
                    <a
                      href={CONTACT_DETAILS.emailHref}
                      className="break-all underline-offset-4 hover:underline"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </dd>
                </div>

                <div className="px-5 py-4">
                  <dt className="text-xs font-medium tracking-[0.06em] text-brass-text uppercase">
                    Office Address
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed font-medium text-navy">
                    {CONTACT_DETAILS.address}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 rounded-lg border border-hairline bg-alabaster/45 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-navy">
                    Direct WhatsApp
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal tabular-nums">
                    WhatsApp: {CONTACT_DETAILS.whatsapp}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-4 py-2 text-xs font-medium text-surface transition-colors hover:bg-[#19335c]"
                  >
                    Chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    aria-expanded={showWhatsAppDraft}
                    onClick={() => setShowWhatsAppDraft((prev) => !prev)}
                    className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-alabaster"
                  >
                    {showWhatsAppDraft ? "Hide Message" : "Preview Message"}
                  </button>
                </div>
              </div>

              {showWhatsAppDraft && (
                <div className="mt-4 border-t border-hairline pt-4">
                  <p className="text-xs font-medium text-brass-text uppercase tabular-nums">
                    Prepared Message for {CONTACT_DETAILS.whatsapp}
                  </p>
                  <p className="mt-2 rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-charcoal">
                    {whatsAppDraftMessage}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-hairline bg-surface p-6 shadow-[0_14px_36px_-12px_rgba(15,35,66,0.1)] sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
                  <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
                    Callback Request Sent
                  </p>
                </div>

                <h3 className="font-serif text-2xl font-medium text-navy md:text-3xl">
                  Thank you, {submitted.fullName}
                </h3>

                <p className="text-sm leading-relaxed text-charcoal">
                  Your consultation details for{" "}
                  <strong className="font-semibold text-navy">
                    {submitted.serviceTitle}
                  </strong>{" "}
                  have been sent to our advisory desk at{" "}
                  <a
                    href={CONTACT_DETAILS.emailHref}
                    className="font-medium text-navy underline"
                  >
                    {CONTACT_DETAILS.email}
                  </a>
                  . We also coordinate callbacks via{" "}
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="font-medium text-navy underline tabular-nums"
                  >
                    {CONTACT_DETAILS.phone}
                  </a>{" "}
                  and WhatsApp{" "}
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-navy underline tabular-nums"
                  >
                    {CONTACT_DETAILS.whatsapp}
                  </a>
                  .
                </p>

                <dl className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-alabaster/50">
                  <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-sm">
                    <dt className="text-charcoal">Contact Number</dt>
                    <dd className="font-medium text-navy tabular-nums">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-sm">
                    <dt className="text-charcoal">Selected Service</dt>
                    <dd className="font-medium text-navy">
                      {submitted.serviceTitle}
                    </dd>
                  </div>
                  {submitted.email && (
                    <div className="flex flex-wrap justify-between gap-2 px-4 py-3 text-sm">
                      <dt className="text-charcoal">Email</dt>
                      <dd className="font-medium text-navy">
                        {submitted.email}
                      </dd>
                    </div>
                  )}
                  {submitted.emiLine && (
                    <div className="px-4 py-3 text-sm">
                      <dt className="text-xs font-medium text-brass-text uppercase">
                        Attached EMI Estimate
                      </dt>
                      <dd className="mt-1 font-medium text-navy tabular-nums">
                        {submitted.emiLine}
                      </dd>
                    </div>
                  )}
                  {submitted.notes && (
                    <div className="px-4 py-3 text-sm">
                      <dt className="text-xs font-medium text-brass-text uppercase">
                        Notes
                      </dt>
                      <dd className="mt-1 text-charcoal">{submitted.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-5 py-3 text-sm font-medium text-surface transition-colors hover:bg-[#19335c]"
                  >
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-5 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-alabaster"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-hairline pb-4">
                  <h3 className="font-serif text-2xl font-medium text-navy">
                    Consultation Details
                  </h3>
                  <p className="mt-1 text-sm text-charcoal">
                    Share your preferred contact details and the insurance or
                    finance service you wish to discuss.
                  </p>
                </div>

                {emiSummaryText && (
                  <div className="flex items-start justify-between gap-4 rounded-lg border border-hairline bg-alabaster px-4 py-3">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.06em] text-brass-text uppercase">
                        Attached Loan EMI Estimate
                      </p>
                      <p className="mt-1 text-xs font-medium text-navy tabular-nums">
                        {emiSummaryText}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearEmiEstimate}
                      className="shrink-0 text-xs font-medium text-charcoal underline hover:text-navy"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="callback-name"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy uppercase"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="callback-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(event) => {
                        setFullName(event.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      aria-invalid={errors.fullName ? "true" : undefined}
                      aria-describedby={
                        errors.fullName ? "callback-name-error" : undefined
                      }
                      className="mt-2 w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/50 focus:border-navy"
                      placeholder="Enter your full name"
                    />
                    {errors.fullName && (
                      <p
                        id="callback-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="callback-phone"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy uppercase"
                    >
                      Phone / WhatsApp Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="callback-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      aria-invalid={errors.phone ? "true" : undefined}
                      aria-describedby={
                        errors.phone ? "callback-phone-error" : undefined
                      }
                      className="mt-2 w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm text-navy tabular-nums placeholder:text-charcoal/50 focus:border-navy"
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && (
                      <p
                        id="callback-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="callback-email"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy uppercase"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="callback-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={
                        errors.email ? "callback-email-error" : undefined
                      }
                      className="mt-2 w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/50 focus:border-navy"
                      placeholder="name@example.com"
                    />
                    {errors.email && (
                      <p
                        id="callback-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#9B2C2C]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="callback-service"
                      className="block text-xs font-semibold tracking-[0.06em] text-navy uppercase"
                    >
                      Service Category
                    </label>
                    <select
                      id="callback-service"
                      name="service"
                      value={selectedService.id}
                      onChange={(event) =>
                        requestConsultationForService(event.target.value)
                      }
                      className="mt-2 w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm font-medium text-navy focus:border-navy"
                    >
                      <optgroup label={INSURANCE_SECTION.heading}>
                        {INSURANCE_SECTION.services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={FINANCE_SECTION.heading}>
                        {FINANCE_SECTION.services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="callback-notes"
                    className="block text-xs font-semibold tracking-[0.06em] text-navy uppercase"
                  >
                    City or Requirement Notes (Optional)
                  </label>
                  <textarea
                    id="callback-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-hairline bg-surface px-3.5 py-2.5 text-sm text-navy placeholder:text-charcoal/50 focus:border-navy"
                    placeholder="Preferred city, vehicle brand, or policy/loan requirement"
                  />
                </div>

                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  checked={botcheck}
                  onChange={(event) => setBotcheck(event.target.checked)}
                  className="hidden"
                />

                {submitError && (
                  <div
                    role="alert"
                    className="space-y-3 rounded-lg border border-[#9B2C2C]/35 bg-[#FDF2F2] px-4 py-3 text-xs leading-relaxed text-[#7F1D1D]"
                  >
                    <p className="font-medium">{submitError}</p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildMailtoDraftHref(currentDraftPayload)}
                        className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-3.5 py-1.5 text-xs font-medium text-surface transition-colors hover:bg-[#19335c]"
                      >
                        Send via Email App
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello VishwaKarma Capital Services, I would like a callback.\n\n${buildInquirySummaryText(currentDraftPayload)}`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg border border-navy/30 bg-surface px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-alabaster"
                      >
                        Send on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center rounded-lg border border-navy bg-navy px-6 py-3.5 text-sm font-medium text-surface shadow-[0_6px_16px_-6px_rgba(15,35,66,0.28)] transition-colors hover:bg-[#19335c] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending Request..." : "Request Callback"}
                  </button>
                  <p className="text-xs text-charcoal">
                    No credit pull or obligation.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
