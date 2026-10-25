import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, NavLink, Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import { Toaster, toast } from "sonner";
import { Mail, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Star, X } from "lucide-react";
import { PRODUCTS, TESTIMONIALS, type Product } from "@/lib/catalog";
import { CATEGORIES, INQUIRY_OPTIONS, REGISTRATIONS, SITE, WHATSAPP_GREETING } from "@/lib/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact Us", to: "/contact" },
];
const btn = "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors";
const eyebrow = "font-mono text-xs font-semibold uppercase tracking-[0.28em] text-primary";

function InquiryForm({ product }: { product?: string }) {
  const [sending, setSending] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error();
      toast.success("Inquiry received — thank you!", { description: "Our team will reach out within one business day." });
      form.reset();
    } catch {
      toast.error("Could not send your inquiry", { description: "Please try again or reach us on WhatsApp." });
    } finally {
      setSending(false);
    }
  }
  const input = "w-full rounded-lg border border-input bg-white px-3 py-2 text-sm";
  return (
    <form name="inquiry" onSubmit={submit} className="space-y-4">
      <input type="hidden" name="form-name" value="inquiry" />
      <input type="hidden" name="subject" value="New spice inquiry" />
      <input type="hidden" name="product" value={product ?? ""} />
      <p hidden><input name="bot-field" /></p>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={input} name="name" placeholder="Full name" required minLength={2} />
        <input className={input} name="phone" type="tel" placeholder="Phone" required minLength={7} />
      </div>
      <input className={input} name="email" type="email" placeholder="E-mail ID" required />
      <select className={input} name="reason" required defaultValue="">
        <option value="" disabled>Contact for…</option>
        {INQUIRY_OPTIONS.map((o) => <option key={o}>{o}</option>)}
      </select>
      <textarea className={input} name="message" rows={4} required minLength={10} placeholder="Tell us about your requirement — products, quantities, pack sizes..." />
      <button disabled={sending} className={cn(btn, "w-full bg-primary text-white hover:bg-[#A90F16]")}>{sending ? "Sending..." : "Send Inquiry"}</button>
    </form>
  );
}

function ProductCard({ p }: { p: Product }) {
  const pack = p.image_url.startsWith("/images/");
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <img src={p.image_url} alt={p.name} loading="lazy" className={cn("aspect-[4/3] w-full", pack ? "bg-black object-contain" : "object-cover")} />
        <span className="absolute left-3 top-3 rounded-full bg-[#FBF1D6] px-2.5 py-0.5 text-xs font-semibold text-[#7A5B10]">{p.tag}</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{p.category_label}</p>
        <h3 className="text-xl font-bold">{p.name}</h3>
        <p className="text-sm text-muted-foreground">{p.hindi_name}</p>
        <p className="text-sm text-foreground/80">{p.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">{p.pack_sizes.map((s) => <span key={s} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">{s}</span>)}</div>
        <a href={SITE.whatsapp(`Hello Trimurti, I'd like to enquire about ${p.name}.`)} target="_blank" rel="noopener noreferrer" className={cn(btn, "mt-3 bg-primary text-white")}>Inquire Now</a>
      </div>
    </article>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/"><img src="/images/logo-trimurti.jpg" alt="Trimurti Food Products" className="h-11 rounded-md" /></Link>
        <nav className={cn("lg:flex lg:static lg:gap-1 lg:p-0 lg:shadow-none", open ? "absolute inset-x-0 top-full flex flex-col bg-background p-4 shadow-lg" : "hidden")}>
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)} className={({ isActive }) => cn("rounded-md px-3.5 py-2 text-sm font-medium", isActive ? "text-primary" : "hover:bg-muted")}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className={cn(btn, "hidden bg-primary text-white sm:inline-flex")}>Get a Quote</Link>
          <button aria-label="Toggle menu" className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0B1F33] text-[#FFF8F0]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <img src="/images/logo-trimurti.jpg" alt="Trimurti Food Products" className="h-12 rounded-md" />
          <p className="text-sm text-[#B9C7D6]">{SITE.tagline}. Premium Indian spices, blended masalas and rock salts from Mumbai.</p>
        </div>
        <ul className="space-y-2 text-sm">{LINKS.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-[#D4A72C]">{l.label}</Link></li>)}</ul>
        <ul className="space-y-2 text-sm text-[#B9C7D6]">
          <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-[#D4A72C]" />{SITE.address}</li>
          <li><a href={SITE.phoneHref} className="flex gap-2"><Phone className="h-4 w-4 text-[#D4A72C]" />{SITE.phoneDisplay}</a></li>
          <li><a href={`mailto:${SITE.email}`} className="flex gap-2"><Mail className="h-4 w-4 text-[#D4A72C]" />{SITE.email}</a></li>
          {REGISTRATIONS.map((r) => <li key={r.value}>{r.label} <span className="font-mono text-white">{r.value}</span></li>)}
        </ul>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-[#B9C7D6]">© {new Date().getFullYear()} All Rights Reserved by Trimurti Food Products</p>
    </footer>
  );
}

function Hero({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <section className="border-b border-border bg-gradient-to-br from-[#FFF8F0] via-white to-[#FDECEC]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <p className={eyebrow}>{kicker}</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-foreground/80">{text}</p>}
      </div>
    </section>
  );
}

function Reviews({ count }: { count?: number }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {TESTIMONIALS.slice(0, count).map((t) => (
        <figure key={t.id} className="flex flex-col rounded-2xl border border-border bg-white p-6">
          <div className="flex gap-0.5">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-[#D4A72C] text-[#D4A72C]" />)}</div>
          <blockquote className="mt-4 flex-1 text-sm">“{t.text}”</blockquote>
          <figcaption className="mt-5 border-t border-border pt-4"><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.role} · {t.location}</p></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Home() {
  usePageMeta("Trimurti Food Products | Premium Indian Spices & Masalas — Mumbai");
  const packs = PRODUCTS.filter((p) => p.image_url.startsWith("/images/")).slice(0, 4);
  return (
    <>
      <section className="bg-gradient-to-br from-[#FFF8F0] via-white to-[#FDECEC]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className={eyebrow}>Premium Indian Spices · Mumbai</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">Where Flavor Meets <span className="text-primary">Tradition</span></h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">From the spice belts of India to your kitchen — hygienically processed, lab-tested, and packed with the aroma of tradition. Wholesale & retail.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className={cn(btn, "bg-primary text-white")}>Browse Catalog</Link>
              <Link to="/contact" className={cn(btn, "border border-secondary/25")}>Get Bulk Quote</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-white p-4 shadow-xl lg:col-span-5">
            {packs.map((p) => <img key={p.id} src={p.image_url} alt={p.name} className="aspect-[3/4] w-full rounded-2xl bg-black object-contain" />)}
          </div>
        </div>
      </section>
      <section className="bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className={eyebrow}>Kitchen Favourites</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Featured Products</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{PRODUCTS.filter((p) => p.featured).slice(0, 6).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className={eyebrow}>Loved by Kitchens</p>
        <h2 className="mt-2 mb-10 text-3xl font-bold sm:text-4xl">What Our Customers Say</h2>
        <Reviews count={3} />
      </section>
    </>
  );
}

function Products() {
  usePageMeta("Products Catalog | Trimurti Food Products — Spices, Masalas & Salts");
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const cat = params.get("cat") ?? "all";
  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((p) => (cat === "all" || p.category === cat) && [p.name, p.hindi_name, p.description].join(" ").toLowerCase().includes(q));
  }, [cat, search]);
  return (
    <>
      <Hero kicker="Product Catalog" title="All Spices for Your Every Requirement" text="From aromatic whole spices to finely ground powders and mineral-rich salts — available in retail packs and bulk quantities." />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setParams(c.id === "all" ? {} : { cat: c.id })} className={cn("rounded-full border px-4 py-1.5 text-sm", cat === c.id ? "border-primary bg-primary text-white" : "bg-white")}>{c.label}</button>
            ))}
          </div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search spices..." className="rounded-lg border border-input bg-white px-3 py-2 text-sm lg:w-72" />
        </div>
        {list.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div> : <p className="py-16 text-center text-muted-foreground">No spices match your search.</p>}
      </section>
    </>
  );
}

function About() {
  usePageMeta("About Us | Trimurti Food Products — Mumbai Spice Manufacturers");
  return (
    <>
      <Hero kicker="About Trimurti Food Products" title="Three Friends. One Vision. Every Kitchen." text="Premium spices, hygienically processed in our automated Mumbai facility and trusted by restaurants, caterers, distributors and home chefs across India." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="space-y-4 text-foreground/85">
          <h2 className="text-3xl font-bold">Bringing the Authentic Taste of Spices to Kitchens Around the Globe</h2>
          <p>Founded by three friends who share a deep love for culinary traditions, our journey began with a simple yet powerful vision: to provide premium quality spices that elevate every dish to new heights.</p>
          <p>Quality is at the heart of everything we do. From the farms to your table, we meticulously oversee every step of the production process to ensure only the freshest and most flavorful spices make it into our products.</p>
        </div>
        <img src="/images/about-facility.jpg" alt="Spice processing and packaging plant" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:grid-cols-2 sm:px-6">
        {REGISTRATIONS.map((r) => (
          <div key={r.value} className="flex gap-4 rounded-2xl border border-border bg-white p-6">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <div><p className="text-xs uppercase tracking-widest text-muted-foreground">{r.label}</p><p className="font-mono text-lg font-bold">{r.value}</p><p className="text-sm text-muted-foreground">{r.note}</p></div>
          </div>
        ))}
      </section>
    </>
  );
}

function Testimonials() {
  usePageMeta("Testimonials | Trimurti Food Products");
  return (
    <>
      <Hero kicker="Testimonials" title="Trusted by Kitchens Across India" />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><Reviews /></section>
    </>
  );
}

function Contact() {
  usePageMeta("Contact Us | Trimurti Food Products — Sakinaka, Mumbai");
  return (
    <>
      <Hero kicker="Contact Us" title="Get in Touch With Us" text="Purchase spices, wholesale or retail requirement — our team responds within one business day." />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 rounded-2xl border border-border bg-white p-5 text-sm"><MapPin className="text-primary" />{SITE.address}</a>
          <a href={SITE.phoneHref} className="flex gap-3 rounded-2xl border border-border bg-white p-5 text-sm"><Phone className="text-primary" />{SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`} className="flex gap-3 rounded-2xl border border-border bg-white p-5 text-sm"><Mail className="text-primary" />{SITE.email}</a>
          <iframe title="Trimurti Food Products location" src={SITE.mapEmbedUrl} loading="lazy" className="h-64 w-full rounded-2xl border border-border" />
        </div>
        <div className="rounded-3xl border border-border bg-white p-6 sm:p-8 lg:col-span-3">
          <h2 className="mb-6 text-2xl font-bold">Send an Inquiry</h2>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}

function NotFound() {
  usePageMeta("Page Not Found | Trimurti Food Products");
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-6xl font-bold text-primary/30">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page has moved to another kitchen</h1>
      <Link to="/" className={cn(btn, "mt-8 bg-primary text-white")}>Back to Home</Link>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo({ top: 0 }), [pathname]);
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a href={SITE.whatsapp(WHATSAPP_GREETING)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#22a45c] text-white shadow-lg"><MessageCircle /></a>
      <Toaster richColors />
    </div>
  );
}
