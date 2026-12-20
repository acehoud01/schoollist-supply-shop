import {
  ArrowRight,
  Check,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Mail,
  MailCheck,
  PackageX,
  RotateCcw,
  ShieldCheck,
  Undo2,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import { faqs, orderTimeline, paymentRules, SITE, SUPPORT_EMAIL } from "./data";
import { SectionHeading } from "./ShopSections";

const orderPromises = [
  {
    icon: MailCheck,
    title: "An email at each step",
    body: "When you order, when your payment arrives, when your order is on its way and when it is delivered.",
  },
  {
    icon: Undo2,
    title: "Changed your mind?",
    body: "Cancel before your order is out for delivery and get a full refund.",
  },
  {
    icon: PackageX,
    title: "Something wrong?",
    body: "Damaged, wrong or missing? Request a return on your order page within 72 hours of delivery.",
  },
];

export function OrderTracking() {
  return (
    <section className="border-y border-border bg-accent/60 py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Ordering for the first time?"
            title="You always know where your order is"
          />
          <ul className="mt-8 space-y-6">
            {orderPromises.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-card">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-6 h-auto p-0 text-base font-bold">
            <a href={`${SITE}/legal/refund`}>
              Read our refund policy <ArrowRight aria-hidden />
            </a>
          </Button>
        </div>

        <div className="mx-auto w-full max-w-md rotate-1 rounded-3xl border border-border bg-card p-6 shadow-paper sm:p-8">
          <div className="flex items-center justify-between border-b border-dashed border-border pb-4">
            <p className="font-display text-2xl font-extrabold">Order AS-1042</p>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Example
            </span>
          </div>
          <ol className="mt-6">
            {orderTimeline.map((stage, i) => (
              <li key={stage.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < orderTimeline.length - 1 ? (
                  <span
                    aria-hidden
                    className={`absolute left-[0.8rem] top-7 h-[calc(100%-1.75rem)] w-0.5 ${stage.done ? "bg-success" : "bg-border"}`}
                  />
                ) : null}
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full ${
                    stage.done
                      ? "bg-success text-paper"
                      : "border-2 border-border bg-card text-transparent"
                  }`}
                >
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <div className={stage.done ? "" : "opacity-70"}>
                  <p className="font-bold leading-tight">{stage.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{stage.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const trustLinks = [
  { icon: Mail, title: "Email us", note: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  { icon: ShieldCheck, title: "Your information", note: "Protected under POPIA", href: `${SITE}/legal/popia-compliance` },
  { icon: CreditCard, title: "Card details", note: "We never store them", href: `${SITE}/legal/security` },
  { icon: RotateCcw, title: "Returns", note: "72 hours online, plus your CPA rights", href: `${SITE}/legal/refund` },
];

export function SafePayment() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient text-ink-foreground">
      <div className="grid-squares absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="font-hand text-2xl font-bold text-sun">Why parents trust us</p>
          <h2 className="mt-1 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            A South African shop with people you can reach
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-foreground/80">
            Every message to {SUPPORT_EMAIL} is read and answered by a person. Our prices, delivery
            and returns rules are on the website in plain language, before you pay.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustLinks.map(({ icon: Icon, title, note, href }) => (
              <li key={title}>
                <a
                  href={href}
                  className="flex h-full items-start gap-3 rounded-2xl border border-ink-foreground/15 p-4 transition-colors hover:border-sun"
                >
                  <Icon className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden />
                  <span className="min-w-0">
                    <span className="block font-bold">{title}</span>
                    <span className="block break-words text-sm text-ink-foreground/70">{note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-paper p-6 text-foreground shadow-paper sm:p-8">
          <p className="font-hand text-2xl font-bold text-primary">Pay safely</p>
          <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">How we keep your money safe</h3>
          <ol className="mt-6 space-y-5">
            {paymentRules.map((rule, i) => (
              <li key={rule} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-base font-extrabold text-primary">
                  {i + 1}
                </span>
                <p className="leading-relaxed">{rule}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="sun" size="xl" className="mt-8 w-full sm:w-auto">
            <a href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail aria-hidden />
              Ask us before you pay
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
      <SectionHeading eyebrow="Questions parents ask" title="Straight answers before you pay" />
      <Accordion type="single" collapsible defaultValue="faq-0" className="mt-8">
        {faqs.map((faq, i) => (
          <AccordionItem key={faq.q} value={`faq-${i}`}>
            <AccordionTrigger className="py-5 text-left font-display text-lg font-bold hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

const audiences = [
  {
    icon: GraduationCap,
    title: "For schools",
    body: "Put your stationery lists online, free. Parents order straight from them.",
    href: `${SITE}/for-schools/`,
    cta: "List your school",
  },
  {
    icon: HeartHandshake,
    title: "Donate to a school",
    body: "Choose a school and the stationery. We deliver it to them for free.",
    href: `${SITE}/donors/`,
    cta: "Start a donation",
  },
];

export function Audiences() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-16 md:grid-cols-2 lg:pb-24">
      {audiences.map(({ icon: Icon, title, body, href, cta }) => (
        <a
          key={title}
          href={href}
          className="group flex flex-col rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-card sm:p-8"
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
            <Icon className="size-6" aria-hidden />
          </span>
          <h2 className="mt-5 text-2xl font-extrabold">{title}</h2>
          <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{body}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-bold text-primary">
            {cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </a>
      ))}
    </section>
  );
}
