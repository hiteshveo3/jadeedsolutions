import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/system/Icon";
import { CallActions } from "@/components/system/LeadActions";
import { CallSummary } from "@/components/system/LeadViews";
import { EmptyState, PageHeader } from "@/components/system/Page";
import { listBookings } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { BOOKING_STATUS_LABEL, type Booking } from "@/lib/system/types";
import { isPast, pkTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Bookings" };

function CallCard({ booking, base, past = false }: { booking: Booking; base: string; past?: boolean }) {
  return (
    <li className="jd-card jd-pad">
      <Link href={`${base}/leads/${booking.leadId}`} className="block hover:text-[#2e7d3c]">
        <h3>{booking.businessName || booking.contact?.name || "Lead"}</h3>
        <p className="jd-note">{[booking.contact?.name, booking.contact?.email].filter(Boolean).join(" · ")}</p>
      </Link>
      <CallSummary booking={booking} />
      <CallActions bookingId={booking.id} past={past} />
    </li>
  );
}

/* Calls with Sameer (from Jadeed Marketing): what's coming up (with the Meet link and
   cancel), and past calls to mark as held or no-show. Busy time is blocked in Google
   Calendar itself. */
export default async function BookingsPage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Bookings are for the Jadeed team." />;

  const all = await listBookings(200);
  const upcoming = all.filter((b) => b.status === "confirmed" && !isPast(b.startsAt)).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const toMark = all.filter((b) => b.status === "confirmed" && isPast(b.startsAt));
  const history = all.filter((b) => b.status !== "confirmed").slice(0, 50);

  return (
    <>
      <PageHeader title="Bookings" description="One call a day at most, in Pakistan time. Busy times in Google Calendar are never offered." />
      <div className="jd-stack">
        {toMark.length ? (
          <section aria-label="Did these happen?">
            <h2 className="mb-3 text-[16px]">Did these happen?</h2>
            <ul className="jd-cards">{toMark.map((booking) => <CallCard key={booking.id} booking={booking} base={base} past />)}</ul>
          </section>
        ) : null}

        <section aria-label="Coming up">
          <h2 className="mb-3 text-[16px]">Coming up</h2>
          {upcoming.length ? (
            <ul className="jd-cards">{upcoming.map((booking) => <CallCard key={booking.id} booking={booking} base={base} />)}</ul>
          ) : (
            <p className="jd-card jd-empty !px-5">No calls booked. A and B leads book a call from their private audit page.</p>
          )}
        </section>

        {history.length ? (
          <section className="jd-card jd-pad !pb-2" aria-label="Past and cancelled">
            <div className="jd-h2"><h2>Past and cancelled</h2></div>
            <ul className="jd-rows">
              {history.map((booking) => (
                <li key={booking.id}>
                  <Link href={`${base}/leads/${booking.leadId}`} className="jd-row">
                    <span className="g"><span>{booking.businessName || booking.contact?.name || "Lead"}</span><small>{pkTime(booking.startsAt)}</small></span>
                    <span className="jd-pill grey">{BOOKING_STATUS_LABEL[booking.status]}</span>
                    <Icon name="chevronRight" size={18} className="end" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
