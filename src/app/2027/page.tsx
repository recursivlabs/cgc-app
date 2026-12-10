import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import { INQUIRIES } from "@/lib/inquiries";
import { THEMES, themeMonthName } from "@/lib/themes";
import { Video, MessagesSquare, Sparkles, Users, Gem } from "lucide-react";

export const metadata: Metadata = {
  title: "2027: Find the Diamonds",
  description:
    "Common Ground Campus in 2027: one theme a month, ambassadors on every feed, and a search for the next great bridge builders.",
  // Preview until Felisa approves the 2027 launch.
  robots: { index: false, follow: false },
};

const ASKS = [
  { n: "1", title: "Post", text: "One short video on the month's theme.", Icon: Video },
  { n: "2", title: "Reply", text: "Join ten conversations. Be the calm voice in the comments.", Icon: MessagesSquare },
  { n: "3", title: "Spot", text: "Send us one person worth meeting.", Icon: Sparkles },
];

const PATH = [
  { title: "Join", text: "Become a #BridgeBuilder", Icon: Users },
  { title: "Show up", text: "A video, a reply, a summit", Icon: Video },
  { title: "Diamond", text: "Felisa meets you and says yes", Icon: Gem },
];

export default function Diamonds2027() {
  const year = THEMES.filter((t) => t.month.startsWith("2027"));

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-36">
        <p className="eyebrow mb-5">2027 · Starts in January</p>
        <h1 className="display max-w-4xl text-[clamp(3rem,9vw,7.5rem)]">
          Find the <span className="text-[var(--amber)]">Diamonds</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-dim)]">
          Somewhere online, a young person is listening as well as they argue. We want to meet them.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/auth/register" className="btn btn-signal">Join free →</Link>
          <a href="#spot" className="btn btn-ghost">Spot a Diamond</a>
        </div>
      </section>

      {/* ── The path ─────────────────────────────────────── */}
      <section className="border-y border-[var(--line)] bg-[var(--panel)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
          {PATH.map(({ title, text, Icon }, i) => (
            <div key={title} className="flex items-center gap-5">
              <span
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 ${
                  i === PATH.length - 1 ? "border-[var(--amber)] text-[var(--amber)]" : "border-[var(--signal)] text-[var(--signal)]"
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
      </section>

      {/* ── Three asks ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow mb-3">Every week</p>
        <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Three simple asks</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ASKS.map(({ n, title, text, Icon }) => (
            <div key={title} className="card p-8">
              <div className="flex items-center justify-between">
                <span className="display text-5xl text-[var(--amber)]">{n}</span>
                <Icon size={28} strokeWidth={1.75} className="text-[var(--ink-faint)]" />
              </div>
              <p className="display mt-6 text-3xl">{title}</p>
              <p className="mt-2 leading-relaxed text-[var(--ink-dim)]">{text}</p>
            </div>
          ))}
        </div>
        <Link href="/upload" className="btn btn-signal mt-10">Upload a video →</Link>
      </section>

      {/* ── The year ─────────────────────────────────────── */}
      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <p className="eyebrow mb-3">One theme a month</p>
          <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">The year ahead</h2>
          <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {year.map((t) => (
              <div key={t.month} className="border-t-4 border-[var(--signal)] pt-4">
                <p className="display text-3xl">{themeMonthName(t)}</p>
                <p className="mt-1 text-[15px] leading-snug text-[var(--ink-dim)]">{t.title}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15px] text-[var(--ink-dim)]">
            Each theme is revealed at the Common Bridge summit, the third Thursday of the month before.
          </p>
        </div>
      </section>

      {/* ── Spot a Diamond ───────────────────────────────── */}
      <section id="spot" className="border-t border-[var(--line)] bg-[var(--panel)]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Spot a Diamond</p>
            <h2 className="display text-[clamp(2rem,5vw,3.5rem)]">Know someone?</h2>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--ink-dim)]">
              A friend, a classmate, someone in your comments. If they can disagree without
              disconnecting, tell us. Felisa reaches out herself.
            </p>
          </div>
          <InquiryForm spec={INQUIRIES.diamond} context="2027 Diamonds page" />
        </div>
      </section>
    </>
  );
}
