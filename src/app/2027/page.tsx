import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { INQUIRIES } from "@/lib/inquiries";
import { EVENTS, HERO_IMAGE } from "@/lib/events";
import { currentTheme, themeMonthName } from "@/lib/themes";
import { Search, MessagesSquare, Rocket, Users, GraduationCap, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "The next great young voices",
  description:
    "Common Ground Campus finds young people, teaches them to hold a hard conversation, and helps them build opportunity and impact.",
  // Preview until Felisa approves the 2027 launch.
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const STEPS = [
  {
    n: "1",
    title: "We find you",
    text: "At a summit, on campus, or because a friend brought you.",
    img: "/events/wvu-audience.jpg",
    Icon: Search,
  },
  {
    n: "2",
    title: "You learn dialogue",
    text: "The Socratic method. Steelman first. Hold a hard conversation and still find common ground.",
    img: "/events/hero-wvu-stage.jpg",
    Icon: MessagesSquare,
  },
  {
    n: "3",
    title: "You build your path",
    text: "Get published, placed and paid to lead. Make an impact where you live.",
    img: "/events/chicago-cleanup.jpg",
    Icon: Rocket,
  },
];

const WINS = [
  { big: "8", text: "Pieces in mainstream outlets" },
  { big: "7×", text: "One member, published seven times" },
  { big: "Cambridge", text: "A member placed there" },
  { big: "Heritage", text: "A member hired there" },
];

const PROGRAMS = [
  { name: "Bridge Works", text: "Training and mentorship", img: "/events/rollins.jpg", Icon: GraduationCap },
  { name: "Bridging the Divide", text: "Real conversations, face to face", img: "/events/ug.jpg", Icon: MessagesSquare },
  { name: "Common Bridge", text: "Monthly online summit", img: "/events/columbus-state.jpg", Icon: Users },
  { name: "Bridge to Tomorrow", text: "Service projects together", img: "/events/txb.jpg", Icon: HeartHandshake },
];

const LIGHT = "bg-[#F3F1EC] text-[#121216]";

export default function NextVoices() {
  const theme = currentTheme();
  const next = EVENTS.find((e) => e.upcoming);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-[80svh] items-end overflow-hidden">
        <div className="hero-img">
          <img src={HERO_IMAGE} alt="Young leaders in conversation at a Common Ground Campus event" fetchPriority="high" />
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-40">
          <p className="eyebrow mb-5">Common Ground Campus</p>
          <h1 className="display max-w-5xl text-[clamp(2.9rem,8vw,6.75rem)]">
            The next great
            <br />
            <span className="text-[var(--amber)]">young voices</span>
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed">
            We find young people, teach them to hold a hard conversation, and help them build opportunity and impact.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
            <a href="#bring-one" className="btn btn-ghost">Bring a friend</a>
          </div>
        </div>
      </section>

      {/* ── Find · Learn · Build ─────────────────────────── */}
      <section className={LIGHT}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow mb-3 !text-[#1F6FB0]">How it works</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Find. Learn. Build.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map(({ n, title, text, img, Icon }) => (
              <div key={n} className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_0_#E2DFD8]">
                <div className="relative h-48">
                  <img src={img} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <span className="display absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--amber)] text-2xl text-[#121216]">
                    {n}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <Icon size={24} strokeWidth={2} className="text-[#1F6FB0]" />
                    <p className="display text-3xl">{title}</p>
                  </div>
                  <p className="mt-3 leading-relaxed text-[#4A4A52]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Proof ────────────────────────────────────────── */}
      <section className="bg-[var(--signal)] text-[#0B0B0E]">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]">Already working</p>
          <div className="mt-6 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {WINS.map(({ big, text }) => (
              <div key={text}>
                <p className="display text-[clamp(2.4rem,5vw,3.75rem)]">{big}</p>
                <p className="mt-2 text-[15px] leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programs ─────────────────────────────────────── */}
      <section className={LIGHT}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow mb-3 !text-[#1F6FB0]">Four ways in</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Pick where you show up</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map(({ name, text, img, Icon }) => (
              <div key={name} className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_0_#E2DFD8]">
                <img src={img} alt="" className="h-36 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <Icon size={22} strokeWidth={2} className="text-[#1F6FB0]" />
                  <p className="display mt-3 text-2xl">{name}</p>
                  <p className="mt-1 text-[15px] text-[#4A4A52]">{text}</p>
                </div>
              </div>
            ))}
          </div>
          {(next || theme) && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#121216] p-7 text-[var(--ink)]">
              <div>
                {theme && (
                  <p className="eyebrow mb-2 !text-[var(--amber)]">
                    {themeMonthName(theme)} theme: {theme.title}
                  </p>
                )}
                {next && (
                  <p className="display text-2xl">
                    Next: {next.title}
                    {next.dateLabel ? ` · ${next.dateLabel}` : ""}
                  </p>
                )}
                <p className="mt-2 text-[15px] text-[var(--ink-dim)]">Free and online. Bring one new person.</p>
              </div>
              {next && (
                <Link href={`/events/${next.slug}`} className="btn btn-signal">Save my seat →</Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Bring one ────────────────────────────────────── */}
      <section id="bring-one" className="border-t border-[var(--line)] bg-[var(--panel)]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Bring one</p>
            <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Know someone who should be here?</h2>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--ink-dim)]">
              Someone who listens as well as they argue. Tell us who, and Felisa will invite them to the next
              Common Bridge.
            </p>
          </div>
          <InquiryForm spec={INQUIRIES.diamond} context="2027 landing page" />
        </div>
      </section>
    </>
  );
}
