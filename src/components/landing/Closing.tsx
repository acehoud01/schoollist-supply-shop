import { FileUp, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

import { footerGroups, SITE } from "./data";
import { Logo } from "./SiteHeader";

export function FinalCta() {
  return (
    <section className="px-5 pb-16 lg:pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 text-center text-primary-foreground sm:px-12 lg:py-20">
        <div className="grid-squares absolute inset-0" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-4xl font-extrabold leading-[1.02] sm:text-5xl lg:text-6xl">
            Ready for the new school year?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            Tick off the whole stationery list in one order, and know where it is at every step.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="sun" size="xl">
              <a href={`${SITE}/shop`}>Start shopping</a>
            </Button>
            <Button asChild variant="onInk" size="xl">
              <a href={`${SITE}/register`}>Create free account</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary pb-28 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
            Connecting South African families, schools, and donors — ensuring every learner has the
            supplies they need to thrive.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href="https://www.facebook.com/share/19kcQKKn8G" className="hover:text-primary">
              Facebook
            </a>
            <a href="mailto:info@anyschool.co.za" className="hover:text-primary">
              info@anyschool.co.za
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="font-medium hover:text-primary">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 AnySchool, a platform of ThriftCore Pty Ltd (Reg. 2025/12599/08)</p>
          <p>Made with care for South African education</p>
        </div>
      </div>
    </footer>
  );
}

/** Phone-only bar that keeps the two ways to order in reach once the top of the page is gone. */
export function MobileOrderBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!visible}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <Button asChild variant="sun" size="xl" className="px-3">
          <a href={SITE}>
            <FileUp aria-hidden />
            Upload my list
          </a>
        </Button>
        <Button asChild variant="ink" size="xl">
          <a href={`${SITE}/shop`}>
            <ShoppingBag aria-hidden />
            Shop
          </a>
        </Button>
      </div>
    </div>
  );
}
