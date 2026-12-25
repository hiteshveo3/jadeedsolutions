const features = [
  ["wallet", "Payments", "Check which invoices have been paid and what’s still due."],
  ["bell", "Reminders", "Send customers their appointment time the day before a visit."],
  ["box", "Orders", "Let customers see when their order is ready to collect."],
  ["key", "Staff access", "Choose who can change a booking or see payment details."],
];

const joinery = [
  ["55-customer-search", "The search", "A customer looks for an oak sideboard that will fit a narrow alcove."],
  ["57-owner-reply", "The enquiry", "Your form collects the dimensions and a photo. You reply with a quote."],
  ["53-furniture-maker", "The booking", "Once the customer accepts, you book workshop time and agree a delivery date."],
  ["59-bespoke-furniture", "The finished piece", "You deliver the sideboard, record payment and send a review request."],
];

export function IllustratedExamples({ story }: { story: "app" | "joinery" }) {
  const app = story === "app";
  const id = app ? "app-features" : "joinery-example";
  return (
    <section id={id} className="scroll-mt-24 bg-[#ffffff] py-14 text-[#0b1f10] md:py-20" aria-labelledby={id + "-title"}>
      <div className="mx-auto w-[min(1200px,100%-40px)]">
        <p className="text-sm font-semibold text-[#2e7d3c]">{app ? "Feature examples" : "A joiner’s example"}</p>
        <h2 id={id + "-title"} className="mt-2 max-w-[23em] text-[clamp(28px,4.4vw,40px)] leading-[1.14]">
          {app ? "What could your app handle?" : "How a search becomes a bespoke order"}
        </h2>
        <ol className="mt-8 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4">
          {(app ? features : joinery).map(([file, title, body]) => (
            <li key={file}>
              <div className="grid aspect-[5/4] place-items-center rounded-2xl bg-[#f2f3f6]">
                <img src={app ? `/lab-icons/${file}-1024.png` : `/illustrations/booking-story/${file}.png`}
                  width={app ? 1254 : 1024} height={app ? 1254 : 1024} alt="" loading="lazy" decoding="async"
                  className={app ? "w-[54%]" : "w-[73%]"} />
              </div>
              <h3 className="mt-4 text-[18px] leading-tight sm:text-[21px]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#4a544a] sm:text-base">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
