import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef, useState } from "react";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  ["Powering Indore's clean future.", "High-efficiency on-grid & off-grid rooftop solar engineered by MSKVA Eco Energy."],
  ["PM Surya Ghar Yojana.", "Claim up to ₹78,000 direct government subsidy on residential rooftop solar."],
  ["Built for homes & industry.", "Scalable systems from 3kW modern homes to 80kW+ industrial solar plants."],
  ["15 years of proven trust.", "Guided by Mr. Abhishek Pare with end-to-end engineering & net-metering."]
];


const products = [
  {
    tag: "UP TO 80 kW",
    name: "Industrial Solar Systems",
    price: "₹28,500",
    oldPrice: "₹30,000",
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    note: "Heavy-duty rooftop solar plants built for factories, warehouses, and industrial loads.",
    features: ["80 kW+ Scalable Design", "High ROI & Tax Benefits", "On-Grid / Hybrid Ready"]
  },
  {
    tag: "BUSINESS",
    name: "Commercial Solar Systems",
    price: "₹32,000",
    oldPrice: "₹35,000",
    img: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80",
    note: "Smart energy systems for offices, schools, hospitals, and showrooms.",
    features: ["Cut Peak Demand Charges", "Live Energy Monitoring", "Rapid Installation"]
  },
  {
    tag: "PM SURYA GHAR",
    name: "Residential Solar System",
    price: "Custom Quote",
    oldPrice: "Up to ₹78k Subsidy",
    img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
    note: "Clean rooftop power for modern homes with complete subsidy paperwork handled.",
    features: ["Up to 90% Lower Bills", "25-Year Panel Warranty", "Net Metering Included"]
  }
];

const services = [
  { num: "01", title: "Solar Home Lighting Systems", desc: "Reliable, energy-efficient lighting built for everyday home use.", img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=700&q=80" },
  { num: "02", title: "Solar Street Lights", desc: "Autonomous, low-maintenance lighting for campuses and public roads.", img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=700&q=80" },
  { num: "03", title: "Solar Water Pumps", desc: "High-output solar pumping for agricultural and domestic applications.", img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=700&q=80" },
  { num: "04", title: "Charge Controller Units", desc: "Smart voltage regulation protecting batteries from overcharging.", img: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=700&q=80" },
  { num: "05", title: "Solar Water Heaters", desc: "Consistent hot water generation powered by clean thermal energy.", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&q=80" },
  { num: "06", title: "Rooftop Solar (On-Grid / Off-Grid)", desc: "Turnkey design, installation, and net-metering by experts.", img: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=700&q=80" }
];

const updates = [
  { date: "NOV 20, 2026", title: "Successfully Commissioned Residential Solar System!", desc: "Another modern home in Indore switched to clean, zero-stress rooftop solar energy." },
  { date: "NOV 06, 2026", title: "शुभ धनतेरस — Clean Energy Wishes", desc: "Wishing our customers and partners a bright, prosperous, and green festive season." },
  { date: "NOV 04, 2026", title: "5KW Rooftop Solar Plant Khirkiya", desc: "Completed installation and commissioning of a 5kW on-grid solar plant in Khirkiya." }
];

const gallery = [
  "65de1f586935f3f75d18d572.jpg",
  "65d4e9417d5970cd2abe8ce7.jpg",
  "65d4e93ea36080447e256718.jpg",
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=85"
];

function TiltCard({ children, className = "" }) {
  const cardRef = useRef(null);
  const state = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, mx: 50, my: 50, cmx: 50, cmy: 50, hover: false, raf: 0 });

  useEffect(() => {
    const s = state.current;
    const animate = () => {
      const el = cardRef.current;
      if (!el) return;
      const ease = s.hover ? 0.08 : 0.06;
      s.cx += (s.tx - s.cx) * ease;
      s.cy += (s.ty - s.cy) * ease;
      s.cmx += (s.mx - s.cmx) * 0.09;
      s.cmy += (s.my - s.cmy) * 0.09;

      const lift = s.hover ? -8 : 0;
      const currentLift = (s.cx !== 0 || s.cy !== 0) ? lift * Math.min(1, (Math.abs(s.cx) + Math.abs(s.cy)) / 6) : 0;

      el.style.transform = `perspective(1100px) rotateX(${s.cx.toFixed(3)}deg) rotateY(${s.cy.toFixed(3)}deg) translateY(${currentLift.toFixed(2)}px)`;
      el.style.setProperty("--mx", `${s.cmx.toFixed(1)}px`);
      el.style.setProperty("--my", `${s.cmy.toFixed(1)}px`);

      if (s.hover || Math.abs(s.cx) > 0.01 || Math.abs(s.cy) > 0.01) {
        s.raf = requestAnimationFrame(animate);
      } else {
        s.raf = 0;
      }
    };

    const start = () => {
      if (!s.raf) s.raf = requestAnimationFrame(animate);
    };

    const el = cardRef.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      s.hover = true;
      s.tx = (y / rect.height - 0.5) * -10;
      s.ty = (x / rect.width - 0.5) * 10;
      s.mx = x;
      s.my = y;
      start();
    };

    const onLeave = () => {
      s.hover = false;
      s.tx = 0;
      s.ty = 0;
      start();
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(s.raf);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={cardRef} className={`tilt-card ${className}`}>
      <div className="solar-glare" />
      {children}
    </div>
  );
}

export default function App() {
  const root = useRef(null);
  const bgRef = useRef(null);
  const houseRef = useRef(null);
  const sunRef = useRef(null);
  const [bill, setBill] = useState(4000);
  const [hoverImg, setHoverImg] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const kw = Math.max(1, Math.round(bill / 960));
  const saving = Math.min(bill, kw * 960);
  const yearly = saving * 12;

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    let lenis = null;
    let lenisTick = null;

    if (!isMobile) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, smoothTouch: false, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      lenisTick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(lenisTick);
      gsap.ticker.lagSmoothing(500, 33);
    }

    const slideEls = container.querySelectorAll(".slide");
    const dotEls = container.querySelectorAll(".dot");
    const heroCopy = container.querySelector(".hero-copy");
    let activeSlide = -1;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=420%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(HERO_SLIDES.length - 1, Math.floor(self.progress * HERO_SLIDES.length));
            if (idx !== activeSlide) {
              activeSlide = idx;
              slideEls.forEach((s, i) => s.classList.toggle("active", i === idx && idx !== 0));
              dotEls.forEach((d, i) => d.classList.toggle("on", i === idx));
              heroCopy?.classList.toggle("hidden-copy", idx !== 0);
            }
          }
        }
      });

      heroTl.to(bgRef.current, { scale: 1.4, yPercent: -6, ease: "none" }, 0);
      heroTl.to(sunRef.current, { scale: 1.38, yPercent: 18, ease: "none" }, 0);
      heroTl.fromTo(
        houseRef.current,
        { yPercent: 70, scale: 0.78, opacity: 0.88, rotateX: 8 },
        { yPercent: 0, scale: 1.04, opacity: 1, rotateX: 0, ease: "power2.out" },
        0
      );

      gsap.to(".progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true }
      });

      gsap.utils.toArray(".reveal").forEach((el, i) => {
        const fromX = i % 2 === 0 ? -90 : 90;
        gsap.fromTo(
          el,
          { opacity: 0, x: fromX, y: 0 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 58%",
              scrub: 0.8
            }
          }
        );
      });
gsap.utils.toArray(".count").forEach((el) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: Number(el.dataset.value),
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString("en-IN"); }
        });
      });
    }, container);

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(t);
      ctx.revert();
      if (lenisTick) gsap.ticker.remove(lenisTick);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={root} className="site" onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}>
      <div className="progress" />

      {/* Floating Hover-Reveal Image for Services */}
      <div className={`hover-reveal-img ${hoverImg ? "show" : ""}`} style={{ left: `${cursorPos.x + 28}px`, top: `${cursorPos.y - 110}px` }}>
        {hoverImg && <img src={hoverImg} alt="Solar preview" />}
      </div>

      {/* Navbar */}
      <header className="nav">
        <a href="#top" className="brand">
          <span className="brand-dot" />
          <div>
            <strong>SOURDOOT</strong>
            <small>MSKVA ECO ENERGY · INDORE</small>
          </div>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#calculator">Calculator</a>
          <a href="#contact" className="nav-cta">Get Free Quote ↗</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="top">
        <div className="solar-scene-wrap">
          <div ref={bgRef} className="nature-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85')" }} />
          <div ref={sunRef} className="sun-glow" />
          <div className="hero-atmosphere" />
          <div ref={houseRef} className="solar-house-wrap">
            <div className="glass-badge badge-a"><span className="live-dot" /> PM Surya Ghar Ready</div>
            <div className="glass-badge badge-b">Subsidy up to <b>₹78,000</b></div>
            <svg viewBox="0 0 800 520" fill="none" className="solar-house-img" aria-label="Solar house">
              <defs>
                <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#DCE7E0" /></linearGradient>
                <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1E6EFF" /><stop offset="50%" stopColor="#0D2F73" /><stop offset="100%" stopColor="#05132C" /></linearGradient>
                <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0A8" /><stop offset="100%" stopColor="#F59E0B" /></linearGradient>
                <linearGradient id="grass" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#065F46" /><stop offset="50%" stopColor="#10B981" /><stop offset="100%" stopColor="#065F46" /></linearGradient>
              </defs>
              <ellipse cx="400" cy="492" rx="355" ry="18" fill="rgba(0,0,0,0.55)" />
              <rect x="125" y="272" width="550" height="208" rx="8" fill="url(#wall)" />
              <rect x="495" y="272" width="180" height="208" rx="6" fill="#CBDAD1" />
              <rect x="285" y="272" width="32" height="208" fill="#0B1928" />
              <rect x="145" y="284" width="128" height="8" rx="3" fill="#FFD166" />
              <polygon points="75,274 400,118 725,274 692,296 400,156 108,296" fill="#071320" />
              <polygon points="98,274 400,130 702,274" fill="#12273A" />
              <g transform="rotate(-24 270 212)"><rect x="148" y="176" width="224" height="96" rx="5" fill="url(#panel)" stroke="#E3ECEF" strokeWidth="5" /><line x1="204" y1="176" x2="204" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="260" y1="176" x2="260" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="316" y1="176" x2="316" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="148" y1="208" x2="372" y2="208" stroke="#7CC4FF" strokeWidth="2" /><line x1="148" y1="240" x2="372" y2="240" stroke="#7CC4FF" strokeWidth="2" /></g>
              <g transform="rotate(24 530 212)"><rect x="428" y="176" width="224" height="96" rx="5" fill="url(#panel)" stroke="#E3ECEF" strokeWidth="5" /><line x1="484" y1="176" x2="484" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="540" y1="176" x2="540" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="596" y1="176" x2="596" y2="272" stroke="#7CC4FF" strokeWidth="2" /><line x1="428" y1="208" x2="652" y2="208" stroke="#7CC4FF" strokeWidth="2" /><line x1="428" y1="240" x2="652" y2="240" stroke="#7CC4FF" strokeWidth="2" /></g>
              <rect x="164" y="314" width="98" height="76" rx="4" fill="url(#win)" stroke="#0B1928" strokeWidth="6" />
              <rect x="346" y="314" width="116" height="76" rx="4" fill="url(#win)" stroke="#0B1928" strokeWidth="6" />
              <rect x="520" y="318" width="126" height="162" rx="4" fill="#0E2233" stroke="#071320" strokeWidth="5" />
              <rect x="370" y="406" width="68" height="74" rx="3" fill="#8C5A3C" stroke="#0B1928" strokeWidth="4" />
              <circle cx="424" cy="444" r="4.5" fill="#FFD166" />
              <rect x="92" y="476" width="616" height="14" rx="7" fill="url(#grass)" />
            </svg>
          </div>
        </div>
        <div className="hero-overlay" />
        <div className="hero-copy">
          <span className="pill-eyebrow"><span className="live-dot" /> THE BEST SOLAR MANUFACTURER IN INDORE</span>
          <h1>Clean solar energy built for a <span className="gold-text">brighter</span> tomorrow.</h1>
          <p>On-grid & off-grid rooftop solar, home lighting, street lights, and water pumps engineered by <b>Sourdoot — MSKVA Eco Energy</b>.</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary solar-btn">Get Free Site Visit ↗</a>
            <a href="#calculator" className="btn-glass">Calculate Savings</a>
          </div>
        </div>
        {HERO_SLIDES.map((s, i) => (
          <div className="slide" key={s[0]}>
            <span className="pill-eyebrow">SOURDOOT / 0{i + 1}</span>
            <h2>{s[0]}</h2>
            <p>{s[1]}</p>
          </div>
        ))}
        <div className="hero-counter">
          <div className="dots">{HERO_SLIDES.map((_, i) => <span className={`dot ${i === 0 ? "on" : ""}`} key={i} />)}</div>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip">
        <div className="stat-item reveal"><h3><span className="count" data-value="15">0</span>+</h3><p>Years Solar Experience</p></div>
        <div className="stat-item reveal"><h3>₹<span className="count" data-value="78000">0</span></h3><p>PM Surya Ghar Subsidy</p></div>
        <div className="stat-item reveal"><h3><span className="count" data-value="80">0</span> kW</h3><p>Industrial Capacity</p></div>
        <div className="stat-item reveal"><h3>24/7</h3><p>Customer & Technical Support</p></div>
      </section>

      {/* Marquee */}
      <div className="energy-marquee">
        <div className="marquee-track">
          <span>☀ PM SURYA GHAR YOJANA</span><span>⚡ 80 kW INDUSTRIAL PLANTS</span><span>🌿 ZERO CARBON ENERGY</span><span>🔋 ON-GRID & OFF-GRID SOLAR</span><span>☀ ₹78,000 SUBSIDY SUPPORT</span><span>⚡ 25-YEAR PANEL WARRANTY</span><span>☀ PM SURYA GHAR YOJANA</span><span>⚡ 80 kW INDUSTRIAL PLANTS</span>
        </div>
      </div>

      {/* About & Services */}
      <section className="section about-sec" id="about">
        <div className="about-grid">
          <div className="reveal">
            <span className="sec-label">ABOUT SOURDOOT — MSKVA ECO ENERGY</span>
            <h2>Delivering sustainable energy with real engineering expertise.</h2>
            <p className="lead-text">Hover over any service on the right to preview our live solar solution images.</p>
            <div className="mentor-card">
              <div className="mentor-avatar">AP</div>
              <div>
                <span className="mentor-role">DIRECTOR & MENTOR</span>
                <h4>Mr. Abhishek Pare</h4>
                <p>15+ years veteran in the solar energy domain leading innovation & quality across Indore and MP.</p>
              </div>
            </div>
          </div>
          <div className="service-list reveal">
            {services.map((s) => (
              <div className="service-row solar-grid-hover" key={s.num} onMouseEnter={() => setHoverImg(s.img)} onMouseLeave={() => setHoverImg(null)}>
                <span className="srv-num">{s.num}</span>
                <div><h4>{s.title}</h4><p>{s.desc}</p></div>
                <span className="srv-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section products-sec" id="products">
        <div className="sec-head reveal">
          <div><span className="sec-label light">FEATURED PRODUCTS</span><h2>Top picks designed for your rooftop.</h2></div>
          <p>Hover over any card to reveal the real solar plant visual in 3D.</p>
        </div>
        <div className="product-grid">
          {products.map((p) => (
            <TiltCard className="product-card solar-grid-hover reveal" key={p.name}>
              <div className="p-hover-photo"><img src={p.img} alt={p.name} loading="lazy" /></div>
              <span className="p-tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p className="p-note">{p.note}</p>
              <ul className="p-features">{p.features.map((f) => <li key={f}><span>✦</span> {f}</li>)}</ul>
              <div className="p-footer">
                <div><span className="p-old">{p.oldPrice}</span><strong className="p-price">{p.price}</strong></div>
                <a href="#contact" className="p-btn">Enquire ↗</a>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Calculator */}
      <section className="section calc-sec" id="calculator">
        <div className="calc-grid">
          <div className="reveal">
            <span className="sec-label light">SMART SAVINGS CALCULATOR</span>
            <h2>See how much your roof can save you.</h2>
            <p className="calc-desc">Slide your current monthly electricity bill to estimate ideal capacity and monthly & annual savings.</p>
            <div className="calc-badge">✦ Eligible for up to ₹78,000 subsidy under PM Surya Ghar Yojana.</div>
          </div>
          <TiltCard className="calc-card reveal">
            <label htmlFor="bill">Monthly Electricity Bill</label>
            <div className="bill-num">₹{bill.toLocaleString("en-IN")}</div>
            <input id="bill" type="range" min="500" max="30000" step="500" value={bill} onChange={(e) => setBill(Number(e.target.value))} />
            <div className="range-row"><span>₹500</span><span>₹30,000</span></div>
            <div className="calc-results">
              <div><span>Recommended Size</span><b>{kw} kW</b></div>
              <div><span>Monthly Saving</span><b>₹{saving.toLocaleString("en-IN")}</b></div>
              <div><span>Annual Saving</span><b>₹{yearly.toLocaleString("en-IN")}</b></div>
            </div>
            <a href="#contact" className="btn-primary solar-btn full">Get Exact Quote on WhatsApp ↗</a>
          </TiltCard>
        </div>
      </section>

      {/* Gallery */}
      <section className="section gallery-sec">
        <div className="sec-head reveal">
          <div><span className="sec-label">IMAGE GALLERY</span><h2>Pictures that speak.</h2></div>
          <p>Real installations completed across Indore and surrounding regions.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((img, i) => (
            <TiltCard className="g-card reveal" key={img}>
              <img src={img.startsWith("http") ? img : `https://fpimages.withfloats.com/tile/${img}`} alt={`Sourdoot installation ${i + 1}`} loading="lazy" />
              <span>PROJECT 0{i + 1}</span>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Updates */}
      <section className="section updates-sec" id="updates">
        <div className="sec-head reveal">
          <div><span className="sec-label light">LATEST UPDATES</span><h2>Recent projects & news.</h2></div>
        </div>
        <div className="updates-grid">
          {updates.map((u) => (
            <article className="update-card reveal" key={u.title}>
              <span className="u-date">{u.date}</span>
              <h3>{u.title}</h3>
              <p>{u.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="section test-sec">
        <div className="test-inner reveal">
          <span className="sec-label light">TESTIMONIALS</span>
          <div className="test-stars">★★★★★</div><blockquote>“Sourdoot handled everything smoothly—from the site visit to net-metering. Our electricity bill dropped drastically from day one.”</blockquote>
          <p className="test-author">— Tushar Sharma</p>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact-sec" id="contact">
        <div className="contact-box reveal">
          <span className="sec-label light">HAVE ANY CUSTOM REQUIREMENTS?</span>
          <h2>Ready to switch to <span className="gold-text">solar</span>?</h2>
          <p>Book your free site visit in Indore and get a customized quotation today.</p>
          <div className="hero-buttons center">
            <a href="tel:08048034116" className="btn-primary solar-btn">Call 08048034116 ↗</a>
            <a href="https://wa.me/918109007361" target="_blank" rel="noreferrer" className="btn-glass">WhatsApp Abhishek Pare ↗</a>
          </div>
          <div className="contact-meta">
            <div><span>ADDRESS</span><p>Plot No. 672, North Avenue Industrial, Khatipura, Indore 452010</p></div>
            <div><span>EMAIL</span><p>mskvaecoenergy@rediffmail.com</p></div>
            <div><span>PHONE</span><p>08048034116</p></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="brand">
          <span className="brand-dot" />
          <div><strong>SOURDOOT</strong><small>MSKVA ECO ENERGY</small></div>
        </div>
        <div className="f-links">
          <a href="https://web.s-cdn.boostkit.dev/webaction-files/597c6bbfee786c8284e8d3bb_uploadpdf/sourdoot-65d47b3af74ad8c463a995a0.pdf" target="_blank" rel="noreferrer">Brochure</a>
          <a href="https://www.facebook.com/Sourdoot" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.instagram.com/sourdoot/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <span className="f-copy">© 2026 MSKVA Eco Energy. All rights reserved.</span>
      </footer>

      <a className="wa-float" href="https://wa.me/918109007361" target="_blank" rel="noreferrer">WhatsApp Us ↗</a>
    </div>
  );
}





