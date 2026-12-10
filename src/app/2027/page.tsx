import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { INQUIRIES } from "@/lib/inquiries";
import { EVENTS, HERO_IMAGE } from "@/lib/events";
import { currentTheme, themeMonthName } from "@/lib/themes";
import { MessagesSquare, Mic, DoorOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "The next great young voices",
  description:
    "Learn to hold a hard conversation, build your own opportunities and make an impact. Join Common Ground Campus free.",
  // Preview until Felisa approves the 2027 launch.
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const REASONS = [
  {
    title: "Learn to talk to anyone",
    text: "The Socratic method, taught by people who do it. Hold a hard conversation without losing a friend.",
    img: "/events/hero-wvu-stage.jpg",
    Icon: MessagesSquare,
    proof: "Monthly training",
  },
  {
    title: "Get a stage",
    text: "Speak at summits, post on our channels, write for real outlets. We put your voice in front of people.",
    img: "/events/columbus-state.jpg",
    Icon: Mic,
    proof: "8 pieces in mainstream outlets",
  },
  {
    title: "Open doors",
    text: "Mentors, letters, introductions. Members have been published, placed and hired.",
    img: "/events/wvu-audience.jpg",
    Icon: DoorOpen,
    proof: "Cambridge · Heritage Foundation",
  },
];

const START = [
  { n: "1", title: "Join free", text: "Takes a minute." },
  { n: "2", title: "Come to Common Bridge", text: "Our monthly online summit." },
  { n: "3", title: "Bring one friend", text: "Every guest grows the community." },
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
            Learn to hold a hard conversation. Build your own opportunities. Make an impact.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
            <a href="#why" className="btn btn-ghost">Why join</a>
          </div>
        </div>
      </section>

      {/* ── The problem ──────────────────────────────────── */}
      <section className={LIGHT}>
        <div className="mx-auto max-w-4xl px-5 py-20 text-center">
          <p className="display text-[clamp(2.2rem,6vw,4.5rem)]">
            Everyone is talking.
            <br />
            <span className="text-[#1F6FB0]">Almost no one is listening.</span>
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4A4A52]">
            The people who can disagree and still find common ground are rare. They get trusted, heard and
            hired. We find them young and help them grow.
          </p>
        </div>
      </section>

      {/* ── Why join ─────────────────────────────────────── */}
      <section id="why" className={`${LIGHT} border-t border-[#E2DFD8]`}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow mb-3 !text-[#1F6FB0]">Why join</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">What you get</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REASONS.map(({ title, text, img, Icon, proof }) => (
              <div key={title} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_0_#E2DFD8]">
                <img src={img} alt="" className="h-48 w-full object-cover" loading="lazy" />
                <div className="flex flex-1 flex-col p-6">
                  <Icon size={28} strokeWidth={2} className="text-[#1F6FB0]" />
                  <p className="display mt-4 text-3xl">{title}</p>
                  <p className="mt-3 flex-1 leading-relaxed text-[#4A4A52]">{text}</p>
                  <p className="mt-5 inline-flex self-start rounded-full bg-[#FFF1DE] px-4 py-2 text-sm font-semibold text-[#9A5A00]">
                    {proof}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How to start ─────────────────────────────────── */}
      <section className="bg-[var(--signal)] text-[#0B0B0E]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]">How to start</p>
          <h2 className="display mt-3 text-[clamp(2rem,5vw,3.5rem)]">Three steps. Free.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {START.map(({ n, title, text }) => (
              <div key={n} className="flex items-center gap-5 rounded-2xl bg-white/90 p-6">
                <span className="display flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#121216] text-2xl text-[var(--amber)]">
                  {n}
                </span>
                <div>
                  <p className="display text-2xl">{title}</p>
                  <p className="text-[15px] text-[#4A4A52]">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link href="/auth/register" className="btn bg-[#121216] text-[var(--ink)] hover:-translate-y-px">Join free →</Link>
            {next && (
              <Link href={`/events/${next.slug}`} className="font-semibold underline underline-offset-4">
                Next: {next.title}
                {next.dateLabel ? ` · ${next.dateLabel}` : ""}
                {theme ? ` · ${theme.title}` : ""}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Bring one ────────────────────────────────────── */}
      <section id="bring-one" className="bg-[var(--panel)]">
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
