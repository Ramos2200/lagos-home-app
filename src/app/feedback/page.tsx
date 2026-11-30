import Link from "next/link";
import { FEEDBACK_URL } from "@/lib/beta";

export const metadata = { title: "Give feedback — IleLagos beta" };

const IDEAS = [
  "Was it easy to find a home that suits you?",
  "Were the costs (rent, fees, service charge) clear?",
  "Did anything confuse you, look broken or feel slow?",
  "What would make you trust a listing more?",
  "What's missing that you'd want before using IleLagos for real?",
];

/** Gaps we already know about in the beta, so testers don't spend time reporting them. */
const KNOWN_GAPS: { title: string; body: string }[] = [
  { title: "Your account and data stay on your device", body: "There are no passwords yet, and your saved homes, messages and listings stay in this browser. You can't sign in on another phone, and other testers can't see what you add." },
  { title: "Messages don't reach real people", body: "The sample owners and agents won't reply. WhatsApp, calls, email and text messages aren't switched on." },
  { title: "Photos you upload are only on your device", body: "Other people can't see them yet. Videos can be added as a link (YouTube, Instagram), not uploaded." },
  { title: "The map is an illustration", body: "Pins show roughly where homes are, not exact streets. A real map comes later." },
  { title: "Checks aren't real yet", body: "No ID, agent licence or document is actually checked, and IleLagos never confirms property titles. Always use a lawyer and never pay before viewing." },
  { title: "No payments", body: "You can't pay rent, deposits or fees through IleLagos — and you shouldn't send money to anyone you meet here." },
  { title: "The homes, prices and agents are samples", body: "Area prices and travel times are rough guides based on sample homes, not market data." },
  { title: "Translations are early drafts", body: "Yorùbá, Igbo, Hausa and Pidgin cover the main screens only and may have mistakes — corrections are very welcome." },
  { title: "Installing needs the live website", body: "“Add to Home Screen” works on the shared link, and offline use only covers pages you've already opened." },
];

/** Where testers go to send feedback. Uses the form link in lib/beta.ts once it's set. */
export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <p className="eyebrow">IleLagos beta</p>
      <h1 className="page-title mt-1">Thanks for testing IleLagos</h1>
      <p className="mt-2 text-[16px] text-ink-700">
        Your honest feedback shapes what we build next. The homes and people in the beta are samples, so try anything — search, save homes,
        request viewings, list a home — nothing is a real offer and nothing is sent outside the app.
      </p>

      <div className="card mt-6 p-5 sm:p-6">
        {FEEDBACK_URL ? (
          <>
            <h2 className="section-title">Send your feedback</h2>
            <p className="muted mt-1">It takes about 3 minutes. The form opens in a new tab.</p>
            <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
              Open the feedback form<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        ) : (
          <>
            <h2 className="section-title">Feedback form coming soon</h2>
            <p className="muted mt-1">
              For now, please send your thoughts to the person who shared IleLagos with you. A screenshot of anything confusing helps a lot.
            </p>
          </>
        )}
        <h3 className="mt-6 text-sm font-bold text-ink-900">Things worth telling us</h3>
        <ul className="mt-2 space-y-1.5 text-sm text-ink-700">
          {IDEAS.map((q) => (
            <li key={q} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
              {q}
            </li>
          ))}
        </ul>
      </div>

      <section className="mt-6 rounded-2xl bg-sand-50 p-5 ring-1 ring-sand-200 sm:p-6" aria-labelledby="known-gaps">
        <h2 id="known-gaps" className="section-title">Already known — no need to report</h2>
        <p className="muted mt-1">These are missing on purpose in the beta. Tell us if any of them stops you from using IleLagos, though — that helps us decide what to build first.</p>
        <ul className="mt-4 space-y-3">
          {KNOWN_GAPS.map((g) => (
            <li key={g.title} className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden />
              <div>
                <p className="text-sm font-semibold text-ink-900">{g.title}</p>
                <p className="text-sm text-ink-700">{g.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-sm text-ink-500">
        Please don&apos;t include passwords, bank details or ID numbers in feedback. <Link href="/" className="link">Back to IleLagos</Link>
      </p>
    </div>
  );
}
