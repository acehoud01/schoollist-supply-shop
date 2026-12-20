import { createFileRoute } from "@tanstack/react-router";

import { FinalCta, MobileOrderBar, SiteFooter } from "@/components/landing/Closing";
import { Hero } from "@/components/landing/Hero";
import {
  Assurances,
  Categories,
  HowItWorks,
  Products,
  SchoolFinder,
} from "@/components/landing/ShopSections";
import { AnnouncementBar, SiteHeader } from "@/components/landing/SiteHeader";
import { Audiences, Faq, OrderTracking, SafePayment } from "@/components/landing/TrustSections";

const title = "AnySchool — Your child's stationery list, delivered";
const description =
  "South Africa's school stationery shop. Search for what you need or send us the list and we'll quote it. Free delivery to your child's school, anywhere in South Africa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <Assurances />
        <SchoolFinder />
        <HowItWorks />
        <Categories />
        <Products />
        <OrderTracking />
        <SafePayment />
        <Faq />
        <Audiences />
        <FinalCta />
      </main>
      <SiteFooter />
      <MobileOrderBar />
    </>
  );
}
