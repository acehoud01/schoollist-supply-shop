import { Check, CircleCheck, FileUp, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

import { heroProducts, quickSearches, sampleList, shopSearchUrl, SITE } from "./data";

const tilts = ["-rotate-6", "rotate-3", "-rotate-2"];

const promises = ["Free delivery to your school", "Prices include VAT", "Pay safely by EFT"];

function StationeryList() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
      <div className="paper-ruled shadow-paper relative -rotate-2 rounded-md pb-10 pl-14 pr-5 pt-[2.5rem]">
        <p className="flex h-10 items-end pb-1 font-hand text-3xl font-bold leading-none text-foreground">
          Grade 4 stationery list
        </p>
        <ul>
          {sampleList.map((row, i) => (
            <li
              key={row.item}
              className="flex h-10 items-end gap-2.5 pb-1 font-hand text-2xl leading-none text-foreground"
            >
              <span
                className="tick-pop mb-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-paper"
                style={{ animationDelay: `${0.5 + i * 0.35}s` }}
              >
                <Check className="size-3.5" strokeWidth={3.5} aria-hidden />
              </span>
              <span className="min-w-0 truncate">{row.item}</span>
              <span className="ml-auto shrink-0 text-xl text-muted-foreground">×{row.qty}</span>
            </li>
          ))}
        </ul>
        <span className="absolute -top-4 left-3 rotate-[-6deg] rounded-md border-2 border-success bg-paper px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-widest text-success sm:left-6 sm:text-xs">
          Delivered to school
        </span>
      </div>
      <p className="absolute -right-1 -top-16 w-36 rotate-6 bg-sun p-3 font-hand text-lg sm:w-40 sm:text-xl lg:-top-10 font-bold leading-tight text-sun-foreground shadow-card sm:-right-6">
        Just send us a photo of the list. We'll do the rest!
      </p>
      <ul className="absolute -bottom-20 left-2 flex" aria-label="Popular products">
        {heroProducts.map((product, i) => (
          <li key={product.id} className={`-ml-2 first:ml-0 ${tilts[i % tilts.length] ?? ""}`}>
            <a
              href={`${SITE}/shop/product/${product.id}/`}
              className="block w-[5.25rem] rounded-xl bg-paper p-1.5 shadow-card transition-transform hover:-translate-y-1 hover:rotate-0 sm:w-24"
            >
              <img
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                className="aspect-square w-full object-contain"
              />
              <span className="mt-1 block text-center font-display text-sm font-extrabold text-foreground">
                R {product.price}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient text-ink-foreground">
      <div className="grid-squares absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-24 px-5 pb-32 pt-5 sm:pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pb-36 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-foreground/80">
            <span className="size-2 rounded-full bg-sun" aria-hidden />
            South Africa's school stationery shop
          </p>

          <h1 className="mt-3 text-5xl font-extrabold leading-[0.94] tracking-[-0.04em] sm:mt-5 sm:text-7xl sm:tracking-[-0.025em] lg:text-[5.5rem]">
            Your child's stationery list,{" "}
            <span className="inline-block -rotate-2 rounded-lg bg-sun px-3 pb-1.5 text-sun-foreground shadow-press">
              delivered.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-[0.95rem] leading-normal text-ink-foreground/90 sm:mt-6 sm:text-lg sm:leading-relaxed">
            Search for what you need, or send us the list and we'll quote it. Delivered to your
            child's school or your front door, anywhere in South Africa.
          </p>

          <form
            action={`${SITE}/shop`}
            method="get"
            role="search"
            className="mt-5 flex max-w-xl items-center gap-2 rounded-2xl bg-paper p-1.5 shadow-card sm:mt-7"
          >
            <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              type="search"
              name="q"
              aria-label="Search the shop"
              placeholder="Try exercise books or HB pencils"
              className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden"
            />
            <Button type="submit" size="xl" className="h-11 px-5 font-bold">
              Search
            </Button>
          </form>

          <div className="mt-3 flex max-w-xl flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center">
            <Button asChild variant="sun" size="xl" className="w-full sm:w-auto">
              <a href={SITE}>
                <FileUp aria-hidden />
                Upload your stationery list
              </a>
            </Button>
            <p className="text-sm text-ink-foreground/85">
              Photo, PDF or document · we'll quote it for you
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Popular searches">
            {quickSearches.map((term) => (
              <li key={term}>
                <a
                  href={shopSearchUrl(term)}
                  className="inline-block rounded-full border border-ink-foreground/20 px-3 py-1.5 text-sm font-medium text-ink-foreground/85 transition-colors hover:border-sun hover:text-sun"
                >
                  {term}
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-col gap-2 text-sm font-semibold sm:flex-row sm:flex-wrap sm:gap-x-6">
            {promises.map((promise) => (
              <li key={promise} className="flex items-center gap-2">
                <CircleCheck className="size-4.5 shrink-0 text-sun" aria-hidden />
                {promise}
              </li>
            ))}
          </ul>
        </div>

        <StationeryList />
      </div>
    </section>
  );
}
