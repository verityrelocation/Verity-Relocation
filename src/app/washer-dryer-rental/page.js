"use client";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { C, Shield } from "@/components/brand";

// Change the phone number here and it updates everywhere on this page.
const PHONE_DISPLAY = "(919) 208-8575";
const PHONE_HREF = "tel:+19192088575";

const sans = "'DM Sans', sans-serif";
const serif = "Georgia, serif";

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
      <path d="M3 8.5L6.5 12L13 4" stroke={C.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Hero() {
  return (
    <>
      <section className="wd-hero" style={{ background: C.deep, textAlign: "center" }}>
        <div style={{ fontFamily: sans, fontSize: 12, color: "#5DCAA5", letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>WASHER &amp; DRYER RENTAL</div>
        <h1 className="wd-title" style={{ fontFamily: serif, color: C.white, fontWeight: 400, margin: "0 auto", maxWidth: 720 }}>A washer and dryer in your home, from $60 a month.</h1>
        <p style={{ fontFamily: sans, fontSize: 17, color: "#9FE1CB", margin: "20px auto 0", maxWidth: 560, lineHeight: 1.6 }}>Verity Relocation rents washer and dryer sets across the Triangle. We deliver them, install them, and repair normal wear and tear at no extra cost.</p>
        <div className="cta-buttons" style={{ marginTop: 32 }}>
          <a href={PHONE_HREF} style={{ background: C.white, color: C.deep, borderRadius: 6, padding: "14px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Call {PHONE_DISPLAY}</a>
          <Link href="/contact" style={{ background: "transparent", color: C.white, border: "1.5px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "12.5px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Send a message</Link>
        </div>
        <p style={{ fontFamily: sans, fontSize: 13, color: "#9FE1CB", opacity: 0.85, margin: "24px auto 0", maxWidth: 480, lineHeight: 1.6 }}>Saw our listing on Facebook Marketplace? You&rsquo;re in the right place.</p>
      </section>
      <div style={{ height: 3, background: `linear-gradient(90deg, ${C.primary}, ${C.amber})` }} />
    </>
  );
}

function Plans() {
  const plans = [
    {
      label: "RENT",
      price: "$60",
      tag: "Rent the set for as long as you need it.",
      items: [
        "Washer and dryer set",
        "$60 security deposit, equal to one month\u2019s rent",
        "Six-month minimum",
        "Delivery and installation included",
        "Repairs for normal wear and tear included",
      ],
      featured: false,
    },
    {
      label: "RENT TO OWN",
      price: "$85",
      tag: "Make the set yours after 12 months.",
      items: [
        "Washer and dryer set",
        "$85 security deposit, equal to one month\u2019s rent",
        "After 12 months, a $50 buyout makes it yours",
        "Delivery and installation included",
        "Repairs for normal wear and tear included",
      ],
      featured: true,
    },
  ];
  return (
    <section style={{ background: C.parchment }} className="section-padding">
      <div className="section-inner" style={{ textAlign: "center" }}>
        <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>PLANS &amp; PRICING</div>
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 12px", fontWeight: 400 }}>Two plans. One monthly price.</h2>
        <p style={{ fontFamily: sans, fontSize: 16, color: C.muted, maxWidth: 560, margin: "0 auto 48px", lineHeight: 1.6 }}>Rent with a six-month minimum, or put your payments toward owning the set.</p>
        <div className="grid-2 wd-plans" style={{ maxWidth: 880, margin: "0 auto" }}>
          {plans.map((p, i) => (
            <div key={i} style={{ background: C.white, border: `${p.featured ? 2 : 1}px solid ${p.featured ? C.primary : C.border}`, borderRadius: 12, padding: "32px 28px", textAlign: "left", boxShadow: p.featured ? "0 8px 32px rgba(10, 77, 62, 0.12)" : "none" }}>
              <div style={{ fontFamily: sans, fontSize: 11, color: C.primary, letterSpacing: "0.1em", fontWeight: 500, marginBottom: 8 }}>{p.label}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
                <span style={{ fontFamily: serif, fontSize: 42, fontWeight: 400, color: C.deep, letterSpacing: "-0.02em" }}>{p.price}</span>
                <span style={{ fontFamily: sans, fontSize: 14, color: C.muted }}>a month</span>
              </div>
              <p style={{ fontFamily: sans, fontSize: 14, color: C.muted, lineHeight: 1.5, margin: "0 0 20px" }}>{p.tag}</p>
              {p.items.map((s, j) => (
                <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontFamily: sans, fontSize: 14, color: C.ink, lineHeight: 1.5, marginBottom: 10 }}>
                  <Check />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Included() {
  const items = [
    { title: "Delivery in the Triangle", desc: "We bring the washer and dryer to your home anywhere in the Triangle." },
    { title: "Installation", desc: "We hook up both machines when we deliver them, so they are ready to use." },
    { title: "Repairs", desc: "If a part wears out, like a belt or a bearing, we replace it at no charge." },
  ];
  return (
    <section style={{ background: C.white }} className="section-padding">
      <div className="section-inner">
        <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>WHAT&rsquo;S INCLUDED</div>
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 3rem", fontWeight: 400 }}>Included with every rental.</h2>
        <div className="grid-3">
          {items.map((it, i) => (
            <div key={i} style={{ borderTop: `3px solid ${C.primary}`, paddingTop: 24 }}>
              <h3 style={{ fontFamily: serif, fontSize: 20, color: C.ink, margin: "0 0 10px", fontWeight: 400 }}>{it.title}</h3>
              <p style={{ fontFamily: sans, fontSize: 14, color: C.muted, lineHeight: 1.7, margin: 0 }}>{it.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, padding: "20px 24px", background: C.light, borderRadius: 10 }}>
          <div style={{ fontFamily: serif, fontSize: 16, color: C.deep, marginBottom: 6 }}>What repairs cover</div>
          <p style={{ fontFamily: sans, fontSize: 14, color: C.ink, margin: 0, lineHeight: 1.6 }}>Normal wear and tear is on us. Damage from misuse, like overloading the washer or not cleaning the lint trap, is the renter&rsquo;s responsibility.</p>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    { num: "01", title: "Get in touch", desc: "Call or message us and tell us which plan you want." },
    { num: "02", title: "Sign and pay online", desc: "We email your rental agreement to sign through DocuSign, plus a separate invoice link to pay through Stripe." },
    { num: "03", title: "We deliver and install", desc: "We bring the set to your home and hook it up." },
  ];
  return (
    <section style={{ background: C.parchment }} className="section-padding">
      <div className="section-inner">
        <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>HOW IT WORKS</div>
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 3rem", fontWeight: 400 }}>Three steps to laundry at home.</h2>
        <div className="grid-3">
          {steps.map((s, i) => (
            <div key={i} style={{ borderTop: `3px solid ${i === 2 ? C.primary : C.border}`, paddingTop: 24 }}>
              <div style={{ fontFamily: sans, fontSize: 13, color: C.primary, fontWeight: 500, marginBottom: 8 }}>{s.num}</div>
              <h3 style={{ fontFamily: serif, fontSize: 20, color: C.ink, margin: "0 0 10px", fontWeight: 400 }}>{s.title}</h3>
              <p style={{ fontFamily: sans, fontSize: 14, color: C.muted, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{ background: C.white, textAlign: "center", borderTop: `1px solid ${C.border}` }} className="section-padding">
      <div className="section-inner-tight">
        <Shield size={48} />
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "20px 0 12px", fontWeight: 400 }}>Ready for a washer and dryer?</h2>
        <p style={{ fontFamily: sans, fontSize: 16, color: C.muted, margin: "0 auto 28px", maxWidth: 480, lineHeight: 1.6 }}>Call us or send a message and we&rsquo;ll get your rental set up.</p>
        <div className="cta-buttons">
          <a href={PHONE_HREF} style={{ background: C.deep, color: C.white, borderRadius: 6, padding: "14px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Call {PHONE_DISPLAY}</a>
          <Link href="/contact" style={{ background: "transparent", color: C.deep, border: `1.5px solid ${C.deep}`, borderRadius: 6, padding: "12.5px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Send a message</Link>
        </div>
        <p style={{ fontFamily: sans, fontSize: 12, color: C.muted, margin: "28px auto 0", maxWidth: 520, lineHeight: 1.6 }}>Washer and dryer rental is a service of Verity Relocation, a DBA of Verity Agentic Services LLC, Durham, North Carolina.</p>
      </div>
    </section>
  );
}

export default function WasherDryerRentalPage() {
  return (
    <div style={{ background: C.parchment, minHeight: "100vh" }}>
      <style>{`
        .wd-hero { padding: 4.5rem 2.5rem 4rem; }
        .wd-title { font-size: 44px; line-height: 1.15; text-wrap: balance; }
        .wd-h2 { font-size: 36px; line-height: 1.2; }
        .wd-plans { gap: 24px; }
        @media (max-width: 768px) {
          .wd-hero { padding: 3rem 1.5rem 2.75rem; }
          .wd-title { font-size: 32px; }
          .wd-h2 { font-size: 26px; }
        }
      `}</style>
      <Nav active="/washer-dryer-rental" />
      <Hero />
      <Plans />
      <Included />
      <Steps />
      <CTA />
      <Footer />
    </div>
  );
}
