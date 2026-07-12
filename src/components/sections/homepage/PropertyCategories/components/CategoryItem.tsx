import Image from 'next/image';
import NextLink from 'next/link';
import { Container } from '@/components/ui/Container';
import { Paragraph } from '@/components/ui/Paragraph';

interface CategoryItemProps {
  /** Category title displayed as giant CTA text */
  title: string;
  /** Description paragraph shown inside the row */
  description: string;
  /** Path to the background image in /public */
  imageSrc: string;
  /** Alt text for the background image */
  imageAlt: string;
  /** Navigation href for clicking the category row */
  href: string;
}

/**
 * Arrow icon matching the reference site's custom arrow SVG.
 */
function ArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M3.315 10.996h16.623l-.884.707-8.084-8.135h2.526l8.261 8.337-8.286 8.337h-2.526l8.11-8.135.883.708H3.315z"
      />
    </svg>
  );
}

/**
 * CategoryItem — A full-width interactive row that displays a property category.
 *
 * Replicates the `.services_item` structure from the reference site:
 * - Full-bleed background image with clip-path / scale hover transitions
 * - Numbered circle counter (CSS counter)
 * - Description text
 * - Giant category name as CTA with underline animation + arrow slide-in
 */
export function CategoryItem({
  title,
  description,
  imageSrc,
  imageAlt,
  href,
}: CategoryItemProps) {
  return (
    <NextLink
      href={href}
      className="category-item-row"
      aria-label={`Browse ${title} properties`}
    >
      {/* Background image layer — absolute positioned, sits behind content */}
      <div className="category-item-bg">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          loading="lazy"
          style={{ objectFit: 'cover' }}
        />
      </div>

      {/* Content grid — uses Container for horizontal padding */}
      <Container size="xl" className="category-item-inner">
        {/* Numbered circle */}
        <div className="category-item-num" />

        {/* Description text */}
        <Paragraph className="category-item-desc font-medium">
          {description}
        </Paragraph>

        {/* Giant category CTA text + arrow */}
        <div className="category-item-cta font-medium">
          <span>{title}</span>
          <ArrowIcon />
        </div>
      </Container>
    </NextLink>
  );
}
