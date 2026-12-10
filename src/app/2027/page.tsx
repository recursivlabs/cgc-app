import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { INQUIRIES } from "@/lib/inquiries";
import { EVENTS, HERO_IMAGE } from "@/lib/events";
import { currentTheme, themeMonthName } from "@/lib/themes";
import {
  Sparkles,
  MessagesSquare,
  Mic,
  BadgeCheck,
  Users,
  Video,
  Gem,
  GraduationCap,
  Briefcase,
} from "lucide-react";

export const metadata: Metadata = {
  title: "The next great young voices",
  description:
    "Common Ground Campus finds young people who can hold a hard conversation and still find common ground, and makes them known.",
  // Preview until Felisa approves the 2027 launch.
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const GET = [
  { title: "Get seen", text: "A feature on CGC channels.", Icon: Sparkles },
  { title: "Get trained", text: "The Socratic method. Hold the hard conversations.", Icon: MessagesSquare },
  { title: "Get a stage", text: "Common Bridge, summits, podcasts.", Icon: Mic },
  { title: "Get a path", text: "Published, placed, and our next ambassadors.", Icon: BadgeCheck },
];

const WINS = [
  { big: "8", text: "Student pieces in mainstream outlets" },
  { big: "7×", text: "One member, published seven times" },
  { Icon: GraduationCap, text: "Placed at Cambridge" },
  { Icon: Briefcase, text: "Hired at the Heritage Foundation" },
];

const STEPS = [
  { title: "Join", text: "Free. Takes a minute.", Icon: Users },
  { title: "Show up", text: "Post a video. Join a summit. Reply well.", Icon: Video },
  { title: "Get spotted", text: "Felisa reaches out to the standouts.", Icon: Gem },
];

const PROGRAMS = [
  { name: "Bridging the Divide", text: "Structured dialogue" },
  { name: "Bridge to Tomorrow", text: "Service projects" },
  { name: "Bridge Works", text: "Mentorship and training" },
  { name: "Common Bridge", text: "Monthly online summit" },
];

export default function NextVoices() {
  const theme = currentTheme();
  const next = EVENTS.find((e) => e.upcoming);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-[86svh] items-end overflow-hidden">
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
            We find young people who can hold a hard conversation and still find common ground. Then we make
            them known.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
            <a href="#nominate" className="btn btn-ghost">Nominate a friend</a>
          </div>
        </div>
      </section>

      {/* ── What you get ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow mb-3">Why join</p>
        <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">What you get</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GET.map(({ title, text, Icon }) => (
            <div key={title} className="card p-7">
              <Icon size={30} strokeWidth={1.75} className="text-[var(--amber)]" />
              <p className="display mt-6 text-3xl">{title}</p>
              <p className="mt-2 leading-relaxed text-[var(--ink-dim)]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Proof ────────────────────────────────────────── */}
      <section className="border-y border-[var(--line)] bg-[var(--panel)]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow mb-3">Already happening</p>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WINS.map(({ big, Icon, text }) => (
              <div key={text}>
                {big ? (
                  <p className="display text-6xl text-[var(--amber)]">{big}</p>
                ) : Icon ? (
                  <Icon size={56} strokeWidth={1.5} className="text-[var(--amber)]" />
                ) : null}
                <p className="mt-3 text-[15px] leading-snug text-[var(--ink-dim)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow mb-3">How it works</p>
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {STEPS.map(({ title, text, Icon }, i) => (
            <div key={title} className="flex items-center gap-5">
              <span
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 ${
                  i === STEPS.length - 1
                    ? "border-[var(--amber)] text-[var(--amber)]"
                    : "border-[var(--signal)] text-[var(--signal)]"
                }`}
              >
                <Icon size={26} strokeWidth={1.75} />
              </span>
              <div>
                <p className="display text-2xl">{title}</p>
                <p className="text-[15px] text-[var(--ink-dim)]">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
          <Link href="/upload" className="btn btn-ghost">Upload a video</Link>
        </div>
      </section>

      {/* ── Programs + next up ───────────────────────────── */}
      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow mb-3">Where to show up</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.map((p) => (
              <div key={p.name} className="border-t-4 border-[var(--signal)] pt-4">
                <p className="display text-2xl">{p.name}</p>
                <p className="mt-1 text-[15px] text-[var(--ink-dim)]">{p.text}</p>
              </div>
            ))}
          </div>
          {(next || theme) && (
            <div className="card mt-12 flex flex-wrap items-center justify-between gap-6 p-7">
              <div>
                {theme && (
                  <p className="eyebrow mb-2">
                    {themeMonthName(theme)} theme: {theme.title}
                  </p>
                )}
                {next && (
                  <p className="display text-2xl">
                    Next: {next.title}
                    {next.dateLabel ? ` · ${next.dateLabel}` : ""}
                  </p>
                )}
              </div>
              {next && (
                <Link href={`/events/${next.slug}`} className="btn btn-signal">Details →</Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Nominate ─────────────────────────────────────── */}
      <section id="nominate" className="border-t border-[var(--line)] bg-[var(--panel)]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Nominate a friend</p>
            <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Know a great young voice?</h2>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--ink-dim)]">
              Someone who listens as well as they argue. Tell us. Felisa reaches out herself, and every
              nomination counts toward your own feature.
            </p>
          </div>
          <InquiryForm spec={INQUIRIES.diamond} context="2027 landing page" />
        </div>
      </section>
    </>
  );
}
