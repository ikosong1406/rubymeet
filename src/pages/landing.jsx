import { useState } from "react";
import {
  ArrowRight,
  Check,
  Heart,
  X,
  MapPin,
  Search,
  Calendar,
  Wallet,
  User,
  Gem,
  ShieldCheck,
  MessageSquareOff,
  CalendarHeart,
  LockKeyhole,
  Users,
  BadgeCheck,
  Menu,
  Sparkles,
  Rocket,
  Star,
  ChevronDown,
  Mail,
  UserPlus,
  Loader2,
} from "lucide-react";

/* ---------- Brand mark ---------- */
function RubyLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="rubyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="55%" stopColor="#b0123c" />
          <stop offset="100%" stopColor="#6d0a24" />
        </linearGradient>
        <linearGradient id="rubyHi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6b8a" />
          <stop offset="100%" stopColor="#b0123c" />
        </linearGradient>
      </defs>
      <path
        d="M32 58 L8 32 A14 14 0 0 1 32 20 A14 14 0 0 1 56 32 Z"
        fill="url(#rubyG)"
      />
      <path
        d="M32 20 L20 32 L32 58 L44 32 Z"
        fill="url(#rubyHi)"
        opacity="0.85"
      />
      <path d="M8 32 L20 32 L32 20 Z" fill="#ff8fa3" opacity="0.6" />
      <path d="M56 32 L44 32 L32 20 Z" fill="#ff8fa3" opacity="0.6" />
      <path d="M20 32 L44 32 L32 58 Z" fill="#7a0c27" opacity="0.45" />
    </svg>
  );
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const stats = [
  { icon: Users, value: "10K+", label: "Active Members" },
  { icon: Heart, value: "95%", label: "Match Rate" },
  { icon: Calendar, value: "80%", label: "Meet in Person" },
  { icon: BadgeCheck, value: "100%", label: "Verified Users" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Profiles",
    desc: "Every member passes identity checks, so you know exactly who you are meeting.",
  },
  {
    icon: MessageSquareOff,
    title: "No Private Chat",
    desc: "Skip endless texting. RUBYMEET is built to get you from match to real date.",
  },
  {
    icon: CalendarHeart,
    title: "Real-Life Dates",
    desc: "Arrange a genuine in-person meeting directly through the platform.",
  },
  {
    icon: LockKeyhole,
    title: "Safety First",
    desc: "Location sharing, date check-ins and a 24/7 safety team keep every meeting secure.",
  },
];

const plans = [
  {
    name: "Ruby",
    price: "£19",
    featured: true,
    perks: [
      "Unlimited matches",
      "Priority visibility",
      "Real-life date scheduling",
      "Ruby commitment badge",
      "Date safety check-in",
    ],
  },
  {
    name: "Premium",
    price: "£39",
    featured: false,
    perks: [
      "Everything in Ruby",
      "Concierge matching",
      "Profile boost",
      "Dedicated support",
      "Early access to new features",
    ],
  },
];

const faqs = [
  {
    q: "How is RUBYMEET different from other dating apps?",
    a: "RUBYMEET is built around real-life meetings, not endless chatting. You set a commitment level, match with compatible verified people, and arrange an actual date — no private chat required.",
  },
  {
    q: "Who can join?",
    a: "The platform connects UK citizens with verified non-UK residents who are serious about genuine, meaningful relationships.",
  },
  {
    q: "How are profiles verified?",
    a: "Every member completes an identity verification step before their profile goes live. Verified members get a badge that appears on their profile.",
  },
  {
    q: "Is my safety protected?",
    a: "Yes. Date check-ins, location sharing with trusted contacts, and a 24/7 safety team are built into every real-life date arranged through RUBYMEET.",
  },
  {
    q: "When does the app launch?",
    a: "The app is in final development. Join the waitlist and you will be among the first to get access the moment we launch.",
  },
];

/* ---------- London skyline silhouette ---------- */
function Skyline() {
  return (
    <svg
      className="absolute bottom-0 left-0 h-28 w-full opacity-40 sm:h-40"
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill="#050d26"
        d="M0 180 V120 H40 V100 H70 V120 H110 V90 H150 V120 H190 V105 H230 V120
           H270 V80 H300 V120 H340 V100 H380 V120 H420 V70 H450 L465 40 L480 70
           V120 H520 V95 H560 V120 H600 V85 H640 V120 H690 V60 H720 L735 15 L750 60
           V120 H800 V90 H840 V120 H880 V100 H920 V120 H960 V80 H1000 V120 H1040 V95
           H1080 V120 H1120 V70 H1160 V120 H1200 V100 H1240 V120 H1280 V90 H1320 V120
           H1360 V105 H1400 V120 H1440 V180 Z"
      />
    </svg>
  );
}

/* ---------- Waitlist form ---------- */
function WaitlistForm({ compact = false }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    // Simulate an API call — replace with your real waitlist endpoint
    setTimeout(() => setStatus("success"), 900);
  };

  if (status === "success") {
    return (
      <div
        className={`rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-6 py-6 text-center ${
          compact ? "" : "mx-auto max-w-md"
        }`}
      >
        <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-emerald-500">
          <Check className="h-6 w-6 text-white" strokeWidth={3} />
        </div>
        <p className="font-semibold text-emerald-300">
          You're on the waitlist!
        </p>
        <p className="mt-1 text-sm text-emerald-200/80">
          We'll email <span className="font-medium">{email}</span> the moment
          RUBYMEET launches.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className={`w-full ${compact ? "" : "mx-auto max-w-md"}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <UserPlus className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/40" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="w-full rounded-full border border-navy-900/15 bg-white/90 py-3 pl-10 pr-4 text-sm text-navy-900 outline-none transition placeholder:text-navy-900/40 focus:border-ruby-500 focus:ring-2 focus:ring-ruby-500/20"
          />
        </div>
        <div className="relative flex-1">
          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/40" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            aria-label="Email address"
            className="w-full rounded-full border border-navy-900/15 bg-white/90 py-3 pl-10 pr-4 text-sm text-navy-900 outline-none transition placeholder:text-navy-900/40 focus:border-ruby-500 focus:ring-2 focus:ring-ruby-500/20"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="ruby-glow inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-70"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Joining...
            </>
          ) : (
            <>
              Join Waitlist
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {error && (
        <p className="mt-2 pl-4 text-xs font-medium text-ruby-600">{error}</p>
      )}
    </form>
  );
}

/* ---------- FAQ item ---------- */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white/80 backdrop-blur">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
      >
        <span className="text-sm font-semibold text-navy-900 sm:text-base">
          {q}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-ruby-600 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <p className="px-5 pb-5 text-sm leading-relaxed text-navy-900/70 sm:px-6">
          {a}
        </p>
      )}
    </div>
  );
}

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section id="home" className="relative hero-sky">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-ruby-500/10 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl sm:h-96 sm:w-96" />
        </div>

        {/* ---------- NAVBAR ---------- */}
        <header className="relative z-30 mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:py-5">
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3">
            <RubyLogo size={38} />
            <div>
              <div className="text-xl font-extrabold tracking-tight sm:text-2xl">
                <span className="text-ruby-600">RUBY</span>
                <span className="text-navy-900">MEET</span>
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-navy-900 lg:flex">
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative transition hover:text-ruby-600 ${
                  i === 0 ? "text-ruby-600" : ""
                }`}
              >
                {link.label}
                {i === 0 && (
                  <span className="absolute -bottom-2 left-0 right-0 h-0.5 rounded bg-ruby-600" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#waitlist"
              className="ruby-glow rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Join Waitlist
            </a>
          </div>

          <button
            className="rounded-lg p-2 text-navy-900 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </header>

        {/* ---------- MOBILE MENU ---------- */}
        {menuOpen && (
          <div className="relative z-30 mx-4 mb-4 rounded-2xl border border-navy-900/10 bg-white/95 p-4 shadow-xl backdrop-blur lg:hidden">
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-navy-900 transition hover:bg-ruby-600/5 hover:text-ruby-600"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 flex flex-col gap-2 border-t border-navy-900/10 pt-3">
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="ruby-glow rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Join Waitlist
              </a>
            </div>
          </div>
        )}

        {/* ---------- HERO CONTENT ---------- */}
        <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-4 sm:px-6 sm:pb-24 sm:pt-6 lg:grid-cols-2 lg:gap-8 lg:pb-28">
          {/* Left copy */}
          <div className="text-center lg:text-left">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-ruby-600">Love</span>{" "}
              <span className="text-navy-900">has value.</span>
            </h1>
            <h2 className="font-display mt-2 text-2xl font-bold text-navy-900 sm:text-3xl lg:text-4xl">
              Make every meeting count.
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-navy-900/80 sm:mt-6 sm:text-[15px] lg:mx-0">
              RUBYMEET is a premium dating platform for verified singles who are
              serious about genuine, meaningful relationships.
            </p>

            <ul className="mx-auto mt-6 inline-flex max-w-lg flex-col space-y-3 text-left">
              {[
                "Set your Ruby commitment level",
                "Match with compatible people",
                "Arrange a real-life date",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-navy-900 sm:text-[15px]"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ruby-600">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#waitlist"
                className="ruby-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-8 py-4 text-base font-semibold text-white transition hover:brightness-110 sm:w-auto"
              >
                Create Your Account
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right visual: couple + phone */}
          <div className="relative mx-auto min-h-[420px] w-full max-w-md sm:min-h-[500px] lg:max-w-none lg:min-h-[560px]">
            {/* Couple image */}
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
              <img
                src="https://i.pinimg.com/736x/8b/a8/36/8ba836fac6c59e0079b982e970a0f9d3.jpg"
                alt="Happy couple in London"
                className="h-full w-full object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#e9eefb]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#e9eefb] lg:via-transparent" />
            </div>

            {/* Phone mockup */}
            <div className="phone-tilt phone-float absolute -right-2 bottom-0 w-[190px] sm:w-[240px] lg:w-[270px]">
              <div className="rounded-[1.8rem] border-[8px] border-navy-900 bg-navy-900 shadow-2xl sm:rounded-[2.2rem] sm:border-[10px]">
                <div className="overflow-hidden rounded-[1.3rem] bg-white sm:rounded-[1.6rem]">
                  {/* status bar */}
                  <div className="flex items-center justify-between px-4 pt-3 text-[9px] font-semibold text-navy-900 sm:text-[10px]">
                    <span>9:41</span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-navy-900" />
                      <span className="h-1.5 w-1.5 rounded-full bg-navy-900" />
                    </span>
                  </div>

                  {/* app header */}
                  <div className="px-4 pb-2 pt-1 text-center sm:pt-2">
                    <div className="mx-auto mb-1 w-7 sm:w-8">
                      <RubyLogo size={30} />
                    </div>
                    <div className="text-xs font-extrabold sm:text-sm">
                      <span className="text-ruby-600">RUBY</span>
                      <span className="text-navy-900">MEET</span>
                    </div>
                    <div className="text-[8px] text-navy-900/70 sm:text-[9px]">
                      Love has value.
                    </div>
                  </div>

                  {/* profile card */}
                  <div className="mx-2.5 rounded-2xl bg-gradient-to-b from-sky-50 to-white p-2 shadow-sm sm:mx-3">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
                        alt="Emily profile"
                        className="h-28 w-full object-cover sm:h-40"
                      />
                      <span className="absolute bottom-2 right-2 grid h-5 w-5 place-items-center rounded-full bg-sky-500 sm:h-6 sm:w-6">
                        <Check
                          className="h-3 w-3 text-white sm:h-3.5 sm:w-3.5"
                          strokeWidth={3}
                        />
                      </span>
                    </div>
                    <div className="mt-2 px-1">
                      <div className="text-xs font-bold text-navy-900 sm:text-sm">
                        Emily, 28
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[9px] text-navy-900/70 sm:text-[10px]">
                        <MapPin className="h-2.5 w-2.5 text-ruby-600 sm:h-3 sm:w-3" />
                        London · 3 km
                      </div>
                      <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-ruby-600/10 px-2 py-0.5 text-[9px] font-semibold text-ruby-700 sm:text-[10px]">
                        <Gem className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> 50 RBY
                      </div>
                    </div>

                    {/* action buttons */}
                    <div className="mt-2.5 flex items-center justify-center gap-3 pb-2 sm:mt-3 sm:gap-4">
                      <button className="grid h-9 w-9 place-items-center rounded-full border border-navy-900/15 bg-white shadow sm:h-11 sm:w-11">
                        <X className="h-4 w-4 text-navy-900 sm:h-5 sm:w-5" />
                      </button>
                      <button className="ruby-glow grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 sm:h-11 sm:w-11">
                        <Heart className="h-4 w-4 fill-white text-white sm:h-5 sm:w-5" />
                      </button>
                    </div>
                  </div>

                  {/* bottom nav */}
                  <div className="mt-2 grid grid-cols-5 border-t border-navy-900/10 bg-white px-1 py-1.5 text-[8px] text-navy-900/60 sm:py-2 sm:text-[9px]">
                    {[
                      { icon: Search, label: "Discover", active: true },
                      { icon: Heart, label: "Matches" },
                      { icon: Calendar, label: "Dates" },
                      { icon: Wallet, label: "Wallet" },
                      { icon: User, label: "Profile" },
                    ].map(({ icon: Icon, label, active }) => (
                      <div
                        key={label}
                        className={`flex flex-col items-center gap-0.5 ${
                          active ? "text-ruby-600" : ""
                        }`}
                      >
                        <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="wave-top" />
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section id="features" className="bg-[#f5f7fb] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-ruby-600/20 bg-ruby-600/5 px-4 py-1.5 text-xs font-semibold text-ruby-700">
              <Sparkles className="h-3.5 w-3.5" />
              Why RUBYMEET
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
              Built for <span className="text-ruby-600">real</span> connections
            </h2>
            <p className="mt-4 text-sm text-navy-900/70 sm:text-base">
              Every feature is designed to help you move from a match to a
              genuine in-person date — safely and confidently.
            </p>
          </div>

          <div className="mt-12 grid gap-5 grid-cols-2">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-2xl border border-navy-900/10 bg-white/80 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-ruby-600/30 hover:shadow-[0_20px_50px_-25px_rgba(176,18,60,0.4)]"
              >
                <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-ruby-500/15 to-ruby-700/10 ring-1 ring-ruby-600/15">
                  <Icon className="h-6 w-6 text-ruby-600" />
                </div>
                <h3 className="text-base font-bold text-navy-900 sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/70">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WAITLIST SECTION ================= */}
      <section
        id="waitlist"
        className="relative overflow-hidden bg-[#f5f7fb] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-navy-900/10 bg-gradient-to-br from-white via-[#f7f1f4] to-[#f0f3fb] px-5 py-10 text-center shadow-[0_30px_80px_-40px_rgba(10,23,56,0.45)] sm:px-10 sm:py-14">
            {/* decorative ruby glow */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-ruby-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-indigo-400/15 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-ruby-600/20 bg-white/70 px-4 py-1.5 text-xs font-semibold text-ruby-700">
                <Rocket className="h-3.5 w-3.5" />
                Launching soon
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
                Be first in line for{" "}
                <span className="text-ruby-600">RUBYMEET</span>
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-navy-900/70 sm:text-base">
                The app is coming soon. Join the waitlist and we'll notify you
                the moment it's ready.
              </p>

              <div className="mt-8">
                <WaitlistForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRICING SECTION ================= */}
      <section id="pricing" className="bg-[#f5f7fb] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-ruby-600/20 bg-ruby-600/5 px-4 py-1.5 text-xs font-semibold text-ruby-700">
              <Star className="h-3.5 w-3.5" />
              Pricing
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
              Simple, <span className="text-ruby-600">transparent</span> plans
            </h2>
            <p className="mt-4 text-sm text-navy-900/70 sm:text-base">
              Start free, upgrade when you're ready to take matching seriously.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-6 sm:p-8 ${
                  plan.featured
                    ? "border-ruby-600/40 bg-gradient-to-b from-ruby-600/[0.08] to-white shadow-[0_30px_70px_-30px_rgba(176,18,60,0.5)] md:-translate-y-4"
                    : "border-navy-900/10 bg-white/80 backdrop-blur"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-navy-900">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-navy-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-navy-900/60">/mo</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-navy-900/80">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-ruby-600"
                        strokeWidth={3}
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section id="faq" className="bg-[#f5f7fb] pb-20 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-ruby-600/20 bg-ruby-600/5 px-4 py-1.5 text-xs font-semibold text-ruby-700">
              FAQ
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
              Questions? <span className="text-ruby-600">Answered.</span>
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((f) => (
              <FaqItem key={f.q} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= DARK STATS BAND ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-ruby-600/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        </div>
        <Skyline />

        {/* top wave */}
        <svg
          className="block w-full"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
        >
          <path fill="#f5f7fb" d="M0 0 H1440 V20 C1100 70 340 70 0 20 Z" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-16">
          <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">
            More than a match —{" "}
            <span className="italic">a real connection.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/70 sm:text-base">
            Join RUBYMEET today and take the first step towards something real.
          </p>

          <a
            href="#waitlist"
            className="ruby-glow mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-ruby-500 to-ruby-700 px-8 py-4 text-base font-semibold text-white transition hover:brightness-110 sm:mt-12"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        {/* bottom wave */}
        <svg
          className="relative z-10 block w-full"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
        >
          <path fill="#f5f7fb" d="M0 60 V40 C360 0 1080 0 1440 40 V60 Z" />
        </svg>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#f5f7fb] px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <a href="#home" className="flex items-center gap-2.5">
            <RubyLogo size={32} />
            <div className="text-lg font-extrabold">
              <span className="text-ruby-600">RUBY</span>
              <span className="text-navy-900">MEET</span>
            </div>
          </a>
          <p className="text-xs text-navy-900/60 sm:text-sm">
            © {new Date().getFullYear()} RUBYMEET. Love has value.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-navy-900/70">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="transition hover:text-ruby-600"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
