import type { LucideIcon } from "lucide-react";
import {
  Backpack,
  BookOpen,
  Calculator,
  DraftingCompass,
  Eraser,
  FileText,
  FolderOpen,
  NotebookText,
  Palette,
  PenLine,
  Presentation,
  Scissors,
} from "lucide-react";

import bicPen from "@/assets/bic-pen.asset.json";
import bookBag from "@/assets/book-bag.asset.json";
import craftGlue from "@/assets/craft-glue.asset.json";
import crayons from "@/assets/crayons.asset.json";
import exerciseBook from "@/assets/exercise-book.asset.json";
import hbPencils from "@/assets/hb-pencils.asset.json";
import mathsSet from "@/assets/maths-set.asset.json";
import watercolours from "@/assets/watercolours.asset.json";

/** The live shop every button on this page leads to. */
export const SITE = "https://www.anyschool.co.za";
export const SUPPORT_EMAIL = "support@anyschool.co.za";

export const shopSearchUrl = (query: string) => `${SITE}/shop?q=${encodeURIComponent(query)}`;

export const navLinks = [
  { label: "Shop", href: `${SITE}/shop` },
  { label: "Find your school", href: `${SITE}/schools` },
  { label: "Donate to a school", href: `${SITE}/donors/` },
  { label: "For schools", href: `${SITE}/for-schools/` },
];

export const quickSearches = [
  "Exercise books",
  "HB pencils",
  "Maths set",
  "Calculator",
  "Crayons",
  "Glue stick",
];

export const sampleList = [
  { item: "A4 exercise books", qty: 10 },
  { item: "HB pencils", qty: 12 },
  { item: "Maths set", qty: 1 },
  { item: "Glue stick", qty: 2 },
  { item: "30 cm ruler", qty: 1 },
  { item: "Eraser & sharpener", qty: 1 },
];

export interface Category {
  name: string;
  blurb: string;
  count: number;
  slug: string;
  icon: LucideIcon;
}

export const categories: Category[] = [
  { name: "Writing Instruments", blurb: "Pens, pencils, highlighters & markers", count: 294, slug: "writing-instruments", icon: PenLine },
  { name: "Textbooks & Workbooks", blurb: "Workbooks, textbooks, dictionaries & readers", count: 186, slug: "textbooks-and-workbooks", icon: BookOpen },
  { name: "Notebooks & Books", blurb: "Exercise books, counter books & pads", count: 121, slug: "notebooks-and-books", icon: NotebookText },
  { name: "Art Supplies", blurb: "Crayons, paints, brushes & sketch pads", count: 198, slug: "art-supplies", icon: Palette },
  { name: "Geometry & Math", blurb: "Maths sets, compasses, rulers & abacuses", count: 85, slug: "geometry-and-math", icon: DraftingCompass },
  { name: "Calculators & Technology", blurb: "Scientific & basic calculators", count: 18, slug: "calculators-and-technology", icon: Calculator },
  { name: "Adhesives & Tools", blurb: "Glue, scissors, sharpeners & tape", count: 174, slug: "adhesives-and-tools", icon: Scissors },
  { name: "Filing & Organisation", blurb: "Files, flip files & dividers", count: 107, slug: "filing-and-organisation", icon: FolderOpen },
  { name: "Bags & Cases", blurb: "Pencil cases & school bags", count: 74, slug: "bags-and-cases", icon: Backpack },
  { name: "Correction", blurb: "Erasers, correction tape & fluid", count: 29, slug: "correction", icon: Eraser },
  { name: "Paper & Covers", blurb: "Plastic covers, paper & labels", count: 135, slug: "paper-and-covers", icon: FileText },
  { name: "Office & Classroom", blurb: "Boards, office tools & classroom kit", count: 110, slug: "office-and-classroom", icon: Presentation },
];

export interface Product {
  id: number;
  brand: string;
  name: string;
  price: string;
  from: boolean;
  image: string;
}

export const products: Product[] = [
  { id: 1136, brand: "Croxley", name: "Exercise Books – A5 Feint & Margin", price: "4.99", from: true, image: exerciseBook.url },
  { id: 3575, brand: "Freedom", name: "Yellow barrel rubber-tipped HB pencils (12 pack)", price: "14.00", from: false, image: hbPencils.url },
  { id: 2705, brand: "Helix", name: "Oxford 11 Piece Maths Set", price: "94.99", from: false, image: mathsSet.url },
  { id: 425, brand: "Croxley", name: "Create Retractable Wax Crayons", price: "69.99", from: true, image: crayons.url },
  { id: 703, brand: "Meeco", name: "Nylon Carry Book Bags", price: "69.99", from: true, image: bookBag.url },
  { id: 2737, brand: "BIC", name: "Clic BallPoint Pen – Medium", price: "10.99", from: false, image: bicPen.url },
  { id: 196, brand: "Staedtler", name: "Watercolour Paint (12 Colours)", price: "69.99", from: false, image: watercolours.url },
  { id: 826, brand: "Bostik", name: "White Craft Glue – Acid Free – 100ml", price: "49.99", from: false, image: craftGlue.url },
];

/** Shown as small price cards beside the sample list at the top of the page. */
export const heroProducts = [425, 3575, 2705].flatMap((id) =>
  products.filter((product) => product.id === id),
);

export const steps = [
  {
    title: "Fill your cart or send your list",
    body: "Search for what you need, or upload your stationery list and we will quote it for you.",
  },
  {
    title: "Check out & pay by EFT",
    body: "Check out as a guest or with a free account. Choose school or home delivery. We email you how to pay, with your own order reference.",
  },
  {
    title: "We pack & deliver",
    body: "We confirm your payment, pack your order and deliver it. Follow each step from the link in your email.",
  },
];

export const orderTimeline = [
  { title: "Order placed", note: "Email with your order and how to pay", done: true },
  { title: "Payment confirmed", note: "We email you when your payment arrives", done: true },
  { title: "Packed", note: "Your items are checked and packed", done: true },
  { title: "Out for delivery", note: "Email: your order is on its way", done: false },
  { title: "Delivered", note: "72 hours to report a problem online", done: false },
];

export const paymentRules = [
  "We never show bank details on the website. They come only in your order email, from an @anyschool.co.za address.",
  "Use your order number as the payment reference, so we can match your payment.",
  "We email you as soon as your payment arrives. Nothing is sent before that.",
  "Not sure an email is from us? Ask us before you pay.",
];

export const faqs = [
  {
    q: "Is it safe to pay AnySchool by EFT?",
    a: "Yes. We never show our bank details on the website: they come only in your order email, with your order number as the reference. Only pay into the account in that email. If anything looks strange, email support@anyschool.co.za before you pay. Card payments are coming soon, and we will never store your card details.",
  },
  {
    q: "How does delivery work?",
    a: "Delivery to your child's school is always free. Delivery to your home is R100, free from R750. After your payment is confirmed we pack your order. You get an email when it's on its way and again when it's delivered.",
  },
  {
    q: "What if something is missing, wrong or damaged?",
    a: "Open the link in your \"delivered\" email, or your order page, and request a return within 72 hours. After that, contact support. This does not affect your rights under the Consumer Protection Act.",
  },
  {
    q: "Can I cancel my order?",
    a: "Yes. Unpaid orders can be cancelled on your order page. Paid orders can be cancelled for a full refund until they are out for delivery.",
  },
  {
    q: "Do I need an account? Is my information safe?",
    a: "No account is needed: you can check out as a guest. We protect your information under POPIA and never sell it. You can ask us to delete your data at any time.",
  },
];

export const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "Schools", href: `${SITE}/schools` },
      { label: "Shop", href: `${SITE}/shop` },
      { label: "Back to School 2027", href: `${SITE}/back-to-school-2027/` },
      { label: "Sign In", href: `${SITE}/login` },
      { label: "Register", href: `${SITE}/register` },
    ],
  },
  {
    title: "Join As",
    links: [
      { label: "Parent / Guardian", href: `${SITE}/register?role=PARENT` },
      { label: "Donor", href: `${SITE}/donors/` },
      { label: "School", href: `${SITE}/for-schools/` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Use", href: `${SITE}/legal/terms` },
      { label: "Privacy Policy", href: `${SITE}/legal/privacy` },
      { label: "POPIA Compliance", href: `${SITE}/legal/popia-compliance` },
      { label: "Security Policy", href: `${SITE}/legal/security` },
      { label: "Platform Transparency", href: `${SITE}/legal/transparency` },
      { label: "Refund Policy", href: `${SITE}/legal/refund` },
      { label: "Refer & Earn Terms", href: `${SITE}/legal/referral-terms` },
      { label: "Cookie Policy", href: `${SITE}/legal/cookies` },
    ],
  },
];
