import { useState } from "react";

// ===== SITE SETTINGS =====
const SITE = {
  phoneDisplay: "(917) 352-3440",
  phoneHref: "tel:+19173523440",
  smsHref: "sms:+19173523440",
  consultUrl: "https://api.leadconnectorhq.com/widget/bookings/complimentary-virtual-consult-10",
  homeUrl: "https://www.winkbrowbar.com",
  logoUrl: "https://backend.winkbrowbar.com/uploads/media/wink-white-1778762033.svg",
};

// ===== PROMOS =====
// Add new promos here. Status is automatic (New York time):
//   before `starts` -> Upcoming,  between -> Live,  after `ends` -> Past
const PROMOS = [
  {
    id: "holiday-2026",
    title: "Spend $100. Receive $25 Off.",
    summary: "A $25 credit on an additional service when you spend $100.",
    starts: "2026-12-01T00:00:00-05:00",
    ends: "2026-12-31T23:59:59-05:00",
    Content: HolidayGift2026,
  },
];
// ==================

const now = Date.now();
const live = PROMOS.filter((p) => now >= Date.parse(p.starts) && now <= Date.parse(p.ends));
const upcoming = PROMOS.filter((p) => now < Date.parse(p.starts)).sort((a, b) => Date.parse(a.starts) - Date.parse(b.starts));
const past = PROMOS.filter((p) => now > Date.parse(p.ends)).sort((a, b) => Date.parse(b.ends) - Date.parse(a.ends));

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" });

const TABS = [
  { id: "current", label: "Current Gift" },
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past Gifts" },
];

export default function GiftPromo() {
  const initial = typeof window !== "undefined" ? window.location.hash.slice(1) : "";
  const [tab, setTab] = useState(TABS.some((t) => t.id === initial) ? initial : "current");
  const go = (id) => {
    setTab(id);
    history.replaceState(null, "", id === "current" ? " " : `#${id}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen w-full bg-[#141414] font-futura text-white">
      <main className="mx-auto w-full max-w-[607px] bg-black text-center">
        <nav className="sticky top-0 z-40 flex justify-center gap-6 border-b border-[#262626] bg-black/95 px-4 backdrop-blur min-[520px]:gap-10">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={`-mb-px cursor-pointer border-b-2 py-4 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors min-[520px]:text-[12px] ${
                tab === t.id ? "border-wink-blue text-white" : "border-transparent text-wink-muted hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === "current" && (live.length ? live.map(({ id, Content }) => <Content key={id} />) : <NoLive />)}
        {tab === "upcoming" && (
          <EventList title="Upcoming Gifts" items={upcoming} empty="No upcoming gifts yet. Stay tuned." dateLabel={(p) => `Starts ${fmt(p.starts)}`} />
        )}
        {tab === "past" && <EventList title="Past Gifts" items={past} empty="No past gifts." dateLabel={(p) => `Ended ${fmt(p.ends)}`} />}

        <div className="bg-wink-foot pt-6 pb-24">
          <a
            href={SITE.homeUrl}
            className="inline-block border-b border-[#555] text-[10px] tracking-[0.11em] text-wink-muted no-underline hover:text-white"
          >
            RETURN TO WINKBROWBAR.COM
          </a>
        </div>
      </main>
      <FloatingContact />
    </div>
  );
}

/* ---------- Current promo (email layout) ---------- */
function HolidayGift2026() {
  return (
    <>
      <div className="bg-black pb-5">
        <div className="relative">
          <img
            src="/hero.jpg"
            width={1194}
            height={1017}
            alt="Wink Brow Bar — Here’s a Gift For You."
            className="block h-auto w-full [mask-image:linear-gradient(#000_85%,transparent)]"
          />
          <a href={SITE.homeUrl} aria-label="Wink Brow Bar home" className="absolute top-[6%] left-[38%] h-[17%] w-[24%]" />
        </div>

        <section className="px-4">
          <h2 className="text-[32px] leading-[38px] font-normal min-[520px]:text-[38px] min-[520px]:leading-[43px]">
            Spend $100.
            <br />
            <span className="text-wink-blue">Receive $25 Off.</span>
          </h2>
          <p className="mt-[30px] text-[15px] leading-6 min-[520px]:text-[17px]">
            Book and complete your appointment by <strong className="font-semibold text-wink-blue">December 30th</strong>
            <br className="hidden min-[520px]:inline" /> and receive a{" "}
            <strong className="font-semibold text-wink-blue">$25 credit</strong> on an additional service.
          </p>
          <span className="block text-[9px] leading-[14px] text-[#bbb]">*Terms &amp; Conditions Apply</span>
        </section>

        <hr className="mx-auto mt-9 mb-[38px] h-px w-1/2 border-0 bg-wink-rule" />

        <section>
          <p className="text-[15px] leading-[22px] min-[520px]:text-base">
            Call or text our team to book this offer.
            <br />
            Not applicable to online bookings.
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-3.5 inline-block border-b-[3px] border-wink-blue text-[23px] leading-7 font-semibold tracking-[0.11em] text-white no-underline hover:text-wink-blue"
          >
            {SITE.phoneDisplay}
          </a>
          <p className="mt-[34px] mb-8 text-[10px] font-medium tracking-[0.07em] min-[520px]:text-[11px]">
            WEST VILLAGE - UPPER EAST SIDE - COBBLE HILL
          </p>
        </section>

        <section className="mx-[6%] bg-wink-cream px-[19px] pt-[30px] pb-3.5 text-[#111]">
          <h3 className="text-[28px] leading-[34px] font-normal min-[520px]:text-[38px] min-[520px]:leading-[44px]">
            Not sure what
            <br />
            treatment to add?
            <br />
            Talk with the Experts.
          </h3>
          <p className="mt-4 mb-[18px] text-[15px] leading-6 min-[520px]:text-base">
            Book a free virtual consultation and our experts will curate
            <br className="hidden min-[520px]:inline" /> the perfect treatment for you.
          </p>
          <DarkButton href={SITE.consultUrl}>BOOK YOUR FREE CONSULTATION</DarkButton>
        </section>
      </div>

      <footer className="bg-wink-foot px-6 pt-4 pb-6 text-[11px] leading-4 text-wink-muted">
        <p>
          *Valid at all three New York studios on appointments of $100
          <br className="hidden min-[520px]:inline" /> pre-booked by phone or text with our client support team by Dec. 30. The $25 credit is
          <br className="hidden min-[520px]:inline" /> applied by our front desk toward a different service and expires Dec. 31.
        </p>
        <h4 className="my-4 font-semibold">Terms &amp; Conditions</h4>
        <ul>
          {[
            "Not applicable to existing appointments or appointments cancelled and rebooked.",
            "Minimum service spend of $100 required.",
            "One gift per guest. Cannot be combined with other offers.",
          ].map((t) => (
            <li key={t} className="before:content-['•\00a0\00a0']">{t}</li>
          ))}
        </ul>
        <h4 className="mt-4 font-semibold">Included</h4>
        <p>
          Full-priced individual services.
          <br />
          Multiple full-priced services totaling $100 or more.
          <br />
          Additional treatments and service upgrades.
          <br />
          The $25 credit can be applied to an existing appointment if an additional service is added.
        </p>
        <h4 className="mt-4 font-semibold">Does not Include</h4>
        <p>
          Discounted day packages.
          <br />
          Existing appointments.
          <br />
          Other promotional offers.
          <br />
          Retail products.
          <br />
          Not redeemable in-store. Pre-booking only.
        </p>
      </footer>
    </>
  );
}

/* ---------- No live promo ---------- */
function NoLive() {
  return (
    <section className="px-6 pt-10 pb-12">
      <a href={SITE.homeUrl} aria-label="Wink Brow Bar home" className="inline-block">
        <img src={SITE.logoUrl} alt="Wink Brow Bar" className="mx-auto block w-[136px]" />
      </a>
      <h1 className="mt-8 text-[38px] leading-[44px] font-normal">No Current Gift.</h1>
      <p className="mt-4 text-base leading-6 text-[#ccc]">Our next gift is on its way. Check back soon.</p>
    </section>
  );
}

/* ---------- Upcoming / Past ---------- */
function EventList({ title, items, empty, dateLabel }) {
  return (
    <section className="min-h-[60vh] bg-black px-6 pt-14 pb-12">
      <h2 className="text-[30px] leading-9 font-normal min-[520px]:text-[38px] min-[520px]:leading-[44px]">{title}</h2>
      <div className="mx-auto mt-5 mb-8 h-px w-16 bg-wink-blue" />
      {items.length === 0 ? (
        <p className="text-[15px] text-wink-muted">{empty}</p>
      ) : (
        <ul className="mx-auto max-w-[480px] space-y-2.5 text-left">
          {items.map((p) => (
            <li key={p.id} className="border border-[#2c2c2c] bg-[#0b0b0b] px-4 py-3.5">
              <p className="text-[10px] tracking-[0.12em] text-wink-blue uppercase">{dateLabel(p)}</p>
              <p className="mt-1 text-[17px] leading-6">{p.title}</p>
              <p className="mt-0.5 text-[12px] leading-[18px] text-wink-muted">{p.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ---------- UI bits ---------- */
function DarkButton({ href, children }) {
  return (
    <a
      href={href}
      className="block border border-[#555] bg-[#2b2b2b] text-[11px] leading-6 tracking-[0.11em] text-white no-underline transition-colors hover:bg-black"
    >
      {children}
    </a>
  );
}

function PhoneIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function TextIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function FloatingContact() {
  const btn =
    "flex items-center gap-2 px-4 py-3 text-[12px] font-medium tracking-[0.1em] text-black no-underline transition-colors hover:bg-wink-blue";
  return (
    <div className="fixed right-4 bottom-4 z-50 flex overflow-hidden rounded-full bg-white shadow-[0_6px_24px_rgba(0,0,0,0.5)] md:right-6 md:bottom-6">
      <a href={SITE.phoneHref} className={btn} aria-label={`Call ${SITE.phoneDisplay}`}>
        <PhoneIcon /> CALL
      </a>
      <span className="my-2.5 w-px bg-black/15" />
      <a href={SITE.smsHref} className={btn} aria-label={`Text ${SITE.phoneDisplay}`}>
        <TextIcon /> TEXT
      </a>
    </div>
  );
}
