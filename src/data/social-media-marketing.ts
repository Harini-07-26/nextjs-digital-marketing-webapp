import type { ElementType } from 'react';
import {
  Compass,
  Palette,
  CalendarClock,
  Video,
  Megaphone,
  Users,
  MessageCircle,
  Target,
  Search,
  ShieldCheck,
  BarChart3,
  Sparkles,
  Building2,
  Stethoscope,
  GraduationCap,
  ShoppingBag,
  Utensils,
  Cpu,
  Factory,
  Shirt,
  Landmark,
  Rocket,
  Film,
  Image as ImageIcon,
  Layers,
  PlayCircle,
  BookOpen,
  Lightbulb,
  Star,
  CalendarHeart,
  TrendingUp,
  Eye,
  HeartHandshake,
  Briefcase,
  Sliders,
  Repeat,
  LineChart,
  MousePointerClick,
  Award,
  CheckCircle2
} from 'lucide-react';
import {
  SiInstagram,
  SiFacebook,
  SiYoutube,
  SiX,
  SiPinterest,
  SiReddit,
  SiThreads
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';

export interface SmmBenefit {
  title: string;
  description: string;
  icon: ElementType;
}

export interface SmmService {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ElementType;
  tag: string;
}

export interface SmmPlatform {
  name: string;
  description: string;
  icon: ElementType;
  accentColor: string;
}

export interface SmmIndustry {
  title: string;
  description: string;
  icon: ElementType;
}

export interface SmmProcessStep {
  number: string;
  title: string;
  description: string;
  icon: ElementType;
}

export interface SmmFormatItem {
  title: string;
  description: string;
  icon: ElementType;
}

export interface SmmPackage {
  name: string;
  subtitle: string;
  badge?: string;
  highlighted?: boolean;
  includes: string[];
}

export interface SmmFaqItem {
  id: number;
  question: string;
  answer: string;
}

// Section 2: Benefits
export const smmBenefits: SmmBenefit[] = [
  {
    title: 'Build Brand Awareness',
    description:
      'Increase the visibility of your business among relevant audiences through consistent content and targeted campaigns.',
    icon: Eye
  },
  {
    title: 'Improve Audience Engagement',
    description:
      'Encourage customers to interact with your brand through informative posts, videos, discussions and creative campaigns.',
    icon: MessageCircle
  },
  {
    title: 'Generate Business Enquiries',
    description:
      'Use relevant content and advertising strategies to attract people interested in your products or services.',
    icon: Target
  },
  {
    title: 'Strengthen Customer Relationships',
    description:
      'Maintain regular communication with your audience and establish trust through meaningful interactions.',
    icon: HeartHandshake
  },
  {
    title: 'Promote Products and Services',
    description:
      'Present your offerings through product highlights, demonstrations, promotional campaigns and customer-focused content.',
    icon: Megaphone
  },
  {
    title: 'Support Business Growth',
    description:
      'Connect social media activities with website visits, enquiries, purchases and other measurable business objectives.',
    icon: TrendingUp
  }
];

// Section 3: 12 Social Media Marketing Services
export const smmServices: SmmService[] = [
  {
    id: 'strategy-planning',
    number: '01',
    title: 'Social Media Strategy & Planning',
    description:
      'We develop customized social media strategies based on your business goals, target audience and industry. Our planning includes competitor research, platform selection, content calendars and campaign objectives to maintain a consistent brand presence.',
    icon: Compass,
    tag: 'Strategy'
  },
  {
    id: 'content-creation',
    number: '02',
    title: 'Social Media Content Creation',
    description:
      'We create engaging social media content that reflects your brand identity and attracts relevant audiences. Our services include branded graphics, promotional creatives, carousel posts, infographics, captions and educational content tailored to different platforms.',
    icon: Palette,
    tag: 'Creative'
  },
  {
    id: 'management',
    number: '03',
    title: 'Social Media Management',
    description:
      'We manage your business social media accounts through consistent content scheduling, publishing, profile updates and audience monitoring. Our team maintains your online presence while ensuring your social media activities follow a planned marketing strategy.',
    icon: CalendarClock,
    tag: 'Operations'
  },
  {
    id: 'reels-video',
    number: '04',
    title: 'Reels & Short-Form Video Marketing',
    description:
      'We create engaging Reels, YouTube Shorts and promotional videos to showcase your products, services and brand stories. Our services include video planning, scripting, editing and creative development for short-form video campaigns.',
    icon: Video,
    tag: 'Video'
  },
  {
    id: 'advertising',
    number: '05',
    title: 'Social Media Advertising',
    description:
      'We plan and manage targeted advertising campaigns across platforms like Facebook, Instagram and LinkedIn. Our services include audience targeting, ad creation, budget management, campaign testing and optimization to improve advertising performance.',
    icon: Megaphone,
    tag: 'Paid Ads'
  },
  {
    id: 'influencer-creator',
    number: '06',
    title: 'Influencer & Creator Marketing',
    description:
      'We connect brands with relevant influencers and content creators to expand audience reach and promote products or services. Our services include creator research, collaboration planning, influencer outreach and campaign performance monitoring.',
    icon: Users,
    tag: 'Creators'
  },
  {
    id: 'community-management',
    number: '07',
    title: 'Social Media Community Management',
    description:
      'We manage audience interactions by monitoring comments, responding to messages and encouraging relevant discussions. Our community management services help businesses maintain active social media profiles and build stronger relationships with their customers.',
    icon: MessageCircle,
    tag: 'Community'
  },
  {
    id: 'lead-generation',
    number: '08',
    title: 'Social Media Lead Generation',
    description:
      'We develop social media campaigns designed to attract potential customers and generate business enquiries. Our approach includes audience targeting, lead form advertisements, conversion-focused creatives and campaign optimization to improve lead generation performance.',
    icon: Target,
    tag: 'Growth'
  },
  {
    id: 'social-seo',
    number: '09',
    title: 'Social Media SEO & Optimization',
    description:
      'We optimize social media profiles and content using relevant keywords, descriptions, captions and business information. These activities improve brand discoverability across social platforms and help audiences find your products and services more easily.',
    icon: Search,
    tag: 'Discoverability'
  },
  {
    id: 'reputation-management',
    number: '10',
    title: 'Social Media Reputation Management',
    description:
      'We monitor brand mentions, customer feedback, reviews and online conversations to understand audience sentiment. Our reputation management services help businesses maintain consistent communication, address customer concerns and strengthen their online brand image.',
    icon: ShieldCheck,
    tag: 'Trust'
  },
  {
    id: 'analytics-reporting',
    number: '11',
    title: 'Social Media Analytics & Reporting',
    description:
      'We track social media performance through metrics such as reach, impressions, engagement, audience growth, website traffic and conversions. Our reports provide actionable insights to evaluate campaign effectiveness and identify opportunities for improvement.',
    icon: BarChart3,
    tag: 'Insights'
  },
  {
    id: 'ai-powered',
    number: '12',
    title: 'AI-Powered Social Media Marketing',
    description:
      'We use AI-assisted tools for content research, caption ideation, creative development and performance analysis. These workflows support efficient campaign planning while maintaining human oversight, brand consistency and relevant communication across social media platforms.',
    icon: Sparkles,
    tag: 'AI-Assisted'
  }
];

// Section 4: Platforms We Manage
export const smmPlatforms: SmmPlatform[] = [
  {
    name: 'Instagram Marketing',
    description:
      'Build a recognizable brand presence through Reels, Stories, carousel posts, promotional creatives and audience engagement campaigns. Instagram marketing can support product discovery, brand communication and customer interactions.',
    icon: SiInstagram,
    accentColor: '#E1306C'
  },
  {
    name: 'Facebook Marketing',
    description:
      'Connect with relevant customer groups through business page management, creative content, community engagement and targeted advertising. Facebook can support local business promotions, customer communication and lead generation.',
    icon: SiFacebook,
    accentColor: '#1877F2'
  },
  {
    name: 'LinkedIn Marketing',
    description:
      'Establish professional credibility through company updates, industry insights, educational content and B2B marketing campaigns. LinkedIn strategies can help businesses connect with decision-makers, professionals and potential business partners.',
    icon: FaLinkedin,
    accentColor: '#0A66C2'
  },
  {
    name: 'YouTube Marketing',
    description:
      'Develop video content that communicates your expertise, products and services. Our YouTube marketing activities can include video content planning, channel optimization, Shorts and audience engagement strategies.',
    icon: SiYoutube,
    accentColor: '#FF0000'
  },
  {
    name: 'X (Twitter) Marketing',
    description:
      'Maintain brand conversations through timely updates, industry discussions, informative posts and relevant audience interactions. X can help businesses participate in conversations within their industries.',
    icon: SiX,
    accentColor: '#e2e8f0'
  },
  {
    name: 'Pinterest Marketing',
    description:
      'Promote visual content through creative pins, product showcases and relevant content collections. Pinterest can support product discovery and referral traffic for suitable businesses.',
    icon: SiPinterest,
    accentColor: '#E60023'
  },
  {
    name: 'Reddit Marketing',
    description:
      'Participate in relevant communities through useful discussions, informative contributions and authentic brand communication. Our approach focuses on providing value and respecting individual community guidelines rather than using repetitive promotional posts.',
    icon: SiReddit,
    accentColor: '#FF4500'
  },
  {
    name: 'Threads Marketing',
    description:
      'Build a conversational brand presence through discussions, updates, opinions and audience interactions. Threads can support businesses that want to communicate in a more informal and community-oriented format.',
    icon: SiThreads,
    accentColor: '#e2e8f0'
  }
];

// Section 5: 10 Industries
export const smmIndustries: SmmIndustry[] = [
  {
    title: 'Real Estate & Property Businesses',
    description:
      'Promote residential projects, commercial properties and real estate services through property walkthroughs, project highlights, location-based content and targeted lead generation campaigns.',
    icon: Building2
  },
  {
    title: 'Healthcare & Hospitals',
    description:
      'Communicate healthcare services through educational content, facility introductions, doctor profiles and awareness campaigns. Content is developed with attention to accuracy and applicable healthcare advertising requirements.',
    icon: Stethoscope
  },
  {
    title: 'Education & Educational Institutions',
    description:
      'Promote courses, admissions, training programs and institutional activities through informative posts, student-focused videos, educational campaigns and enquiry generation strategies.',
    icon: GraduationCap
  },
  {
    title: 'eCommerce & Retail Brands',
    description:
      'Present products through creative showcases, demonstration videos, promotional campaigns, customer-generated content and retargeting strategies that support product discovery and sales.',
    icon: ShoppingBag
  },
  {
    title: 'Restaurants & Hospitality',
    description:
      'Showcase menus, dining experiences, facilities, special offers and customer experiences through visual content, local audience campaigns and promotional activities.',
    icon: Utensils
  },
  {
    title: 'IT Companies & SaaS Businesses',
    description:
      'Communicate technology solutions through industry insights, product demonstrations, educational content, case studies and professional social media campaigns.',
    icon: Cpu
  },
  {
    title: 'Manufacturing & Industrial Companies',
    description:
      'Highlight products, manufacturing capabilities, company developments, industry expertise and business solutions through informative content and B2B-focused marketing.',
    icon: Factory
  },
  {
    title: 'Fashion & Lifestyle Brands',
    description:
      'Build brand recognition through product photography, styling videos, creator collaborations, seasonal campaigns and visual storytelling.',
    icon: Shirt
  },
  {
    title: 'Financial Services & FinTech',
    description:
      'Communicate financial products and services through educational content, product information, industry updates and audience-focused campaigns while following applicable advertising regulations.',
    icon: Landmark
  },
  {
    title: 'Startups & Small Businesses',
    description:
      'Build an initial audience, introduce business offerings, communicate brand values and attract potential customers through cost-conscious and targeted social media strategies.',
    icon: Rocket
  }
];

// Section 6: 6-Step Process
export const smmProcessSteps: SmmProcessStep[] = [
  {
    number: '01',
    title: 'Business & Audience Research',
    description:
      'We begin by understanding your business model, products, services, target customers and industry. Our research also considers competitor activities, customer interests and the platforms your audience uses.',
    icon: Search
  },
  {
    number: '02',
    title: 'Social Media Strategy Development',
    description:
      'Based on the research, we prepare a marketing strategy that identifies suitable platforms, content categories, campaign objectives and communication priorities. This creates a clear direction for your social media activities.',
    icon: Compass
  },
  {
    number: '03',
    title: 'Content Planning & Creation',
    description:
      'Our team develops a content calendar and prepares the required creative materials. This may include graphics, captions, carousel posts, short-form videos, promotional creatives and educational content.',
    icon: Palette
  },
  {
    number: '04',
    title: 'Campaign Execution & Publishing',
    description:
      'Once content is reviewed and approved, we coordinate publishing and campaign execution according to the planned schedule. We also manage relevant advertising activities and ongoing audience interactions.',
    icon: CalendarClock
  },
  {
    number: '05',
    title: 'Performance Monitoring & Optimization',
    description:
      'We monitor content and campaign performance to understand audience response. Based on the available data, we identify opportunities to improve targeting, creative formats, publishing strategies and advertising performance.',
    icon: Sliders
  },
  {
    number: '06',
    title: 'Reporting & Continuous Improvement',
    description:
      'We provide performance updates covering important social media metrics and campaign activities. These insights help guide future content planning and marketing decisions.',
    icon: LineChart
  }
];

// Section 7: Organic vs Paid
export const organicSocialItems: string[] = [
  'Regular content creation and publishing.',
  'Brand storytelling and educational posts.',
  'Audience engagement and community building.',
  'Social media profile optimization.',
  'Reels, videos and carousel content.',
  'Customer feedback and interaction management.'
];

export const paidSocialItems: string[] = [
  'Audience research and targeting.',
  'Facebook and Instagram advertising.',
  'LinkedIn advertising campaigns.',
  'Lead generation and conversion campaigns.',
  'Retargeting and remarketing.',
  'Ad creative testing and optimization.'
];

// Section 8: Social Media Content Creation Formats
export const smmContentFormats: SmmFormatItem[] = [
  {
    title: 'Instagram Reels & YouTube Shorts',
    description:
      'Develop short-form videos that introduce products, explain services, share useful information and communicate brand stories.',
    icon: Film
  },
  {
    title: 'Social Media Graphics',
    description:
      'Create branded visuals for business announcements, promotional campaigns, product highlights and educational topics.',
    icon: ImageIcon
  },
  {
    title: 'Carousel Posts & Infographics',
    description:
      'Present information through organized visual content that makes complex topics easier to understand and encourages audience interaction.',
    icon: Layers
  },
  {
    title: 'Product & Promotional Videos',
    description:
      'Showcase product features, demonstrations, benefits and promotional offers through engaging video formats.',
    icon: PlayCircle
  },
  {
    title: 'Brand Storytelling Content',
    description:
      'Communicate your business background, values, expertise and customer experiences through relevant social media content.',
    icon: BookOpen
  },
  {
    title: 'Educational & Informative Posts',
    description:
      'Share industry knowledge, practical tips, product information and useful insights that help audiences understand your offerings.',
    icon: Lightbulb
  },
  {
    title: 'Customer Testimonials & UGC',
    description:
      'Present genuine customer experiences and user-generated content to support brand credibility and customer confidence.',
    icon: Star
  },
  {
    title: 'Festival & Seasonal Campaigns',
    description:
      'Develop creative campaigns around relevant festivals, holidays, seasonal occasions and business events.',
    icon: CalendarHeart
  }
];

// Section 9: Social Media Advertising & Lead Generation
export const smmAdLeadItems: SmmFormatItem[] = [
  {
    title: 'Facebook & Instagram Lead Generation',
    description:
      'Create campaigns that encourage interested audiences to submit their contact information through platform lead forms or relevant landing pages.',
    icon: Target
  },
  {
    title: 'Meta Conversion Campaigns',
    description:
      'Promote products, services and business offerings through campaigns designed to encourage specific actions on your website.',
    icon: MousePointerClick
  },
  {
    title: 'LinkedIn B2B Advertising',
    description:
      'Reach professional audiences, business decision-makers and relevant industry segments through LinkedIn advertising solutions.',
    icon: Briefcase
  },
  {
    title: 'Custom Audience Targeting',
    description:
      'Use available audience data and platform targeting capabilities to connect campaigns with relevant customer segments.',
    icon: Users
  },
  {
    title: 'Retargeting & Remarketing',
    description:
      'Re-engage eligible website visitors and previous audiences who have interacted with your brand but have not completed the desired action.',
    icon: Repeat
  },
  {
    title: 'Ad Creative Development',
    description:
      'Prepare advertising graphics, video content, headlines and promotional messages that communicate your offering clearly.',
    icon: Palette
  },
  {
    title: 'Campaign Budget Optimization',
    description:
      'Monitor campaign spending, audience response and advertising performance to identify opportunities for more efficient budget allocation.',
    icon: Sliders
  },
  {
    title: 'Conversion Tracking & Analysis',
    description:
      'Evaluate campaign outcomes through available tracking systems, including enquiries, website actions, purchases and other conversion events.',
    icon: BarChart3
  }
];

// Section 10: Why Choose GrowthVoice (formatted for existing <Features /> component)
export const smmWhyChooseFeatures = [
  {
    title: 'Business-Focused Marketing Strategies',
    description:
      'We develop social media strategies around your business objectives, audience expectations and industry requirements. This helps keep marketing activities aligned with your overall growth plans.',
    icon: Target,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  {
    title: 'Creative & Platform-Specific Content',
    description:
      'We create content that reflects your brand identity and suits the communication style of different social media platforms, including graphics, videos and promotional creatives.',
    icon: Palette,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  {
    title: 'Audience-Centric Campaign Planning',
    description:
      'Our approach considers customer interests, audience behaviour and relevant market segments to develop campaigns that connect your offerings with potential customers.',
    icon: Users,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  {
    title: 'Organic & Paid Marketing Capabilities',
    description:
      'We support both organic social media management and paid advertising, allowing businesses to maintain their online presence while running targeted promotional campaigns.',
    icon: Megaphone,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  {
    title: 'Performance Tracking & Reporting',
    description:
      'We monitor relevant campaign metrics and provide performance insights that help businesses understand their social media activities and identify areas for improvement.',
    icon: BarChart3,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  {
    title: 'Flexible Marketing Solutions',
    description:
      'Our services can be structured according to your business size, platform requirements, content volume and advertising objectives. This allows businesses to choose solutions that match their marketing priorities.',
    icon: CheckCircle2,
    color: 'text-emerald-400',
    bg: 'rgba(16, 185, 129, 0.1)'
  }
];

// Section 11: Packages
export const smmPackages: SmmPackage[] = [
  {
    name: 'Social Starter Package',
    subtitle:
      'Suitable for startups and small businesses that want to establish a consistent social media presence.',
    includes: [
      'Social media profile management.',
      'Basic content strategy and planning.',
      'Branded graphic posts.',
      'Content scheduling and publishing.',
      'Basic performance reporting.'
    ]
  },
  {
    name: 'Social Growth Package',
    subtitle:
      'Designed for growing businesses that want to improve brand visibility, audience engagement and content consistency.',
    badge: 'Most Popular',
    highlighted: true,
    includes: [
      'Multi-platform social media management.',
      'Customized content calendar.',
      'Creative graphics and carousel posts.',
      'Reels and short-form video content.',
      'Community engagement support.',
      'Monthly performance reporting.'
    ]
  },
  {
    name: 'Social Performance Package',
    subtitle:
      'Suitable for businesses that want to combine creative content, paid advertising and performance-focused marketing activities.',
    includes: [
      'Advanced social media strategy.',
      'Multi-platform content management.',
      'Video and promotional creative development.',
      'Paid social media campaign management.',
      'Audience targeting and retargeting.',
      'Lead generation campaign support.',
      'Detailed performance analysis.'
    ]
  }
];

// Section 12: Our Social Media Marketing Work
export const smmWorkCampaigns: SmmFormatItem[] = [
  {
    title: 'Brand Awareness Campaigns',
    description:
      'Creative campaigns designed to introduce businesses, communicate brand identity and improve visibility among relevant audiences.',
    icon: Eye
  },
  {
    title: 'Instagram Content Campaigns',
    description:
      'Branded posts, carousel designs, Reels and Stories developed to maintain an active Instagram presence.',
    icon: SiInstagram
  },
  {
    title: 'Short-Form Video Campaigns',
    description:
      'Video content created to communicate products, explain services and present brand messages through engaging formats.',
    icon: Video
  },
  {
    title: 'Product Promotion Campaigns',
    description:
      'Visual content and advertising creatives designed to highlight product features, benefits and promotional offers.',
    icon: Award
  },
  {
    title: 'Influencer Collaboration Campaigns',
    description:
      'Creator partnerships and promotional content developed to connect brands with relevant audiences.',
    icon: Users
  },
  {
    title: 'Lead Generation Campaigns',
    description:
      'Social media advertising activities focused on attracting potential customers and encouraging business enquiries.',
    icon: Target
  }
];

// Section 13: 10 FAQs
export const smmFaqs: SmmFaqItem[] = [
  {
    id: 1,
    question: 'What does a social media marketing agency in Chennai do?',
    answer:
      'A social media marketing agency helps businesses build and manage their presence across social platforms. Services generally include social media strategy, content creation, account management, paid advertising, influencer collaborations, community management and performance reporting. GrowthVoice provides these services based on individual business requirements.'
  },
  {
    id: 2,
    question: 'How much do social media marketing services cost in Chennai?',
    answer:
      'Social media marketing costs depend on the number of platforms managed, content volume, creative requirements, video production, advertising activities and campaign objectives. GrowthVoice offers flexible service plans based on business requirements. Advertising budgets are generally considered separately from agency management fees.'
  },
  {
    id: 3,
    question: 'Which social media platforms are best for my business?',
    answer:
      'The right platforms depend on your target customers, industry and marketing goals. Instagram and Facebook can support consumer-focused marketing, LinkedIn is useful for B2B communication, and YouTube can help businesses build an audience through video content. We recommend platforms based on your audience research and business objectives.'
  },
  {
    id: 4,
    question: 'How can social media marketing help my business generate leads?',
    answer:
      'Social media marketing can generate leads through targeted advertising, informative content, promotional campaigns and audience engagement. Businesses can use lead forms, landing pages, messaging campaigns and conversion-focused content to encourage potential customers to enquire about their products or services.'
  },
  {
    id: 5,
    question: 'Does GrowthVoice provide Instagram and Facebook marketing services?',
    answer:
      'Yes. Our social media solutions can include Instagram and Facebook profile management, content creation, Reels, Stories, audience engagement and paid advertising campaigns. The service scope is planned according to your brand requirements and marketing objectives.'
  },
  {
    id: 6,
    question: 'Can you manage social media accounts for small businesses?',
    answer:
      'Yes. Our social media marketing solutions can be structured for startups and small businesses that need support with content planning, profile management, creative development and audience engagement. We help businesses establish a consistent presence without requiring them to manage every activity internally.'
  },
  {
    id: 7,
    question: 'Do you provide social media content creation and Reels production?',
    answer:
      'Our content marketing solutions can include branded graphics, carousel posts, promotional designs, captions, short-form video concepts, Reels and YouTube Shorts. The content formats and production requirements are determined according to your marketing plan.'
  },
  {
    id: 8,
    question: 'How long does it take to see results from social media marketing?',
    answer:
      'The time required depends on your starting position, industry, audience, content quality, competition and campaign objectives. Paid campaigns may generate initial reach and enquiries sooner, while organic brand development and audience growth generally require consistent activity over time.'
  },
  {
    id: 9,
    question: 'Do you offer paid social media advertising services?',
    answer:
      'Yes. Our advertising solutions can include Meta advertising, LinkedIn campaigns, audience targeting, lead generation, retargeting, creative testing and campaign performance monitoring. We select advertising channels according to your business requirements and target audience.'
  },
  {
    id: 10,
    question: 'How do you measure social media marketing performance?',
    answer:
      'We evaluate performance using relevant metrics such as reach, impressions, engagement, audience growth, website traffic, leads, conversions and advertising costs. The specific metrics depend on the campaign objectives and available tracking data.'
  }
];
