import { PartnerLogoTile } from "@/components/ui/PartnerLogoTile";
import { RevealSection } from "@/components/ui/RevealSection";
import { PARTNERS_SECTION } from "@/data/content";

export function BankingPartners() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-b border-hairline bg-alabaster"
    >
      <RevealSection className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-20">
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

        <div className="mt-10 space-y-12">
          <div>
            <div className="flex items-baseline justify-between border-b border-hairline pb-3">
              <h3 className="font-serif text-xl font-medium text-navy md:text-2xl">
                {PARTNERS_SECTION.partnerBanksHeading}
              </h3>
              <span className="text-xs font-medium text-brass-text tabular-nums">
                {`${String(PARTNERS_SECTION.partnerBankItems.length).padStart(2, "0")}+ Institutions`}
              </span>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
              {PARTNERS_SECTION.partnerBankItems.map((bank) => (
                <li key={bank.name}>
                  <PartnerLogoTile item={bank} />
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-3 rounded-lg border border-hairline bg-surface px-5 py-4">
              <span aria-hidden="true" className="h-[1px] w-5 shrink-0 bg-brass" />
              <p className="font-serif text-sm text-navy italic md:text-base">
                {PARTNERS_SECTION.partnerBanksNetworkNote}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between border-b border-hairline pb-3">
              <h3 className="font-serif text-xl font-medium text-navy md:text-2xl">
                {PARTNERS_SECTION.nbfcHeading}
              </h3>
              <span className="text-xs font-medium text-brass-text tabular-nums">
                {String(PARTNERS_SECTION.nbfcPartnerItems.length).padStart(2, "0")}{" "}
                Partners
              </span>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              {PARTNERS_SECTION.nbfcPartnerItems.map((nbfc) => (
                <li key={nbfc.name}>
                  <PartnerLogoTile item={nbfc} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
