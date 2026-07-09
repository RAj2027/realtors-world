import { PageContainer } from '@/components/ui/PageContainer';
import {
  Navbar,
  Hero,
  FeaturedProperties,
  Residential,
  Commercial,
  SearchCTA,
  WhyChooseUs,
  TestimonialsIntro,
  TestimonialsGallery,
  ContactCTA,
  Footer,
} from '@/components/sections/homepage';

export default function HomePage() {
  return (
    <PageContainer className="light bg-background text-foreground">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <Residential />
      <Commercial />
      <SearchCTA />
      <WhyChooseUs />
      <TestimonialsIntro />
      <TestimonialsGallery />
      <ContactCTA />
      <Footer />
    </PageContainer>
  );
}
