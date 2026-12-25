'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Smartphone,
  ShoppingCart,
  Sparkles,
  Target
} from 'lucide-react';

import TypingHeadingOnScroll from '../typing-text-motion';
import Features from '../features';
import { whybusinessChoose } from '../home-page/data';
import { ScrollReveal } from '../scroll-reveal';
import BrandOrbit from '../brand-orbit.tsx';
import Link from 'next/link';

export default function Hero() {
  const stats = [
    { value: '50+', label: 'PROJECTS DELIVERED' },
    { value: '40+', label: 'HAPPY CLIENTS' },
    { value: '2M+', label: 'IMPRESSIONS GENERATED' },
    { value: '100%', label: 'AVERAGE TRAFFIC GROWTH' }
  ];

  // const goals = [
  //   {
  //     id: 'seo',
  //     title: 'SEO (Search Engine Optimization)',
  //     icon: Target,
  //     metric: '+320% Organic Traffic Growth',
  //     desc: 'Improve your search visibility with data-driven SEO strategies that increase rankings, attract qualified traffic, and generate sustainable business growth through technical optimization, content improvements, and ongoing performance monitoring.',
  //     highlights: [
  //       'Technical SEO',
  //       'On-Page & Off-Page SEO',
  //       'Local & Ecommerce SEO',
  //       'Keyword Research & Content Optimization',
  //       'Link Building, Schema & SEO Audits'
  //     ],
  //     cta: 'Boost Rankings'
  //   },
  //   {
  //     id: 'ppc',
  //     title: 'Pay-Per-Click (PPC) Advertising',
  //     icon: ShoppingCart,
  //     metric: 'Up to 8× ROAS',
  //     desc: 'Drive instant traffic and high-quality leads with optimized PPC campaigns across major advertising platforms. We continuously refine targeting, bidding, and creatives to maximize conversions while reducing advertising costs.',
  //     highlights: [
  //       'Google & Bing Ads',
  //       'Search, Display & Shopping Ads',
  //       'YouTube & Performance Max Campaigns',
  //       'Remarketing & Audience Targeting',
  //       'Landing Page & Conversion Optimization'
  //     ],
  //     cta: 'Maximize ROAS'
  //   },
  //   {
  //     id: 'smm',
  //     title: 'Social Media Marketing',
  //     icon: Sparkles,
  //     metric: '50M+ Brand Impressions',
  //     desc: 'Strengthen your brand with engaging social media campaigns that increase reach, build customer relationships, and drive measurable business results through strategic content and paid advertising.',
  //     highlights: [
  //       'Content Creation & Scheduling',
  //       'Community Management',
  //       'Paid Social Advertising',
  //       'Performance Analytics & Reporting',
  //       'Multi-Platform Growth Strategy'
  //     ],
  //     cta: 'Grow Your Audience'
  //   },
  //   {
  //     id: 'content-marketing',
  //     title: 'Content Marketing',
  //     icon: Smartphone,
  //     metric: '+250% Organic Leads',
  //     desc: 'Build trust and attract customers with valuable content that improves search visibility, educates audiences, and positions your business as an industry authority across digital channels.',
  //     highlights: [
  //       'Blog & Website Content',
  //       'Landing Pages & Copywriting',
  //       'Case Studies & Whitepapers',
  //       'Email Campaigns & Newsletters',
  //       'Product Descriptions & Industry Guides'
  //     ],
  //     cta: 'Build Authority'
  //   },
  //   {
  //     id: 'geo-aeo',
  //     title: 'AI Search Optimization (GEO & AEO)',
  //     icon: Globe,
  //     metric: 'Top AI Search Visibility',
  //     desc: 'Increase your brand visibility across AI-powered search platforms by creating structured, authoritative content optimized for answer engines, voice search, semantic search, and AI-driven discovery.',
  //     highlights: [
  //       'AI Search Optimization',
  //       'Answer & Voice Search',
  //       'Featured Snippet Optimization',
  //       'Entity & Semantic SEO',
  //       'Citation & Knowledge Panel Optimization'
  //     ],
  //     cta: 'Dominate AI Search'
  //   },
  //   {
  //     id: 'web-design',
  //     title: 'Web Design & Conversion Optimization',
  //     icon: Globe,
  //     metric: '+180% Conversion Rate',
  //     desc: 'Create fast, responsive websites designed to deliver exceptional user experiences, improve engagement, and convert visitors into qualified leads through modern design and optimization.',
  //     highlights: [
  //       'UI/UX Design',
  //       'Corporate & Ecommerce Websites',
  //       'Landing Page Development',
  //       'Website Speed & Mobile Optimization',
  //       'CRO & A/B Testing'
  //     ],
  //     cta: 'Increase Conversions'
  //   }
  //   { value: '500+', label: 'PROJECTS DELIVERED' },
  //   { value: '150+', label: 'HAPPY CLIENTS' },
  //   { value: '50M+', label: 'IMPRESSIONS GENERATED' },
  //   { value: '300%+', label: 'AVERAGE TRAFFIC GROWTH' },
  // ];

  const goals = [
    {
      id: 'seo',
      title: 'SEO (Search Engine Optimization)',
      icon: Target,
      metric: '+320% Organic Traffic Growth',
      desc: 'Improve your search visibility with data-driven SEO strategies that increase rankings, attract qualified traffic, and generate sustainable business growth through technical optimization, content improvements, and ongoing performance monitoring.',
      highlights: [
        'Technical SEO',
        'On-Page & Off-Page SEO',
        'Local & Ecommerce SEO',
        'Keyword Research & Content Optimization',
        'Link Building, Schema & SEO Audits'
      ],
      cta: 'Boost Rankings'
    },
    {
      id: 'ppc',
      title: 'Pay-Per-Click (PPC) Advertising',
      icon: ShoppingCart,
      metric: 'Up to 8× ROAS',
      desc: 'Drive instant traffic and high-quality leads with optimized PPC campaigns across major advertising platforms. We continuously refine targeting, bidding, and creatives to maximize conversions while reducing advertising costs.',
      highlights: [
        'Google & Bing Ads',
        'Search, Display & Shopping Ads',
        'YouTube & Performance Max Campaigns',
        'Remarketing & Audience Targeting',
        'Landing Page & Conversion Optimization'
      ],
      cta: 'Maximize ROAS'
    },
    {
      id: 'smm',
      title: 'Social Media Marketing',
      icon: Sparkles,
      metric: '50M+ Brand Impressions',
      desc: 'Strengthen your brand with engaging social media campaigns that increase reach, build customer relationships, and drive measurable business results through strategic content and paid advertising.',
      highlights: [
        'Content Creation & Scheduling',
        'Community Management',
        'Paid Social Advertising',
        'Performance Analytics & Reporting',
        'Multi-Platform Growth Strategy'
      ],
      cta: 'Grow Your Audience'
    },
    {
      id: 'content-marketing',
      title: 'Content Marketing',
      icon: Smartphone,
      metric: '+250% Organic Leads',
      desc: 'Build trust and attract customers with valuable content that improves search visibility, educates audiences, and positions your business as an industry authority across digital channels.',
      highlights: [
        'Blog & Website Content',
        'Landing Pages & Copywriting',
        'Case Studies & Whitepapers',
        'Email Campaigns & Newsletters',
        'Product Descriptions & Industry Guides'
      ],
      cta: 'Build Authority'
    },
    {
      id: 'geo-aeo',
      title: 'AI Search Optimization (GEO & AEO)',
      icon: Globe,
      metric: 'Top AI Search Visibility',
      desc: 'Increase your brand visibility across AI-powered search platforms by creating structured, authoritative content optimized for answer engines, voice search, semantic search, and AI-driven discovery.',
      highlights: [
        'AI Search Optimization',
        'Answer & Voice Search',
        'Featured Snippet Optimization',
        'Entity & Semantic SEO',
        'Citation & Knowledge Panel Optimization'
      ],
      cta: 'Dominate AI Search'
    },
    {
      id: 'web-design',
      title: 'Web Design & Conversion Optimization',
      icon: Globe,
      metric: '+180% Conversion Rate',
      desc: 'Create fast, responsive websites designed to deliver exceptional user experiences, improve engagement, and convert visitors into qualified leads through modern design and optimization.',
      highlights: [
        'UI/UX Design',
        'Corporate & Ecommerce Websites',
        'Landing Page Development',
        'Website Speed & Mobile Optimization',
        'CRO & A/B Testing'
      ],
      cta: 'Increase Conversions'
    }
  ];

  return (
    <>
      <section className="relative min-h-screen align-center justify-center flex flex-col overflow-hidden pt-28 pb-6">
        {/* 🌌 Star Field */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="stars stars-sm" />
          <div className="stars stars-md" />
          <div className="stars stars-lg" />
        </div>
        {/* Subtle background glow */}
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full opacity-15 blur-[120px]"
          style={{
            background: 'radial-gradient(circle, hsl(142 80% 40%), transparent 70%)'
          }}
        />

        <div className="relative container justify-center text-center overflow-hidden max-w-7xl">
          {/* Left Content */}
          <ScrollReveal variant="fade-scale" duration={0.9}>
            <div className="flex flex-col justify-center text-center items-center">
              {/* Announcement */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="announcement-badge">
                  <span className="glow-dot" />
                  GrowthVoice
                </span>
              </motion.div>

              <TypingHeadingOnScroll
                textBefore="Digital Marketing Company in Chennai"
                textGradient="That Drives Real Business Growth"
              />
              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-6 max-w-4xl text-sm sm:text-base md:text-lg leading-relaxed text-muted-foreground px-2"
              >
                At GrowthVoice, we help businesses increase online visibility, drive qualified traffic, generate leads,
                and grow revenue with data-driven digital marketing strategies. From startups to enterprises, we create
                customized campaigns backed by market research, competitor analysis, and performance insights to
                maximize ROI.
              </motion.p>
              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center w-full px-4"
              >
                <Link
                  href="/#contact"
                  className="btn-primary-gradient inline-flex items-center justify-center gap-2 w-full sm:w-auto text-sm sm:text-base text-center"
                >
                  Get Free Marketing Consultation <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href="/#contact"
                  className="btn-outline-dark w-full sm:w-auto text-center justify-center text-sm sm:text-base"
                >
                  Grow Your Business Today
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65 }}
                className="mt-12 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 max-w-4xl mx-auto w-full px-2"
              >
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-card/40 border border-border/60 sm:border-border/30 backdrop-blur-sm"
                  >
                    <p className="stat-value text-2xl sm:text-3xl md:text-4xl">{stat.value}</p>
                    <p className="stat-label text-[10px] sm:text-xs text-center">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </ScrollReveal>
        </div>

        {/* our services */}
        <div id="our-services" className="pt-12 scroll-mt-20">
          <div className="justify-center items-center text-center px-4">
            <h2 className="mt-6 font-display font-bold leading-tight text-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-10 mb-4">
              Our Digital Marketing <span className="gradient-text">Services</span>
            </h2>
            <p className="mt-4 text-center text-muted-foreground max-w-4xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
              We combine strategy, creativity, and data to build digital experiences that strengthen your brand and
              deliver meaningful business results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 container">
            {goals.map((goal, idx) => {
              const Icon = goal.icon;
              return (
                <ScrollReveal key={goal.id} delay={idx * 0.1}>
                  <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card/40 p-5 sm:p-8 hover:bg-card/70 hover:border-primary/40 transition-all duration-300 backdrop-blur-md flex flex-col justify-between h-full min-h-[340px] sm:min-h-[380px]">
                    <div
                      className="absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"
                      style={{ backgroundColor: 'hsl(var(--primary))' }}
                    />
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full bg-primary/15 border border-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                          {goal.metric}
                        </span>
                      </div>

                      {/* Card Content */}
                      <h3 className="mt-6 font-display text-lg sm:text-xl font-bold text-foreground">{goal.title}</h3>
                      <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{goal.desc}</p>

                      {/* Highlights */}
                      <div className="mt-6 space-y-2.5">
                        {goal.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                            <span className="text-xs text-foreground/80">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer Button */}
                    <div className="mt-8">
                      <button className="w-full btn-outline-dark py-2.5 text-xs font-semibold inline-flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                        {goal.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <div className="container mx-auto">
          <ScrollReveal variant="fade-scale" delay={0.2}>
            <BrandOrbit />
          </ScrollReveal>
        </div>

        <div id="why-growthvoice" className="scroll-mt-8">
          <Features
            variant="dark"
            title="Why Choose GrowthVoice as"
            gradiantTitle="Your Digital Marketing Agency?"
            description="Thousands of marketing agencies promise results. We focus on delivering measurable business outcomes."
            datatestId="why-businesses-choose-growthvoice"
            features={whybusinessChoose}
          />
        </div>
      </section>
    </>
  );
}
