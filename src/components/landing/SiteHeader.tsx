import { ArrowRight, Menu, ShoppingBag } from "lucide-react";

import logo from "@/assets/anyschool-mark.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { navLinks, SITE } from "./data";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <img src={logo.url} alt="" width={36} height={36} className="size-9 rounded-lg" />
      <span className="font-display text-xl font-extrabold tracking-tight">AnySchool</span>
    </span>
  );
}

export function AnnouncementBar() {
  return (
    <a
      href={`${SITE}/back-to-school-2027/`}
      className="flex items-center justify-center gap-2 bg-sun px-4 py-2 text-center text-sm font-medium text-sun-foreground"
    >
      <span>
        <strong className="font-bold">Back to School 2027:</strong> the whole list in one order
      </span>
      <ArrowRight className="size-4 shrink-0" aria-hidden />
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="/" aria-label="AnySchool home">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-foreground/75 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Button asChild variant="ghost" size="icon-lg" aria-label="Your cart">
            <a href={`${SITE}/shop`}>
              <ShoppingBag className="size-5!" />
            </a>
          </Button>
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <a href={`${SITE}/login`}>Sign in</a>
          </Button>
          <Button asChild className="hidden rounded-lg font-semibold sm:inline-flex">
            <a href={`${SITE}/shop`}>Start shopping</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5!" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-full flex-col gap-8 p-2 pt-8">
                <Logo />
                <nav aria-label="Mobile" className="flex flex-col">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="border-b border-border py-4 font-display text-2xl font-bold"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-3">
                  <Button asChild size="xl" variant="sun">
                    <a href={`${SITE}/shop`}>Start shopping</a>
                  </Button>
                  <Button asChild size="xl" variant="outline">
                    <a href={`${SITE}/login`}>Sign in</a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
