import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { INQUIRIES } from "@/lib/inquiries";
import { EVENTS, HERO_IMAGE } from "@/lib/events";
import { currentTheme, themeMonthName } from "@/lib/themes";
import { MessagesSquare, Users, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "The next great young voices",
  description:
    "A community of young people learning to talk across the divide, and lifting each other up. Join free.",
  // Preview until Felisa approves the 2027 launch.
  robots: { index: false, follow: false },
};

export const revalidate = 3600;

const REASONS = [
  {
    title: "Find your people",
    text: "Young people across the country who want to make a difference, and can disagree without disconnecting.",
    Icon: Users,
  },
  {
    title: "Learn the skill",
    text: "How to hold a hard conversation and still find common ground. Practiced every month, together.",
    Icon: MessagesSquare,
  },
  {
    title: "Get lifted up",
    text: "We feature members, mentor them and open doors. Members have been published, placed and hired.",
    Icon: HeartHandshake,
  },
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
            A community of young people learning to talk across the divide, and lifting each other up.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/auth/register" className="btn btn-signal">Join the community →</Link>
            <a href="#common-bridge" className="btn btn-ghost">See the monthly forum</a>
          </div>
        </div>
      </section>

      {/* ── Why join ─────────────────────────────────────── */}
      <section className={LIGHT}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="eyebrow mb-3 !text-[#1F6FB0]">Why join</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">A community that has your back</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REASONS.map(({ title, text, Icon }) => (
              <div key={title} className="rounded-2xl bg-white p-8 shadow-[0_2px_0_#E2DFD8]">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F3FD] text-[#1F6FB0]">
                  <Icon size={28} strokeWidth={2} />
                </span>
                <p className="display mt-6 text-3xl">{title}</p>
                <p className="mt-3 leading-relaxed text-[#4A4A52]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Common Bridge: the monthly forum ─────────────── */}
      <section id="common-bridge" className="bg-[var(--signal)] text-[#0B0B0E]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em]">The heart of it</p>
            <h2 className="display mt-3 text-[clamp(2.4rem,6vw,4.5rem)]">Common Bridge</h2>
            <p className="mt-2 text-xl font-semibold">Our monthly forum. Online and free.</p>
            <ul className="mt-6 space-y-3 text-lg">
              <li className="flex gap-3"><span className="font-bold">→</span>Hear from people bridging the divide</li>
              <li className="flex gap-3"><span className="font-bold">→</span>Practice the month's theme together</li>
              <li className="flex gap-3"><span className="font-bold">→</span>Meet members, and bring one friend</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {next ? (
                <Link href={`/events/${next.slug}`} className="btn bg-[#121216] text-[var(--ink)] hover:-translate-y-px">
                  Save my seat →
                </Link>
              ) : (
                <Link href="/auth/register" className="btn bg-[#121216] text-[var(--ink)] hover:-translate-y-px">
                  Join to get the invite →
                </Link>
              )}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
            <img src="/events/columbus-state.jpg" alt="Common Ground Campus members in conversation" className="h-64 w-full object-cover" loading="lazy" />
            <div className="p-6">
              {theme && (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1F6FB0]">
                  {themeMonthName(theme)} theme
                </p>
              )}
              <p className="display mt-1 text-3xl">{theme ? theme.title : "Next forum"}</p>
              {next && (
                <p className="mt-2 text-[#4A4A52]">
                  {next.title}
                  {next.dateLabel ? ` · ${next.dateLabel}` : ""}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Join ─────────────────────────────────────────── */}
      <section className={LIGHT}>
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="display text-[clamp(2.2rem,6vw,4rem)]">Join the community</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#4A4A52]">
            Free. Takes a minute. You get the monthly forum invite, the theme, and a community that props you up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
            <a href="#bring-one" className="btn border border-[#121216] text-[#121216]">Bring a friend</a>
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
