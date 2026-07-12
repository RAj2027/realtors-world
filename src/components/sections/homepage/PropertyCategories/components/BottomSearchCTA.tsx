import NextLink from 'next/link';
import { Container } from '@/components/ui/Container';
import { Heading } from '@/components/ui/Heading';

/**
 * Arrow icon for the CTA button.
 */
function ArrowRightIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="m20.78 12.531-6.75 6.75a.75.75 0 1 1-1.06-1.061l5.47-5.47H3.75a.75.75 0 1 1 0-1.5h14.69l-5.47-5.469a.75.75 0 1 1 1.06-1.061l6.75 6.75a.75.75 0 0 1 0 1.061"
      />
    </svg>
  );
}

interface BottomSearchCTAProps {
  /** Brief text shown above the button */
  briefText: string;
  /** Emphasis portion of the brief text rendered in a muted color */
  briefEmphasis: string;
  /** CTA button label */
  ctaLabel: string;
  /** CTA button destination */
  ctaHref: string;
}

/**
 * BottomSearchCTA — Briefing text and action button at the bottom of the
 * Property Categories section.
 *
 * Replicates the `.services_brief` + `.services_action` area from the
 * reference website.
 */
export function BottomSearchCTA({
  briefText,
  briefEmphasis,
  ctaLabel,
  ctaHref,
}: BottomSearchCTAProps) {
  return (
    <Container size="xl">
      {/* Brief text */}
      <div className="categories-bottom-brief">
        <Heading
          as="h2"
          size="h2"
          className="categories-bottom-brief font-medium"
        >
          {briefText} <span className="em font-medium">{briefEmphasis}</span>
        </Heading>
      </div>

      {/* CTA Action */}
      <div className="categories-bottom-action">
        <NextLink href={ctaHref} className="categories-cta-button">
          <span>{ctaLabel}</span>
          <ArrowRightIcon />
        </NextLink>
      </div>
    </Container>
  );
}
