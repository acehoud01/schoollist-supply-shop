import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Landmark,
  School,
  Search,
  Truck,
  UserRound,
} from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

import { categories, products, SITE, steps } from "./data";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-hand text-2xl font-bold text-primary">{eyebrow}</p>
      <h2 className="mt-1 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}

const assurances = [
  { icon: Truck, title: "Free delivery from R750", note: "R100 to your home below that, always free to your school" },
  { icon: Landmark, title: "Safe EFT payment", note: "We add no payment fees" },
  { icon: UserRound, title: "No account needed", note: "Check out as a guest" },
  { icon: BadgeCheck, title: "Prices include VAT", note: "No surprises at checkout" },
];

export function Assurances() {
  return (
    <section aria-label="What you can count on" className="border-b border-border bg-card">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {assurances.map(({ icon: Icon, title, note }) => (
          <li
            key={title}
            className="flex flex-col gap-2 border-border p-5 odd:border-r max-lg:nth-[-n+2]:border-b lg:flex-row lg:items-start lg:gap-3 lg:border-r lg:last:border-r-0"
          >
            <Icon className="size-6 shrink-0 text-success" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-bold leading-snug">{title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SchoolFinder() {
  return (
    <section className="bg-sun text-sun-foreground">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-5 py-12 lg:grid-cols-2 lg:items-center lg:py-14">
        <div className="flex items-start gap-3 sm:gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink text-sun">
            <School className="size-6" aria-hidden />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Find your child's school</h2>
            <p className="mt-1 font-medium text-sun-foreground/80">
              Over 24 000 South African schools. Delivery to the school is free.
            </p>
          </div>
        </div>
        <form
          action={`${SITE}/schools`}
          method="get"
          className="flex items-center gap-2 rounded-2xl bg-paper p-1.5 shadow-card"
        >
          <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden />
          <input
            type="search"
            name="q"
            aria-label="School name"
            placeholder="School name"
            className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden"
          />
          <Button type="submit" variant="ink" size="xl" className="h-11 px-5">
            Find school
          </Button>
        </form>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Shop by category" title="Find it fast" />
        <Button asChild variant="link" className="h-auto p-0 text-base font-bold">
          <a href={`${SITE}/shop`}>
            Shop all <ArrowRight aria-hidden />
          </a>
        </Button>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {categories.map(({ name, blurb, count, slug, icon: Icon }) => (
          <li key={slug}>
            <a
              href={`${SITE}/shop?category=${slug}`}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-card lg:p-5"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-base font-bold leading-tight lg:text-lg">{name}</h3>
              <p className="mt-1 hidden text-sm leading-snug text-muted-foreground sm:block">
                {blurb}
              </p>
              <p className="mt-auto pt-3 text-xs font-semibold text-muted-foreground">
                {count} products
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Products() {
  return (
    <section className="border-y border-border bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Back-to-school essentials" title="From our shop" />
          <Button asChild variant="link" className="h-auto p-0 text-base font-bold">
            <a href={`${SITE}/shop`}>
              View all products <ArrowRight aria-hidden />
            </a>
          </Button>
        </div>
      </div>
      <ul className="mx-auto mt-8 flex max-w-6xl snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0">
        {products.map((product) => (
          <li key={product.id} className="w-[62%] shrink-0 snap-start sm:w-[38%] lg:w-auto">
            <a
              href={`${SITE}/shop/product/${product.id}/`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex aspect-square items-center justify-center bg-card p-5">
                <img
                  src={product.image}
                  alt={`${product.brand} ${product.name}`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col border-t border-border p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {product.brand}
                </p>
                <h3 className="mt-1 line-clamp-2 font-sans text-sm font-semibold leading-snug tracking-normal">
                  {product.name}
                </h3>
                <p className="mt-auto flex items-baseline gap-1.5 pt-3">
                  {product.from ? (
                    <span className="text-xs text-muted-foreground">From</span>
                  ) : null}
                  <span className="font-display text-xl font-extrabold">R {product.price}</span>
                  <ChevronRight
                    className="ml-auto size-4 self-center text-muted-foreground"
                    aria-hidden
                  />
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
      <SectionHeading eyebrow="How it works" title="Sorted in three steps" />
      <ol className="mt-10 grid gap-5 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="relative rounded-2xl border border-border bg-card p-6 pt-9 lg:p-7 lg:pt-10"
          >
            <span className="absolute -top-5 left-6 flex size-11 -rotate-6 items-center justify-center rounded-xl bg-sun font-display text-2xl font-extrabold text-sun-foreground shadow-press">
              {i + 1}
            </span>
            <h3 className="text-xl font-bold leading-tight">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
