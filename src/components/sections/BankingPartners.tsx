import { PARTNERS_SECTION } from "@/data/content";

export function BankingPartners() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-[70ch]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-brass" />
            <p className="text-xs font-medium tracking-[0.08em] text-brass-text uppercase">
              Lending Network
            </p>
          </div>
          <h2
            id="partners-heading"
            className="mt-4 font-serif text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-navy md:text-4xl"
          >
            {PARTNERS_SECTION.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-charcoal">
            {PARTNERS_SECTION.intro}
          </p>
        </div>

        <div className="mt-10 space-y-10">
          <div>
            <div className="flex items-baseline justify-between border-b border-hairline pb-3">
              <h3 className="font-serif text-xl font-medium text-navy md:text-2xl">
                {PARTNERS_SECTION.partnerBanksHeading}
              </h3>
              <span className="text-xs font-medium text-brass-text tabular-nums">
                {`${String(PARTNERS_SECTION.partnerBanks.length).padStart(2, "0")}+ Institutions`}
              </span>
            </div>

            <div className="mt-5 border border-hairline bg-surface">
              <ul className="grid grid-cols-1 gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-5">
                {PARTNERS_SECTION.partnerBanks.map((bank, index) => {
                  const indexLabel = String(index + 1).padStart(2, "0");
                  return (
                    <li
                      key={bank}
                      className="flex min-h-[88px] flex-col justify-between bg-surface px-5 py-5 transition-colors hover:bg-alabaster/70"
                    >
                      <span className="font-serif text-xs text-brass-text tabular-nums">
                        {indexLabel}
                      </span>
                      <span className="mt-2 font-serif text-[16px] leading-snug font-medium text-navy">
                        {bank}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center gap-3 border-t border-hairline bg-alabaster/60 px-5 py-4">
                <span aria-hidden="true" className="h-[1px] w-5 shrink-0 bg-brass" />
                <p className="font-serif text-sm text-navy italic md:text-base">
                  {PARTNERS_SECTION.partnerBanksNetworkNote}
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-hairline pb-3">
              <h3 className="font-serif text-xl font-medium text-navy md:text-2xl">
                {PARTNERS_SECTION.nbfcHeading}
              </h3>
              <span className="text-xs font-medium text-brass-text tabular-nums">
                {String(PARTNERS_SECTION.nbfcPartners.length).padStart(2, "0")}{" "}
                Partners
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-px border border-hairline bg-hairline lg:grid-cols-4">
              {PARTNERS_SECTION.nbfcPartners.map((nbfc, index) => {
                const indexLabel = String(index + 1).padStart(2, "0");
                return (
                  <li
                    key={nbfc}
                    className="flex min-h-[88px] flex-col justify-between bg-surface px-5 py-5 transition-colors hover:bg-alabaster/70"
                  >
                    <span className="font-serif text-xs text-brass-text tabular-nums">
                      {indexLabel}
                    </span>
                    <span className="mt-2 font-serif text-[16px] leading-snug font-medium text-navy">
                      {nbfc}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
