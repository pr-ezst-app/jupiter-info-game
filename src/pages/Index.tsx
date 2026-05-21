import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const JUPITER_IMG = "https://cdn.ezst.app/projects/e2f30392-9017-4873-b31b-8b2f577db239/files/53cf7093-22e2-4b8e-a9ee-47698503e3ae.jpg";
const SOLAR_IMG = "https://cdn.ezst.app/projects/e2f30392-9017-4873-b31b-8b2f577db239/files/55fe3e83-f2d3-4367-939a-ee64082b742e.jpg";
const SATURN_IMG = "https://cdn.ezst.app/projects/e2f30392-9017-4873-b31b-8b2f577db239/files/a5a6ece1-4785-468d-9e32-f605f17775ea.jpg";

const PLANETS = [
  { id: "sun", name: "Sun", color: "#FFC832", size: 70, orbitR: 0, speed: 0, fact: "Our star — 1.4 million km diameter. Temperature at core reaches 15 million°C." },
  { id: "mercury", name: "Mercury", color: "#B4A090", size: 12, orbitR: 110, speed: 4.8, fact: "Closest to the Sun. One year lasts only 88 Earth days, but a single day is 59 Earth days." },
  { id: "venus", name: "Venus", color: "#E8C87A", size: 18, orbitR: 155, speed: 3.5, fact: "Hottest planet at 462°C. Thick CO₂ atmosphere creates a runaway greenhouse effect." },
  { id: "earth", name: "Earth", color: "#4688FF", size: 20, orbitR: 205, speed: 2.9, fact: "Our home. The only known world with liquid water oceans and confirmed life." },
  { id: "mars", name: "Mars", color: "#D04A28", size: 16, orbitR: 255, speed: 2.4, fact: "The Red Planet. Home to Olympus Mons, the tallest volcano in the solar system at 22 km high." },
  { id: "jupiter", name: "Jupiter", color: "#C88C50", size: 42, orbitR: 330, speed: 1.3, fact: "Largest planet in the solar system. The Great Red Spot is a storm older than 350 years." },
  { id: "saturn", name: "Saturn", color: "#C8B478", size: 36, orbitR: 415, speed: 0.97, fact: "Iconic ring system spanning 282,000 km. Saturn has 145 confirmed moons including Titan." },
  { id: "uranus", name: "Uranus", color: "#64DCDC", size: 26, orbitR: 490, speed: 0.68, fact: "Ice giant rotating on its side at 98°. Coldest planetary atmosphere at −224°C." },
  { id: "neptune", name: "Neptune", color: "#3C50DC", size: 24, orbitR: 555, speed: 0.54, fact: "Fastest winds in the solar system at 2,100 km/h. One year equals 165 Earth years." },
];

const JUPITER_FACTS = [
  { label: "Diameter", value: "142,984 km", sub: "11× Earth" },
  { label: "Mass", value: "1.9 × 10²⁷ kg", sub: "318× Earth" },
  { label: "Moons", value: "95 known", sub: "Largest: Ganymede" },
  { label: "Day Length", value: "9.9 hours", sub: "Fastest rotation" },
  { label: "Year Length", value: "11.86 Earth years", sub: "4,333 Earth days" },
  { label: "Wind Speed", value: "620 km/h", sub: "Great Red Spot" },
  { label: "Temperature", value: "−108°C avg", sub: "Cloud top" },
  { label: "Distance", value: "778M km", sub: "From the Sun" },
];

const CELESTIAL_BODIES = [
  { name: "Jupiter", desc: "Gas Giant — 5th from Sun", img: JUPITER_IMG, color: "#C88C50" },
  { name: "Saturn", desc: "Ringed Giant — 6th from Sun", img: SATURN_IMG, color: "#C8B478" },
  { name: "Solar System", desc: "Our cosmic neighborhood", img: SOLAR_IMG, color: "#FFC832" },
];

const EDU_TOPICS = [
  { icon: "Sun", title: "Formation", text: "The solar system formed ~4.6 billion years ago from a collapsing molecular cloud, creating the Sun and planets from remaining dust and gas." },
  { icon: "Layers", title: "Structure", text: "Eight planets orbit the Sun in elliptical paths. The inner rocky planets differ vastly from the outer gas and ice giants beyond the asteroid belt." },
  { icon: "RotateCcw", title: "Gravity", text: "Gravity governs everything — from orbital mechanics to tidal forces. The Sun contains 99.86% of the total mass of the entire solar system." },
  { icon: "Zap", title: "Solar Wind", text: "A constant stream of charged particles from the Sun's corona travels at 400–800 km/s, sculpting planetary magnetospheres and creating auroras." },
  { icon: "Telescope", title: "Exploration", text: "From Voyager 1 & 2 to Cassini, New Horizons, and the James Webb Space Telescope — humanity has mapped every planet in astonishing detail." },
  { icon: "Star", title: "Beyond Pluto", text: "The Kuiper Belt, Oort Cloud, and scattered disc contain millions of icy bodies — remnants of the early solar system formation, 4.6 billion years old." },
];

function Starfield() {
  const stars = Array.from({ length: 180 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    duration: Math.random() * 4 + 2,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.6 + 0.1,
  }));

  return (
    <div className="starfield">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            "--duration": `${s.duration}s`,
            "--delay": `${s.delay}s`,
            "--min-op": s.opacity,
          } as React.CSSProperties}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <div
          key={`comet-${i}`}
          style={{
            position: "absolute",
            width: 80,
            height: 1,
            background: "linear-gradient(90deg, white, transparent)",
            left: `${-10 + i * 15}%`,
            top: `${10 + i * 20}%`,
            animation: `comet ${12 + i * 7}s linear ${i * 5}s infinite`,
            opacity: 0.6,
            transform: "rotate(25deg)",
          }}
        />
      ))}
    </div>
  );
}

function InteractiveSolarSystem({ onSelectPlanet }: { onSelectPlanet: (p: (typeof PLANETS)[0]) => void }) {
  const [angles, setAngles] = useState<number[]>(PLANETS.map((_, i) => (i * 40) % 360));
  const [hovered, setHovered] = useState<string | null>(null);
  const animRef = useRef<number>(0);
  const lastTime = useRef<number>(0);

  useEffect(() => {
    const animate = (time: number) => {
      const delta = lastTime.current ? (time - lastTime.current) / 1000 : 0;
      lastTime.current = time;
      setAngles((prev) =>
        prev.map((a, i) => {
          if (PLANETS[i].speed === 0) return a;
          return (a + PLANETS[i].speed * delta * 15) % 360;
        })
      );
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const cx = 600, cy = 420;

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 840 }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 840" preserveAspectRatio="xMidYMid meet">
        {PLANETS.filter((p) => p.orbitR > 0).map((p) => (
          <circle key={`orbit-${p.id}`} cx={cx} cy={cy} r={p.orbitR} fill="none" stroke={`${p.color}18`} strokeWidth={1} strokeDasharray="3 8" />
        ))}
        {PLANETS.map((p, i) => {
          const rad = (angles[i] * Math.PI) / 180;
          const px = p.orbitR === 0 ? cx : cx + p.orbitR * Math.cos(rad);
          const py = p.orbitR === 0 ? cy : cy + p.orbitR * Math.sin(rad);
          const isHov = hovered === p.id;
          return (
            <g key={p.id}>
              <circle cx={px} cy={py} r={p.size + 14} fill={p.color} opacity={isHov ? 0.18 : 0.06} />
              {p.id === "saturn" && (
                <ellipse cx={px} cy={py} rx={p.size + 18} ry={5} fill="none" stroke="#C8B47855" strokeWidth={6} />
              )}
              <circle
                cx={px} cy={py} r={isHov ? p.size + 3 : p.size}
                fill={p.color}
                className="cursor-pointer"
                style={{ filter: `drop-shadow(0 0 ${isHov ? 22 : 10}px ${p.color}90)`, transition: "r 0.2s" }}
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectPlanet(p)}
              />
              {isHov && (
                <>
                  <text x={px} y={py - p.size - 18} textAnchor="middle" fill="#FFC832" fontSize="10" fontFamily="Orbitron" letterSpacing="2">
                    {p.name.toUpperCase()}
                  </text>
                  <text x={px} y={py + p.size + 24} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="Crimson Pro">
                    {p.fact.substring(0, 40)}...
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
        <p className="font-mono-space text-xs" style={{ color: "rgba(255,200,50,0.4)", letterSpacing: "0.15em" }}>
          CLICK ANY BODY TO EXPLORE · HOVER TO PREVIEW
        </p>
      </div>
    </div>
  );
}

function PlanetModal({ planet, onClose }: { planet: (typeof PLANETS)[0] | null; onClose: () => void }) {
  if (!planet) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div className="glass-card-bright rounded-2xl p-8 max-w-md w-full animate-float-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-mono-space text-xs mb-1" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em" }}>
              CELESTIAL BODY
            </p>
            <h2 className="font-orbitron text-3xl font-bold" style={{ color: planet.color }}>
              {planet.name}
            </h2>
          </div>
          <div
            className="rounded-full animate-planet-pulse"
            style={{
              width: 60, height: 60, background: planet.color,
              "--glow": `${planet.color}90`, "--glow-dim": `${planet.color}40`, "--glow-far": `${planet.color}10`,
            } as React.CSSProperties}
          />
        </div>
        <div className="gold-line mb-6" style={{ background: `linear-gradient(90deg, ${planet.color}80, transparent)` }} />
        <p className="font-crimson text-lg mb-6" style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.8 }}>
          {planet.fact}
        </p>
        {planet.id === "jupiter" && (
          <div className="grid grid-cols-2 gap-3 mb-6">
            {JUPITER_FACTS.slice(0, 4).map((f) => (
              <div key={f.label} className="glass-card rounded-xl p-3">
                <p className="font-mono-space text-xs mb-1" style={{ color: "rgba(200,140,80,0.5)" }}>{f.label}</p>
                <p className="font-orbitron text-sm font-bold" style={{ color: planet.color }}>{f.value}</p>
              </div>
            ))}
          </div>
        )}
        <button
          className="w-full py-3 rounded-xl font-orbitron text-xs tracking-widest transition-all hover:opacity-80"
          style={{ background: `${planet.color}18`, color: planet.color, border: `1px solid ${planet.color}35` }}
          onClick={onClose}
        >
          CLOSE TRANSMISSION
        </button>
      </div>
    </div>
  );
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Index() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedPlanet, setSelectedPlanet] = useState<(typeof PLANETS)[0] | null>(null);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const sections = [
    { id: "home", label: "Home" },
    { id: "jupiter", label: "Jupiter" },
    { id: "explore", label: "Explore" },
    { id: "models", label: "3D Models" },
    { id: "learn", label: "Learn" },
    { id: "support", label: "Support" },
  ];

  useEffect(() => {
    const ids = ["support", "learn", "models", "explore", "jupiter", "home"];
    const handleScroll = () => {
      const scrollY = window.scrollY;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY + 300) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const r1 = useReveal(), r2 = useReveal(), r3 = useReveal(), r4 = useReveal(), r5 = useReveal();

  return (
    <div className="nebula-bg min-h-screen relative">
      <Starfield />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between"
        style={{ background: "rgba(5,8,18,0.75)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full animate-planet-pulse"
            style={{ background: "radial-gradient(circle at 40% 35%, #FFC832, #FF8C00)", "--glow": "rgba(255,200,50,0.8)", "--glow-dim": "rgba(255,200,50,0.3)", "--glow-far": "rgba(255,180,30,0.1)" } as React.CSSProperties} />
          <span className="font-orbitron text-sm font-bold tracking-widest" style={{ color: "hsl(var(--space-gold))" }}>
            COSMIC EXPLORER
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {sections.map((s) => (
            <button key={s.id} className={`nav-link ${activeSection === s.id ? "active" : ""}`} onClick={() => scrollTo(s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <button
          className="font-orbitron text-xs px-4 py-2 rounded-lg transition-all hover:opacity-80"
          style={{ background: "rgba(255,200,50,0.1)", color: "hsl(var(--space-gold))", border: "1px solid rgba(255,200,50,0.3)" }}
          onClick={() => scrollTo("explore")}>
          LAUNCH EXPLORER
        </button>
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img src={SOLAR_IMG} alt="Solar System" className="w-full h-full object-cover"
            style={{ opacity: 0.25, filter: "saturate(0.7) brightness(0.4)" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(5,8,18,0.2) 0%, rgba(5,8,18,0.97) 100%)" }} />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="font-mono-space text-xs tracking-[0.4em] mb-8 animate-float-up"
            style={{ color: "rgba(255,200,50,0.5)", animationDelay: "0.1s" }}>
            MISSION CONTROL · DEEP SPACE OBSERVATORY
          </p>
          <h1 className="font-orbitron font-black mb-6 animate-float-up"
            style={{ fontSize: "clamp(2.4rem, 8vw, 6rem)", lineHeight: 1.05, letterSpacing: "-0.02em", animationDelay: "0.25s" }}>
            <span style={{ color: "white" }}>EXPLORE THE</span>
            <br />
            <span style={{ background: "linear-gradient(135deg, #FFC832, #FF8C00, #FFE066)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              SOLAR SYSTEM
            </span>
          </h1>
          <p className="font-crimson text-xl mb-12 max-w-2xl mx-auto animate-float-up"
            style={{ color: "rgba(255,255,255,0.48)", lineHeight: 1.85, fontStyle: "italic", animationDelay: "0.4s" }}>
            Journey through 4.6 billion years of cosmic history. Navigate planets, uncover secrets of gas giants, and experience the universe at your own pace.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap animate-float-up" style={{ animationDelay: "0.55s" }}>
            <button
              className="font-orbitron text-xs px-8 py-4 rounded-xl tracking-widest transition-all hover:scale-105 hover:brightness-110"
              style={{ background: "linear-gradient(135deg, #FFC832, #FF8C00)", color: "#050812" }}
              onClick={() => scrollTo("explore")}>
              BEGIN EXPLORATION
            </button>
            <button
              className="font-orbitron text-xs px-8 py-4 rounded-xl tracking-widest transition-all hover:scale-105"
              style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.1)" }}
              onClick={() => scrollTo("jupiter")}>
              JUPITER INTEL
            </button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float-up" style={{ animationDelay: "1s" }}>
          <div style={{ width: 1, height: 50, background: "linear-gradient(to bottom, transparent, rgba(255,200,50,0.5))" }} />
          <p className="font-mono-space text-xs tracking-widest" style={{ color: "rgba(255,200,50,0.3)", fontSize: "0.6rem" }}>SCROLL</p>
        </div>
      </section>

      {/* JUPITER */}
      <section id="jupiter" className="relative py-32 px-6">
        <div ref={r1} className="section-reveal max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono-space text-xs tracking-[0.3em] mb-4" style={{ color: "rgba(200,140,80,0.55)" }}>
                DEEP SCAN · PLANET V
              </p>
              <h2 className="font-orbitron font-black mb-6" style={{ color: "#C88C50", fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.1 }}>
                JUPITER
              </h2>
              <div className="mb-8" style={{ height: 1, background: "linear-gradient(90deg, rgba(200,140,80,0.7), transparent)" }} />
              <p className="font-crimson text-xl mb-8" style={{ color: "rgba(255,255,255,0.58)", lineHeight: 1.9 }}>
                The undisputed king of our solar system. A cosmic giant of swirling storms, magnetic fury, and ancient mysteries — 
                Jupiter has guarded the inner solar system for 4.6 billion years, deflecting comets with its immense gravitational field.
              </p>
              <p className="font-crimson text-lg mb-10" style={{ color: "rgba(255,255,255,0.38)", lineHeight: 1.8 }}>
                The <em>Great Red Spot</em> — a storm larger than Earth itself — has raged for at least 350 years. 
                Jupiter's magnetic field is 20,000 times stronger than Earth's.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {JUPITER_FACTS.map((f) => (
                  <div key={f.label} className="glass-card rounded-xl p-4">
                    <p className="font-mono-space text-xs mb-2" style={{ color: "rgba(200,140,80,0.45)", letterSpacing: "0.1em", fontSize: "0.6rem" }}>
                      {f.label.toUpperCase()}
                    </p>
                    <p className="font-orbitron text-sm font-bold mb-1" style={{ color: "#C88C50" }}>{f.value}</p>
                    <p className="font-crimson text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>{f.sub}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl" style={{ background: "radial-gradient(circle, rgba(200,140,80,0.18) 0%, transparent 70%)" }} />
              <img src={JUPITER_IMG} alt="Jupiter" className="relative z-10 w-full rounded-3xl"
                style={{ boxShadow: "0 0 80px rgba(200,140,80,0.25), 0 0 160px rgba(200,140,80,0.08)", border: "1px solid rgba(200,140,80,0.12)" }} />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20">
                <div className="font-mono-space text-xs px-6 py-2 rounded-full whitespace-nowrap"
                  style={{ background: "rgba(200,140,80,0.12)", color: "rgba(200,140,80,0.65)", border: "1px solid rgba(200,140,80,0.22)" }}>
                  LIVE ATMOSPHERIC RENDER
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE EXPLORER */}
      <section id="explore" className="relative py-24 px-6">
        <div ref={r2} className="section-reveal max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono-space text-xs tracking-[0.3em] mb-4" style={{ color: "rgba(255,200,50,0.45)" }}>
              FREE EXPLORATION MODE
            </p>
            <h2 className="font-orbitron font-black mb-4" style={{ color: "white", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
              SOLAR SYSTEM <span style={{ color: "hsl(var(--space-gold))" }}>MAP</span>
            </h2>
            <p className="font-crimson text-xl" style={{ color: "rgba(255,255,255,0.4)", maxWidth: 500, margin: "0 auto" }}>
              Navigate the real-time orbital simulation. Every planet moves at its true relative velocity.
            </p>
          </div>
          <div className="glass-card rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(255,200,50,0.08)" }}>
            <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.05)", background: "rgba(0,0,0,0.2)" }}>
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ background: c, opacity: 0.7 }} />
              ))}
              <span className="font-mono-space text-xs ml-4" style={{ color: "rgba(255,255,255,0.18)", fontSize: "0.65rem" }}>
                orbital-simulation-v1.cosmos
              </span>
            </div>
            <InteractiveSolarSystem onSelectPlanet={setSelectedPlanet} />
          </div>
        </div>
      </section>

      {/* 3D MODELS */}
      <section id="models" className="relative py-24 px-6">
        <div ref={r3} className="section-reveal max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono-space text-xs tracking-[0.3em] mb-4" style={{ color: "rgba(100,220,220,0.45)" }}>
              VISUAL DATABASE
            </p>
            <h2 className="font-orbitron font-black mb-4" style={{ color: "white", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
              CELESTIAL <span style={{ color: "hsl(var(--space-blue))" }}>OBJECTS</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {CELESTIAL_BODIES.map((body) => (
              <div key={body.name} className="glass-card rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                style={{ border: `1px solid ${body.color}12` }}>
                <div className="relative overflow-hidden" style={{ height: 240 }}>
                  <img src={body.img} alt={body.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ filter: "saturate(1.1) brightness(0.8)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,8,18,0.9) 0%, transparent 55%)" }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at center, ${body.color}10 0%, transparent 70%)` }} />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-orbitron font-bold text-xl mb-1" style={{ color: body.color }}>{body.name}</h3>
                    <p className="font-mono-space text-xs" style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.6rem" }}>{body.desc}</p>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex gap-2 flex-wrap">
                    {["Rotation", "Mass", "Orbit"].map((tag) => (
                      <span key={tag} className="font-mono-space text-xs px-2 py-1 rounded-full"
                        style={{ background: `${body.color}10`, color: `${body.color}80`, border: `1px solid ${body.color}1A`, fontSize: "0.58rem" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Icon name="ChevronRight" size={15} style={{ color: "rgba(255,255,255,0.2)" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {PLANETS.filter((p) => p.id !== "sun").map((p) => (
              <div key={p.id} className="flex flex-col items-center gap-2 glass-card rounded-xl p-3 cursor-pointer transition-all hover:scale-105"
                onClick={() => setSelectedPlanet(p)}>
                <div className="rounded-full animate-planet-pulse"
                  style={{ width: 32, height: 32, background: p.color, "--glow": `${p.color}80`, "--glow-dim": `${p.color}28`, "--glow-far": `${p.color}08` } as React.CSSProperties} />
                <p className="font-orbitron text-center" style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.5rem", letterSpacing: "0.08em" }}>
                  {p.name.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="learn" className="relative py-24 px-6">
        <div ref={r4} className="section-reveal max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono-space text-xs tracking-[0.3em] mb-4" style={{ color: "rgba(150,80,255,0.45)" }}>
              MISSION BRIEFING
            </p>
            <h2 className="font-orbitron font-black mb-4" style={{ color: "white", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
              KNOWLEDGE <span style={{ color: "#9650FF" }}>BASE</span>
            </h2>
            <p className="font-crimson text-xl" style={{ color: "rgba(255,255,255,0.38)", maxWidth: 500, margin: "0 auto" }}>
              Essential science for every explorer — from formation to the furthest reaches.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EDU_TOPICS.map((topic) => (
              <div key={topic.title} className="glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
                style={{ border: "1px solid rgba(150,80,255,0.07)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(150,80,255,0.1)", border: "1px solid rgba(150,80,255,0.18)" }}>
                  <Icon name={topic.icon} fallback="Star" size={18} style={{ color: "#9650FF" }} />
                </div>
                <h3 className="font-orbitron font-bold text-base mb-3" style={{ color: "rgba(255,255,255,0.82)" }}>
                  {topic.title}
                </h3>
                <p className="font-crimson text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.42)" }}>
                  {topic.text}
                </p>
                <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="font-mono-space text-xs" style={{ color: "rgba(150,80,255,0.55)", fontSize: "0.6rem" }}>READ MORE</span>
                  <Icon name="ArrowRight" size={11} style={{ color: "rgba(150,80,255,0.55)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section id="support" className="relative py-24 px-6">
        <div ref={r5} className="section-reveal max-w-3xl mx-auto text-center">
          <p className="font-mono-space text-xs tracking-[0.3em] mb-4" style={{ color: "rgba(100,220,220,0.45)" }}>
            MISSION CONTROL · COMMS
          </p>
          <h2 className="font-orbitron font-black mb-6" style={{ color: "white", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            SEND <span style={{ color: "hsl(var(--space-blue))" }}>FEEDBACK</span>
          </h2>
          <p className="font-crimson text-xl mb-12" style={{ color: "rgba(255,255,255,0.38)", lineHeight: 1.8 }}>
            Questions, ideas, or discovered anomalies? Transmit your message and we'll respond within one orbital cycle.
          </p>

          {!feedbackSent ? (
            <div className="glass-card-bright rounded-3xl p-8" style={{ border: "1px solid rgba(100,220,220,0.08)" }}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input
                  placeholder="Your name"
                  className="rounded-xl px-4 py-3 font-crimson text-base outline-none"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)" }}
                />
                <input
                  placeholder="your@email.com"
                  className="rounded-xl px-4 py-3 font-crimson text-base outline-none"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)" }}
                />
              </div>
              <textarea
                placeholder="Describe your transmission..."
                rows={5}
                className="w-full rounded-xl px-4 py-3 font-crimson text-base outline-none resize-none mb-4"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)" }}
              />
              <button
                className="w-full py-4 rounded-xl font-orbitron text-xs tracking-widest transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, rgba(100,220,220,0.15), rgba(60,80,220,0.15))", color: "hsl(var(--space-blue))", border: "1px solid rgba(100,220,220,0.22)" }}
                onClick={() => setFeedbackSent(true)}
              >
                TRANSMIT MESSAGE
              </button>
            </div>
          ) : (
            <div className="glass-card-bright rounded-3xl p-12" style={{ border: "1px solid rgba(100,220,220,0.15)" }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(100,220,220,0.12)", border: "1px solid rgba(100,220,220,0.28)" }}>
                <Icon name="Check" size={28} style={{ color: "hsl(var(--space-blue))" }} />
              </div>
              <h3 className="font-orbitron font-bold text-2xl mb-3" style={{ color: "white" }}>TRANSMISSION RECEIVED</h3>
              <p className="font-crimson text-lg" style={{ color: "rgba(255,255,255,0.42)" }}>
                Your message is traveling at the speed of light. We'll respond soon.
              </p>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { icon: "BookOpen", label: "Documentation", color: "#FFC832" },
              { icon: "MessageCircle", label: "Community", color: "#9650FF" },
              { icon: "Bug", label: "Report Issue", color: "#64DCDC" },
            ].map((item) => (
              <div key={item.label} className="glass-card rounded-xl p-4 cursor-pointer transition-all hover:scale-105"
                style={{ border: `1px solid ${item.color}12` }}>
                <Icon name={item.icon} fallback="Circle" size={20} className="mx-auto mb-2" style={{ color: item.color }} />
                <p className="font-mono-space text-xs text-center" style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.58rem", letterSpacing: "0.1em" }}>
                  {item.label.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative py-12 px-6 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="gold-line mb-8" />
        <p className="font-orbitron text-sm mb-2" style={{ color: "rgba(255,200,50,0.35)" }}>COSMIC EXPLORER</p>
        <p className="font-crimson text-base" style={{ color: "rgba(255,255,255,0.18)" }}>
          Charting the final frontier — one planet at a time.
        </p>
        <div className="mt-6 flex justify-center flex-wrap gap-6">
          {sections.map((s) => (
            <button key={s.id}
              className="font-mono-space transition-colors hover:opacity-60"
              style={{ color: "rgba(255,255,255,0.18)", fontSize: "0.58rem", letterSpacing: "0.15em" }}
              onClick={() => scrollTo(s.id)}>
              {s.label.toUpperCase()}
            </button>
          ))}
        </div>
      </footer>

      <PlanetModal planet={selectedPlanet} onClose={() => setSelectedPlanet(null)} />
    </div>
  );
}