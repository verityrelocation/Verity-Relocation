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
const mint = "#9FE1CB";

function Check({ color = C.primary, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
      <path d="M3 8.5L6.5 12L13 4" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Hero() {
  const free = ["FREE delivery", "FREE installation", "FREE repairs"];
  return (
    <>
      <section className="wd-hero" style={{ background: C.deep, textAlign: "center" }}>
        <div style={{ fontFamily: sans, fontSize: 12, color: "#5DCAA5", letterSpacing: "0.15em", fontWeight: 500, marginBottom: 14 }}>WASHER &amp; DRYER RENTAL IN THE TRIANGLE</div>
        <h1 className="wd-title" style={{ fontFamily: serif, color: C.white, fontWeight: 400, margin: "0 auto", maxWidth: 760 }}>Skip the laundromat.</h1>
        <div className="wd-offer" style={{ fontFamily: sans, color: C.white, fontWeight: 500, margin: "18px auto 0" }}>
          Washer and dryer for rent, <span style={{ color: "#F2C078" }}>$60/month</span>
        </div>
        <div className="wd-pills">
          {free.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 999, padding: "9px 18px", fontFamily: sans, fontSize: 15, fontWeight: 500, color: C.white, whiteSpace: "nowrap" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                <path d="M3 8.5L6.5 12L13 4" stroke="#5DCAA5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {f}
            </div>
          ))}
        </div>
        <p style={{ fontFamily: sans, fontSize: 17, color: mint, margin: "26px auto 0", maxWidth: 600, lineHeight: 1.6 }}>Tired of spending time and money at the laundromat? Enjoy the convenience of a washer and dryer in your own home, without the upfront cost of buying appliances.</p>
        <div className="cta-buttons" style={{ marginTop: 30 }}>
          <a href={PHONE_HREF} style={{ background: C.white, color: C.deep, borderRadius: 6, padding: "14px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Call {PHONE_DISPLAY}</a>
          <Link href="/contact" style={{ background: "transparent", color: C.white, border: "1.5px solid rgba(255,255,255,0.5)", borderRadius: 6, padding: "12.5px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Send a message</Link>
        </div>
        <p style={{ fontFamily: sans, fontSize: 13, color: mint, opacity: 0.85, margin: "22px auto 0", maxWidth: 480, lineHeight: 1.6 }}>Saw our listing on Facebook Marketplace? You&rsquo;re in the right place.</p>
      </section>
      <div style={{ height: 3, background: `linear-gradient(90deg, ${C.primary}, ${C.amber})` }} />
    </>
  );
}

function Benefits() {
  const items = [
    { title: "Washer AND dryer included", desc: "Both machines for $60 a month. One simple price for the set." },
    { title: "FREE delivery", desc: "We bring the set to your home. No truck to rent, nothing to haul." },
    { title: "FREE installation", desc: "We hook up both machines so they are ready to use the day they arrive." },
    { title: "FREE maintenance and repairs", desc: "If something wears out, we fix it. You don\u2019t pay for the repair." },
    { title: "No large upfront investment", desc: "Skip the cost of buying appliances. Get the set in your home for a low monthly rate." },
    { title: "Convenient monthly payments", desc: "One predictable payment each month, paid online." },
  ];
  return (
    <section style={{ background: C.parchment }} className="section-padding">
      <div className="section-inner">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>WHAT YOU GET</div>
          <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 12px", fontWeight: 400 }}>Laundry at home, without buying the machines.</h2>
          <p style={{ fontFamily: sans, fontSize: 16, color: C.muted, maxWidth: 560, margin: "0 auto 44px", lineHeight: 1.6 }}>Everything is included in your monthly price.</p>
        </div>
        <div className="grid-3 wd-benefits">
          {items.map((it, i) => (
            <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "24px 22px", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.light, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5L6.5 12L13 4" stroke={C.primary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontFamily: sans, fontSize: 17, color: C.ink, margin: "4px 0 6px", fontWeight: 500, lineHeight: 1.3 }}>{it.title}</h3>
                <p style={{ fontFamily: sans, fontSize: 14, color: C.muted, lineHeight: 1.6, margin: 0 }}>{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Laundromat() {
  const lines = [
    { big: "No more laundromat trips", small: "Stop loading the car with baskets every week." },
    { big: "No more waiting on machines", small: "Your washer and dryer are free whenever you are." },
    { big: "Laundry on your schedule", small: "Start a load any time, right at home." },
  ];
  return (
    <section style={{ background: C.deep }} className="section-padding">
      <div className="section-inner">
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.white, margin: "0 0 2.5rem", fontWeight: 400, textAlign: "center" }}>Your time is worth more than a trip to the laundromat.</h2>
        <div className="grid-3">
          {lines.map((l, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: serif, fontSize: 22, color: C.white, marginBottom: 8, lineHeight: 1.3 }}>{l.big}</div>
              <div style={{ fontFamily: sans, fontSize: 14, color: mint, lineHeight: 1.6 }}>{l.small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    {
      label: "RENT",
      price: "$60",
      tag: "The washer and dryer set, for as long as you need it.",
      items: [
        "Washer AND dryer included",
        "FREE delivery and installation",
        "FREE maintenance and repairs",
        "Six-month minimum rental commitment",
        "$60 security deposit, equal to one month\u2019s rent",
      ],
      featured: true,
    },
    {
      label: "RENT TO OWN",
      price: "$85",
      tag: "Make the set yours after 12 months.",
      items: [
        "Washer AND dryer included",
        "FREE delivery and installation",
        "FREE maintenance and repairs",
        "After 12 months, a $50 buyout makes it yours",
        "$85 security deposit, equal to one month\u2019s rent",
      ],
      featured: false,
    },
  ];
  return (
    <section style={{ background: C.white }} className="section-padding">
      <div className="section-inner" style={{ textAlign: "center" }}>
        <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>PLANS &amp; PRICING</div>
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 12px", fontWeight: 400 }}>Simple monthly pricing.</h2>
        <p style={{ fontFamily: sans, fontSize: 16, color: C.muted, maxWidth: 560, margin: "0 auto 48px", lineHeight: 1.6 }}>Rent the set for $60 a month, or put your payments toward owning it.</p>
        <div className="grid-2 wd-plans" style={{ maxWidth: 880, margin: "0 auto" }}>
          {plans.map((p, i) => (
            <div key={i} style={{ background: C.white, border: `${p.featured ? 2 : 1}px solid ${p.featured ? C.primary : C.border}`, borderRadius: 12, padding: "32px 28px", textAlign: "left", boxShadow: p.featured ? "0 8px 32px rgba(10, 77, 62, 0.12)" : "none" }}>
              <div style={{ fontFamily: sans, fontSize: 11, color: C.primary, letterSpacing: "0.1em", fontWeight: 500, marginBottom: 8 }}>{p.label}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 12 }}>
                <span style={{ fontFamily: serif, fontSize: 48, fontWeight: 400, color: C.deep, letterSpacing: "-0.02em" }}>{p.price}</span>
                <span style={{ fontFamily: sans, fontSize: 15, color: C.muted }}>/month</span>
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
        <p style={{ fontFamily: sans, fontSize: 13, color: C.muted, margin: "32px auto 0", maxWidth: 620, lineHeight: 1.6 }}>First monthly payment is due at installation. Repairs cover normal wear and tear. Damage from misuse, like overloading the washer or not cleaning the lint trap, is the renter&rsquo;s responsibility.</p>
      </div>
    </section>
  );
}

function Area() {
  const towns = ["Raleigh", "Durham", "Chapel Hill", "Cary", "Apex", "Morrisville"];
  return (
    <section style={{ background: C.parchment, textAlign: "center" }} className="section-padding">
      <div className="section-inner-narrow">
        <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 12 }}>SERVICE AREA</div>
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "0 0 28px", fontWeight: 400 }}>Free delivery across the Triangle.</h2>
        <div className="wd-towns">
          {towns.map((t, i) => (
            <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 999, padding: "10px 22px", fontFamily: sans, fontSize: 15, color: C.ink, fontWeight: 500, whiteSpace: "nowrap" }}>{t}</div>
          ))}
        </div>
        <p style={{ fontFamily: sans, fontSize: 15, color: C.muted, margin: "20px auto 0", lineHeight: 1.6 }}>and surrounding areas.</p>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    { num: "01", title: "Message or call us", desc: "Ask about availability and tell us which plan you want." },
    { num: "02", title: "Sign online", desc: "We email your rental agreement to sign through DocuSign, plus a separate invoice link to pay through Stripe." },
    { num: "03", title: "We deliver and install, free", desc: "We bring the set to your home and hook it up. Your first monthly payment is due at installation." },
  ];
  return (
    <section style={{ background: C.white, borderTop: `1px solid ${C.border}` }} className="section-padding">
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

function Utilities() {
  return (
    <section style={{ background: C.white, borderTop: `1px solid ${C.border}` }} className="section-padding">
      <div className="section-inner-narrow">
        <div className="wd-also" style={{ background: C.light, borderRadius: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: sans, fontSize: 12, color: C.primary, letterSpacing: "0.15em", fontWeight: 500, marginBottom: 10 }}>ALSO FROM VERITY</div>
            <h2 style={{ fontFamily: serif, fontSize: 26, lineHeight: 1.25, color: C.deep, margin: "0 0 10px", fontWeight: 400 }}>Moving? We set up your utilities too.</h2>
            <p style={{ fontFamily: sans, fontSize: 15, color: C.ink, margin: 0, lineHeight: 1.6 }}>We handle your electric, gas, water, internet, and home service setup so you don&rsquo;t spend your move on hold. Flat fee from $99.</p>
          </div>
          <Link href="/utilities" style={{ background: C.deep, color: C.white, borderRadius: 6, padding: "13px 26px", fontFamily: sans, fontSize: 15, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}>See utility setup</Link>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{ background: C.parchment, textAlign: "center", borderTop: `1px solid ${C.border}` }} className="section-padding">
      <div className="section-inner-tight">
        <Shield size={48} />
        <h2 className="wd-h2" style={{ fontFamily: serif, color: C.deep, margin: "20px 0 12px", fontWeight: 400 }}>Ready to skip the laundromat?</h2>
        <p style={{ fontFamily: sans, fontSize: 16, color: C.muted, margin: "0 auto 28px", maxWidth: 480, lineHeight: 1.6 }}>Call or message us for availability and more information.</p>
        <div className="cta-buttons">
          <a href={PHONE_HREF} style={{ background: C.deep, color: C.white, borderRadius: 6, padding: "14px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Call {PHONE_DISPLAY}</a>
          <Link href="/contact" style={{ background: "transparent", color: C.deep, border: `1.5px solid ${C.deep}`, borderRadius: 6, padding: "12.5px 32px", fontFamily: sans, fontSize: 16, fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Send a message</Link>
        </div>
        <p style={{ fontFamily: sans, fontSize: 12, color: C.muted, margin: "28px auto 0", maxWidth: 520, lineHeight: 1.6 }}>Washer and dryer rental is a service of Verity Relocation, a DBA of Verity Agentic Services LLC, Durham, North Carolina.</p>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div style={{ background: C.parchment, minHeight: "100vh" }}>
      <style>{`
        .wd-hero { padding: 4.5rem 2.5rem 4rem; }
        .wd-title { font-size: 60px; line-height: 1.1; text-wrap: balance; }
        .wd-offer { font-size: 26px; line-height: 1.3; }
        .wd-h2 { font-size: 36px; line-height: 1.2; text-wrap: balance; }
        .wd-plans { gap: 24px; }
        .wd-benefits { gap: 20px; }
        .wd-pills { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
        .wd-towns { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; }
        .wd-also { display: flex; align-items: center; gap: 32px; padding: 32px 36px; }
        @media (max-width: 768px) {
          .wd-hero { padding: 3rem 1.5rem 2.75rem; }
          .wd-title { font-size: 40px; }
          .wd-offer { font-size: 21px; }
          .wd-h2 { font-size: 26px; }
          .wd-pills { gap: 8px; }
          .wd-also { flex-direction: column; align-items: flex-start; gap: 20px; padding: 26px 22px; }
        }
      `}</style>
      <Nav active="/" />
      <Hero />
      <Benefits />
      <Laundromat />
      <Plans />
      <Area />
      <Steps />
      <Utilities />
      <CTA />
      <Footer />
    </div>
  );
}
