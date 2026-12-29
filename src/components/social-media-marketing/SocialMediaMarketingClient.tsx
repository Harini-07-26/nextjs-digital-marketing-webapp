'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  CreditCard,
  Sparkles,
  Megaphone,
  TrendingUp
} from 'lucide-react';
import {
  smmBenefits,
  smmServices,
  smmPlatforms,
  smmIndustries,
  smmProcessSteps,
  organicSocialItems,
  paidSocialItems,
  smmContentFormats,
  smmAdLeadItems,
  smmWhyChooseFeatures,
  smmPackages,
  smmWorkCampaigns,
  smmFaqs
} from '@/src/data/social-media-marketing';
import Features from '../features';
import ContactSection from '../contact-section';
import { ScrollReveal } from '../scroll-reveal';
import EditorialBenefitList from './EditorialBenefitList';
import PlatformOrbitStrip from './PlatformOrbitStrip';
import IndustrySpotlightTabs from './IndustrySpotlightTabs';

export default function SocialMediaMarketingClient() {
  const [servicesView, setServicesView] = useState<'showcase' | 'grid'>('showcase');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(smmServices[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  const activeService = smmServices.find((s) => s.id === selectedServiceId) || smmServices[0];
  const currentServiceIdx = smmServices.findIndex((s) => s.id === selectedServiceId);
  const currentStep = smmProcessSteps[activeStepIndex];

  const toggleFaq = (id: number) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300 overflow-x-clip">
      {/* Star Field & Ambient Background Glow */}
      <div className="stars stars-sm" />
      <div className="stars stars-md" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(900px circle at 15% 10%, hsl(var(--primary) / 0.18), transparent 60%), radial-gradient(800px circle at 85% 40%, hsl(var(--hero-gradient-end) / 0.14), transparent 60%), radial-gradient(750px circle at 50% 82%, hsl(var(--primary) / 0.12), transparent 60%)'
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* ========================================================= */}
      {/* SECTION 1: BANNER / HERO                                  */}
      {/* ========================================================= */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center mb-6"
            >
              <span className="announcement-badge">
                <span className="glow-dot" />
                Creative Content &amp; Performance Campaigns
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.15]"
            >
              Social Media Marketing Agency in <span className="gradient-text">Chennai</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto"
            >
              GrowthVoice is a social media marketing company in Chennai, helping businesses build brand awareness,
              engage audiences, promote services, and generate enquiries through creative content, strategic planning,
              and targeted social media campaigns.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="#contact"
                className="btn-primary-gradient w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 group shadow-lg"
              >
                <span>Get Your Free Social Media Strategy</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#smm-services"
                className="btn-outline-dark w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2"
              >
                <span>Explore Services</span>
                <ChevronRight className="h-4 w-4 text-primary" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: SOCIAL MEDIA MARKETING THAT DRIVES GROWTH      */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center mb-12">
              <span className="announcement-badge mb-3 inline-flex">
                <span className="glow-dot" />
                Social Media Marketing That Drives Business Growth
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                Turn Your Social Media Presence Into a <span className="gradient-text">Business Growth Channel</span>
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                <p>
                  Having social media accounts is only the beginning of building a digital presence. Businesses need
                  consistent communication, relevant content and a clear marketing direction to connect with potential
                  customers. Without a planned approach, even regular posting may not contribute meaningfully to
                  business growth.
                </p>
                <p>
                  Our social media marketing services focus on creating a connection between your brand and its
                  audience. We understand your business offerings, identify relevant customer segments and develop
                  content strategies that support your marketing objectives.
                </p>
                <p>
                  From introducing your brand to new audiences to encouraging existing followers to take action, every
                  activity is planned with a specific purpose.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <p className="text-center text-sm sm:text-base font-semibold text-foreground mb-8">
            With the right social media strategy, your business can:
          </p>

          <EditorialBenefitList benefits={smmBenefits} />

          <p className="mt-10 text-center text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto">
            Our approach combines creative execution with performance analysis to help your business build a more
            valuable social media presence.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: 12 SOCIAL MEDIA MARKETING SERVICES             */}
      {/* ========================================================= */}
      <section id="smm-services" className="relative py-16 sm:py-20 border-t border-border/40 scroll-mt-20">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Our Social Media Marketing Services in Chennai
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Complete Social Media Solutions to <span className="gradient-text">Support Your Marketing Goals</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              We offer complete social media marketing services, including strategy development, content creation,
              account management, advertising, and performance optimization to help businesses improve brand visibility,
              engagement, and lead generation.
            </p>

            {/* View Toggle */}
            <div className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/60 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setServicesView('showcase')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  servicesView === 'showcase'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>Interactive View</span>
              </button>
              <button
                type="button"
                onClick={() => setServicesView('grid')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  servicesView === 'grid'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>All 12 Services</span>
              </button>
            </div>
          </div>

          {servicesView === 'showcase' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Rail */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[540px] lg:overflow-y-auto pr-0 lg:pr-1">
                {smmServices.map((service) => {
                  const Icon = service.icon;
                  const isSelected = service.id === selectedServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`group relative flex items-center justify-between w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-primary/60 bg-card/90 shadow-[0_0_25px_hsl(var(--primary)/0.15)]'
                          : 'border-border/50 bg-card/30 hover:border-border hover:bg-card/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                            isSelected
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-primary/10 border border-primary/20 text-primary'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-primary/80">
                            {service.number} · {service.tag}
                          </span>
                          <p className="truncate text-xs sm:text-sm font-bold text-foreground">{service.title}</p>
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 shrink-0 ml-2 transition-transform ${
                          isSelected ? 'text-primary translate-x-0.5' : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Detail Panel */}
              <div className="lg:col-span-7">
                <div className="relative rounded-3xl border border-primary/30 bg-gradient-to-br from-card/90 via-card/70 to-card/95 p-6 sm:p-8 md:p-10 backdrop-blur-xl shadow-2xl overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-10"
                    >
                      <span className="inline-block rounded-full bg-primary/15 border border-primary/30 px-3.5 py-1 text-xs font-semibold text-primary mb-5">
                        Service {activeService.number} of 12 · {activeService.tag}
                      </span>

                      <div className="flex items-center gap-4 mb-5">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 border border-primary/30 text-primary">
                          {(() => {
                            const ServiceIcon = activeService.icon;
                            return <ServiceIcon className="h-7 w-7" />;
                          })()}
                        </div>
                        <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-foreground">
                          {activeService.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                        {activeService.description}
                      </p>

                      <div className="mt-8 pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedServiceId(
                                smmServices[(currentServiceIdx - 1 + smmServices.length) % smmServices.length].id
                              )
                            }
                            aria-label="Previous service"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-secondary/40 text-foreground hover:border-primary/50 hover:text-primary cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedServiceId(smmServices[(currentServiceIdx + 1) % smmServices.length].id)
                            }
                            aria-label="Next service"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/80 bg-secondary/40 text-foreground hover:border-primary/50 hover:text-primary cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                        <Link
                          href="#contact"
                          className="btn-primary-gradient px-6 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                        >
                          <span>Get Started</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {smmServices.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.id}
                    className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/45 hover:bg-card/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-primary/80 bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                          {service.number}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: PLATFORMS WE MANAGE                            */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Social Media Platforms We Manage
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Reach Your Audience Across the <span className="gradient-text">Right Social Media Platforms</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              We help businesses identify suitable platforms based on their audience, industry and marketing objectives.
              We develop platform-specific content and campaign strategies instead of using the same approach
              everywhere.
            </p>
          </div>

          <PlatformOrbitStrip platforms={smmPlatforms} />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: INDUSTRIES                                     */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Social Media Marketing for Different Industries
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Industry-Focused Strategies That Match Your <span className="gradient-text">Business Requirements</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              We create industry-specific social media strategies aligned with your business goals, helping brands
              promote products, reach relevant audiences, increase engagement, and generate quality business enquiries.
            </p>
          </div>

          <IndustrySpotlightTabs industries={smmIndustries} />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: 6-STEP INTERACTIVE PROCESS                     */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Our Social Media Marketing Process
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              A Structured Approach to Managing Your <span className="gradient-text">Social Media Campaigns</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Consistent execution and regular evaluation are important for maintaining an effective social media
              presence. At GrowthVoice, we follow a structured process that connects business objectives with content
              creation, campaign management and performance improvement.
            </p>
          </div>

          {/* Interactive Step Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {smmProcessSteps.map((step, index) => {
              const Icon = step.icon;
              const isCurrent = index === activeStepIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(index)}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition-all cursor-pointer ${
                    isCurrent
                      ? 'border-primary/60 bg-card/90 shadow-[0_0_24px_hsl(var(--primary)/0.2)]'
                      : 'border-border/60 bg-card/35 hover:border-border hover:bg-card/65'
                  }`}
                >
                  <div
                    className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${
                      isCurrent
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground border border-border'
                    }`}
                  >
                    {isCurrent ? <Icon className="h-5 w-5" /> : step.number}
                  </div>
                  <span
                    className={`text-xs font-semibold line-clamp-2 ${
                      isCurrent ? 'text-primary' : 'text-foreground/80'
                    }`}
                  >
                    Step {index + 1}: {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail */}
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-card/90 via-card/75 to-card/95 p-6 sm:p-9 backdrop-blur-xl shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.number}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col md:flex-row md:items-center gap-6"
              >
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-primary">
                    {currentStep.number}
                  </span>
                  <div className="hidden md:block h-12 w-px bg-border/60" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary/80 mb-1">
                    Step {activeStepIndex + 1} of 6
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {currentStep.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIndex((prev) => (prev - 1 + smmProcessSteps.length) % smmProcessSteps.length)
                    }
                    aria-label="Previous step"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-secondary/40 text-foreground hover:border-primary/50 hover:text-primary cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((prev) => (prev + 1) % smmProcessSteps.length)}
                    aria-label="Next step"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-secondary/40 text-foreground hover:border-primary/50 hover:text-primary cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: ORGANIC VS PAID SOCIAL MEDIA                   */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Organic Social Media vs Paid Social Media
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Combine Organic and Paid Social Media Marketing for <span className="gradient-text">Better Results</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Organic social media builds brand awareness and customer relationships, while paid advertising expands
              audience reach and generates enquiries. At GrowthVoice, we combine both approaches to support business
              growth and marketing goals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ScrollReveal>
              <div className="h-full rounded-3xl border border-border bg-card/55 p-6 sm:p-8 backdrop-blur-xl hover:border-primary/45 transition-colors">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                    Organic Social Media Marketing
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                  Organic marketing focuses on building your brand presence through regular content publishing and
                  audience interactions without paying for individual content distribution.
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                  Our organic social media activities include:
                </p>
                <ul className="space-y-2.5">
                  {organicSocialItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="h-full rounded-3xl border border-primary/35 bg-gradient-to-br from-card/85 via-card/65 to-primary/5 p-6 sm:p-8 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/40 text-primary-foreground">
                    <Megaphone className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                    Paid Social Media Marketing
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                  Paid marketing uses advertising campaigns to reach specific audience segments and encourage desired
                  actions. It can support businesses that want to promote products, increase website traffic or generate
                  enquiries.
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                  Our paid social media activities include:
                </p>
                <ul className="space-y-2.5">
                  {paidSocialItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <p className="mt-8 text-center text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto">
            By combining organic content with paid advertising, businesses can maintain consistent communication while
            expanding their reach through targeted campaigns.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 8: SOCIAL MEDIA CONTENT CREATION                  */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Social Media Content Creation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Creative Content That Makes Your Brand <span className="gradient-text">Stand Out</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              GrowthVoice creates engaging social media content that strengthens your brand identity, communicates your
              services, attracts target audiences, and encourages customer interaction through creative posts, graphics,
              carousels, reels, videos, and promotional designs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {smmContentFormats.map((format, idx) => {
              const Icon = format.icon;
              return (
                <ScrollReveal key={format.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-border bg-card/45 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/45 hover:bg-card/80">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">{format.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{format.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 9: ADVERTISING & LEAD GENERATION                  */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Social Media Advertising &amp; Lead Generation
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Turn Social Media Advertising Into a <span className="gradient-text">Lead Generation Channel</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              We help businesses reach more potential customers through well-planned social media ads. From audience
              selection to campaign optimisation, we focus on increasing brand visibility, driving engagement, and
              generating valuable leads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {smmAdLeadItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/45 hover:bg-card/80">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <p className="mt-10 text-center text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto">
            Our objective is to help businesses make informed advertising decisions while improving campaign relevance
            and performance over time.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 10: WHY CHOOSE GROWTHVOICE (REUSED <Features />)  */}
      {/* ========================================================= */}
      <div className="border-t border-border/40">
        <Features
          variant="dark"
          title="Why Choose GrowthVoice?"
          gradiantTitle="Your Social Media Marketing Partner"
          description="Choosing a social media marketing agency involves more than finding a team that can create and publish content. You need a partner that understands your business, communicates your value and connects marketing activities with your growth objectives."
          datatestId="smm-why-choose-growthvoice"
          features={smmWhyChooseFeatures}
        />
      </div>

      {/* ========================================================= */}
      {/* SECTION 11: PACKAGES                                      */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Social Media Marketing Packages
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Social Media Marketing Packages for <span className="gradient-text">Different Business Needs</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              Every business has unique social media goals. We create tailored marketing solutions that match your
              budget, business needs, and target audience, helping your brand build visibility, engagement, and
              meaningful connections.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {smmPackages.map((pkg, idx) => (
              <ScrollReveal key={pkg.name} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 ${
                    pkg.highlighted
                      ? 'border-primary/60 bg-gradient-to-br from-card/95 via-card/85 to-primary/10 shadow-[0_0_40px_hsl(var(--primary)/0.2)]'
                      : 'border-border bg-card/55 hover:border-primary/40'
                  }`}
                >
                  {pkg.badge && (
                    <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground shadow-md">
                      <Sparkles className="h-3 w-3" />
                      {pkg.badge}
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">{pkg.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{pkg.subtitle}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Includes:</p>
                    <ul className="space-y-2.5">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="#contact"
                    className={`mt-8 w-full py-3 text-center text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 ${
                      pkg.highlighted ? 'btn-primary-gradient' : 'btn-outline-dark'
                    }`}
                  >
                    <span>Get Customized Plan</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 text-center space-y-5">
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              The final package scope and pricing depend on the number of platforms, content requirements, video
              production volume, advertising activities and campaign complexity.
            </p>
            <Link
              href="#contact"
              className="btn-primary-gradient inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold"
            >
              <span>Get Your Customized Social Media Marketing Plan</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 12: OUR SOCIAL MEDIA MARKETING WORK               */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Our Social Media Marketing Work
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Creative Campaigns That Reflect Our <span className="gradient-text">Marketing Approach</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              At GrowthVoice, we create strategic social media campaigns that align with your business goals and
              audience needs. Our portfolio showcases creative content, brand promotions, educational posts, and lead
              generation campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {smmWorkCampaigns.map((camp, idx) => {
              const Icon = camp.icon;
              return (
                <ScrollReveal key={camp.title} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-md transition-all duration-300 hover:border-primary/45 hover:bg-card/80">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">{camp.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{camp.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
            Our work section showcases actual campaign visuals, client-approved project descriptions and verified
            performance results wherever available.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 13: FREQUENTLY ASKED QUESTIONS                    */}
      {/* ========================================================= */}
      <section className="relative py-16 sm:py-20 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <span className="announcement-badge mb-3 inline-flex">
              <span className="glow-dot" />
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Social Media Marketing Agency in Chennai: <span className="gradient-text">FAQs</span>
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            {smmFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border backdrop-blur-md transition-all ${
                    isOpen
                      ? 'border-primary/50 bg-card/85 shadow-[0_0_25px_hsl(var(--primary)/0.12)]'
                      : 'border-border/70 bg-card/45 hover:border-border'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-foreground">
                      {faq.id}. {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 14: FINAL CTA BANNER & REUSED <ContactSection />  */}
      {/* ========================================================= */}
      <section className="relative pt-16 pb-6 border-t border-border/40">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl rounded-3xl border border-primary/30 bg-gradient-to-br from-card/90 via-card/75 to-primary/10 p-8 sm:p-12 text-center backdrop-blur-xl shadow-2xl mb-10">
            <span className="announcement-badge mb-4 inline-flex">
              <span className="glow-dot" />
              Get Started Today
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Grow Your Business With Strategic <span className="gradient-text">Social Media Marketing</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Your social media presence should contribute to more than online visibility. It should help your business
              connect with the right audience, communicate its value and create meaningful customer opportunities.
            </p>
            <p className="mt-3 text-sm sm:text-base text-foreground/90 max-w-2xl mx-auto">
              Partner with GrowthVoice for creative content, strategic social media management and targeted advertising
              solutions designed around your business goals.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#contact"
                className="btn-primary-gradient w-full sm:w-auto px-8 py-3.5 text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2"
              >
                <span>Get Your Free Social Media Strategy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="btn-outline-dark w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2"
              >
                <span>Contact GrowthVoice</span>
              </Link>
            </div>
          </div>
        </div>

        <ContactSection />
      </section>
    </div>
  );
}
