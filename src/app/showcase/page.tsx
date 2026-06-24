'use client';

import { useTheme } from '@/providers/ThemeProvider';
import { Icons } from '@/components/icons';
import { MotionWrapper } from '@/animations';
import {
  Button,
  Heading,
  SubHeading,
  Paragraph,
  Caption,
  DisplayText,
  Link,
  Input,
  Textarea,
  Select,
  Label,
  HelperText,
  FormField,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Badge,
  Divider,
  Skeleton,
  Spinner,
  Alert,
  AlertTitle,
  AlertDescription,
  Container,
  Section,
  Grid,
  Flex,
  Stack,
  Spacer,
  PageContainer,
} from '@/components/ui';

import {
  PropertyCard,
  SearchBar,
  ImageWrapper,
  CarouselWrapper,
  SectionHeading,
  StatCard,
  FeatureCard,
  SocialIcons,
  CTAButtonGroup,
} from '@/components/shared';

export default function ShowcasePage() {
  const { theme, setTheme } = useTheme();

  return (
    <PageContainer>
      <Container className="py-12">
        <div className="flex justify-between items-center mb-12">
          <DisplayText as="h1">Design System Showcase</DisplayText>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Theme:</span>
            <Select
              value={theme}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange={(e) => setTheme(e.target.value as any)}
              className="w-32"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </Select>
          </div>
        </div>

        <Stack gap="xl">
          {/* Colors & Tokens */}
          <SectionWrapper title="Colors">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  name: 'Primary',
                  bg: 'bg-[hsl(var(--color-primary))]',
                  text: 'text-primary-foreground',
                },
                {
                  name: 'Secondary',
                  bg: 'bg-[hsl(var(--color-secondary))]',
                  text: 'text-secondary-foreground',
                },
                {
                  name: 'Accent',
                  bg: 'bg-[hsl(var(--color-accent))]',
                  text: 'text-accent-foreground',
                },
                {
                  name: 'Background',
                  bg: 'bg-background',
                  text: 'text-foreground',
                  border: true,
                },
                {
                  name: 'Surface',
                  bg: 'bg-surface',
                  text: 'text-surface-foreground',
                  border: true,
                },
                {
                  name: 'Muted',
                  bg: 'bg-muted',
                  text: 'text-muted-foreground',
                },
                {
                  name: 'Success',
                  bg: 'bg-[hsl(var(--color-success))]',
                  text: 'text-success-foreground',
                },
                {
                  name: 'Warning',
                  bg: 'bg-[hsl(var(--color-warning))]',
                  text: 'text-warning-foreground',
                },
                {
                  name: 'Error',
                  bg: 'bg-[hsl(var(--color-error))]',
                  text: 'text-error-foreground',
                },
              ].map((c) => (
                <div
                  key={c.name}
                  className={`p-6 rounded-lg ${c.bg} ${c.text} ${c.border ? 'border' : ''} flex flex-col items-center justify-center font-medium shadow-sm`}
                >
                  {c.name}
                </div>
              ))}
            </div>
          </SectionWrapper>

          <Divider />

          {/* Typography */}
          <SectionWrapper title="Typography">
            <Stack gap="lg">
              <div>
                <Caption>Display / Extrabold</Caption>
                <DisplayText>The quick brown fox</DisplayText>
              </div>
              <div>
                <Caption>Heading (h1) / Bold</Caption>
                <Heading size="h1">The quick brown fox</Heading>
              </div>
              <div>
                <Caption>Heading (h2) / Bold</Caption>
                <Heading size="h2">The quick brown fox</Heading>
              </div>
              <div>
                <Caption>Heading (h3) / Bold</Caption>
                <Heading size="h3">The quick brown fox</Heading>
              </div>
              <div>
                <Caption>SubHeading / Medium</Caption>
                <SubHeading>
                  The quick brown fox jumps over the lazy dog
                </SubHeading>
              </div>
              <div>
                <Caption>Paragraph / Normal</Caption>
                <Paragraph>
                  The quick brown fox jumps over the lazy dog. A journey of a
                  thousand miles begins with a single step.
                </Paragraph>
              </div>
              <div>
                <Caption>Link / Medium</Caption>
                <br />
                <Link href="#">This is a link</Link>
              </div>
            </Stack>
          </SectionWrapper>

          <Divider />

          {/* Buttons */}
          <SectionWrapper title="Buttons">
            <Flex wrap="wrap" gap="md" align="center">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button isLoading>Loading</Button>
              <Button leftIcon={<Icons.Search className="w-4 h-4" />}>
                With Icon
              </Button>
              <Button variant="icon">
                <Icons.Close className="w-5 h-5" />
              </Button>
              <Button disabled>Disabled</Button>
            </Flex>
            <Spacer size="md" />
            <Flex gap="md" align="center">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Flex>
          </SectionWrapper>

          <Divider />

          {/* Forms */}
          <SectionWrapper title="Forms">
            <Grid cols={2} gap="lg">
              <Stack gap="md">
                <FormField>
                  <Label>Standard Input</Label>
                  <Input placeholder="Enter your name" />
                </FormField>
                <FormField>
                  <Label>Error Input</Label>
                  <Input placeholder="Invalid value" hasError />
                  <HelperText error>This field is required</HelperText>
                </FormField>
                <FormField>
                  <Label>Select Dropdown</Label>
                  <Select>
                    <option>Option 1</option>
                    <option>Option 2</option>
                  </Select>
                </FormField>
                <SearchBar placeholder="Search location..." />
              </Stack>
              <Stack gap="md">
                <FormField>
                  <Label>Textarea</Label>
                  <Textarea placeholder="Enter your message" rows={5} />
                </FormField>
              </Stack>
            </Grid>
          </SectionWrapper>

          <Divider />

          {/* Display & Feedback */}
          <SectionWrapper title="Display & Feedback">
            <Grid cols={2} gap="lg">
              <Stack gap="md">
                <Card>
                  <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>
                      Card Description goes here.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Paragraph>
                      This is the content of the card. It&apos;s very
                      informative.
                    </Paragraph>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      Action
                    </Button>
                  </CardFooter>
                </Card>
                <Flex gap="md">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="error">Error</Badge>
                </Flex>
              </Stack>
              <Stack gap="md">
                <Alert variant="default">
                  <AlertTitle>Notice</AlertTitle>
                  <AlertDescription>
                    This is a default alert message.
                  </AlertDescription>
                </Alert>
                <Alert variant="error">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>Something went wrong!</AlertDescription>
                </Alert>
                <Alert variant="warning">
                  <AlertTitle>Warning</AlertTitle>
                  <AlertDescription>
                    Please be careful with this.
                  </AlertDescription>
                </Alert>
                <Alert variant="success">
                  <AlertTitle>Success</AlertTitle>
                  <AlertDescription>
                    Operation completed successfully.
                  </AlertDescription>
                </Alert>
                <Flex gap="md" align="center">
                  <Spinner size="sm" />
                  <Spinner size="md" />
                  <Spinner size="lg" />
                  <Skeleton className="h-12 w-32" />
                  <Skeleton className="h-12 w-12 rounded-full" />
                </Flex>
              </Stack>
            </Grid>
          </SectionWrapper>

          <Divider />

          {/* Shared Components */}
          <SectionWrapper title="Shared Components">
            <SectionHeading
              title="Reusable Property Components"
              description="These components are built to be used across all sections."
            />

            <Grid cols={3} gap="lg" className="mb-12">
              <PropertyCard
                title="Luxury Villa in Beverly Hills"
                price="$4,500,000"
                location="Los Angeles, CA"
                status="sale"
              />
              <PropertyCard
                title="Modern Downtown Apartment"
                price="$3,200 / mo"
                location="New York, NY"
                status="rent"
              />
              <PropertyCard
                title="Cozy Suburban House"
                price="$850,000"
                location="Austin, TX"
                status="sold"
              />
            </Grid>

            <Grid cols={3} gap="lg" className="mb-12">
              <StatCard
                value="2.5K+"
                label="Properties Sold"
                icon={<Icons.Logo className="w-8 h-8" />}
              />
              <FeatureCard
                title="Premium Support"
                description="We offer 24/7 client support to ensure your needs are met immediately."
                icon={<Icons.Search className="w-6 h-6" />}
              />
              <Card className="flex flex-col justify-center p-6 items-center bg-secondary/20">
                <Paragraph className="mb-4 font-medium text-center">
                  Social & CTAs
                </Paragraph>
                <SocialIcons className="mb-6" />
                <CTAButtonGroup
                  primaryLabel="Buy Property"
                  secondaryLabel="Rent Property"
                />
              </Card>
            </Grid>

            <CarouselWrapper>
              {[1, 2, 3, 4, 5].map((i) => (
                <ImageWrapper
                  key={i}
                  aspectRatio="video"
                  className="min-w-[300px] flex-shrink-0 flex items-center justify-center bg-muted border"
                >
                  <Paragraph className="text-muted-foreground font-medium">
                    Carousel Item {i}
                  </Paragraph>
                </ImageWrapper>
              ))}
            </CarouselWrapper>
          </SectionWrapper>

          <Divider />

          {/* Animations */}
          <SectionWrapper title="Animations (Framer Motion)">
            <Grid cols={4} gap="md">
              <MotionWrapper
                variant="fade"
                className="p-6 bg-secondary text-center rounded-lg shadow-sm"
              >
                Fade In
              </MotionWrapper>
              <MotionWrapper
                variant="slideUp"
                className="p-6 bg-secondary text-center rounded-lg shadow-sm"
              >
                Slide Up
              </MotionWrapper>
              <MotionWrapper
                variant="scaleUp"
                className="p-6 bg-secondary text-center rounded-lg shadow-sm"
              >
                Scale Up
              </MotionWrapper>
              <MotionWrapper
                variant="page"
                className="p-6 bg-secondary text-center rounded-lg shadow-sm"
              >
                Page Transition
              </MotionWrapper>
            </Grid>
          </SectionWrapper>
        </Stack>
      </Container>
    </PageContainer>
  );
}

// Helper wrapper for the showcase layout
function SectionWrapper({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <SubHeading className="mb-6 border-b pb-2 text-foreground">
        {title}
      </SubHeading>
      {children}
    </section>
  );
}
