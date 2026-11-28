import Seo from './Seo';
import PageHero from './PageHero';
import { Section } from './ui/Section';

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocumentProps {
  title: string;
  description: string;
  path: string;
  subtitle: string;
  notice: string;
  sections: LegalSection[];
}

const OWNER_MARK = '[Owner to review]';

function Paragraph({ text }: { text: string }) {
  if (text.startsWith(OWNER_MARK)) {
    return (
      <p className="text-brand-slate leading-relaxed">
        <strong className="font-semibold text-brand-dark">{OWNER_MARK}</strong>
        {text.slice(OWNER_MARK.length)}
      </p>
    );
  }
  return <p className="text-brand-slate leading-relaxed">{text}</p>;
}

export default function LegalDocument({ title, description, path, subtitle, notice, sections }: LegalDocumentProps) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHero eyebrow="Legal" title={title} subtitle={subtitle} />
      <Section bg="offwhite">
        <article className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-brand-gold/50 bg-brand-gold-light px-5 py-4 text-sm leading-relaxed text-brand-dark">
            <strong className="font-semibold">{OWNER_MARK}</strong> {notice}
          </div>
          <div className="mt-8 space-y-8 rounded-xl bg-white p-6 shadow-card sm:p-10">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold">{section.heading}</h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((paragraph) => (
                    <Paragraph key={paragraph} text={paragraph} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </Section>
    </>
  );
}
