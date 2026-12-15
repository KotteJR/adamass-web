import { AwsCabinetFigure } from "@legacy/components/brand/figures/AwsCabinetFigure";
import { ArrowLink } from "@legacy/components/kit/ArrowLink";
import { Container } from "@legacy/components/kit/Container";
import { SectionHeading } from "@legacy/components/kit/SectionHeading";
import { getCopy } from "@legacy/content/copy";
import { anchors } from "@legacy/content/site";
import { AwsExplorer } from "./aws/AwsExplorer";

/** AWS, from the first account up: the explorer, then how buying works. */
export async function Aws({ as = "h2" }: { as?: "h1" | "h2" } = {}) {
  const { awsOffers, awsSection } = await getCopy();
  const { tabsLabel, legend, listed, direct } = awsSection;
  return (
    <section id={anchors.aws} aria-labelledby="aws-title" className="pt-16 pb-20 lg:pt-[72px] lg:pb-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeading id="aws-title" as={as} headline={awsSection.headline} />
          <p className="max-w-[400px] text-base text-slate">{awsSection.intro}</p>
        </div>

        <AwsExplorer
          offers={awsOffers}
          labels={{ tabsLabel, legend, listed, direct }}
          figure={<AwsCabinetFigure label={awsSection.figureLabel} />}
        />

        <div className="grid gap-8 pt-1 md:grid-cols-3">
          {awsSection.notes.map((note) => (
            <div key={note.title} className="flex flex-col gap-2">
              <h3 className="text-base font-medium">{note.title}</h3>
              <p className="text-md leading-[1.55] text-slate">{note.body}</p>
              {note.link ? <ArrowLink href={note.link.href}>{note.link.label}</ArrowLink> : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
