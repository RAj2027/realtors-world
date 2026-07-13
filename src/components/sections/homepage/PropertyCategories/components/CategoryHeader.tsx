import { Container } from '@/components/ui/Container';
import { Caption } from '@/components/ui/Caption';
import { Heading } from '@/components/ui/Heading';
import { TextAnimate } from '@/registry/magicui/text-animate';

interface CategoryHeaderProps {
  caption: string;
  title: string;
  titleEmphasis: string;
}

/**
 * CategoryHeader — Two-column grid header for the Property Categories section.
 *
 * Desktop: Left column shows the caption label, right column shows the large
 * editorial title with an emphasis span. Mobile: caption column is hidden;
 * only the title is shown.
 */
export function CategoryHeader({
  caption,
  title,
  titleEmphasis,
}: CategoryHeaderProps) {
  return (
    <Container size="xl">
      <div className="categories-header-grid">
        {/* Caption column — visible on desktop only */}
        <div className="categories-header-caption-col">
          <Caption className="categories-header-caption font-semibold">
            {caption}
          </Caption>
        </div>

        {/* Title column */}
        <div>
          <div className="categories-header-title">
            <Heading
              as="h2"
              size="h1"
              className="categories-header-title font-medium flex flex-col"
            >
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                className="inline-block"
              >
                {title}
              </TextAnimate>
              <TextAnimate
                animation="blurInUp"
                by="character"
                once
                as="span"
                delay={0.4}
                className="inline-block em font-medium"
              >
                {titleEmphasis}
              </TextAnimate>
            </Heading>
          </div>
        </div>
      </div>
    </Container>
  );
}
