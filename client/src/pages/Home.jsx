import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Flame,
  ShieldCheck,
  Clock,
  Feather,
  Heart,
  ChevronDown,
  ArrowRight,
  Star,
  Layers,
  Award,
  TrendingDown,
  Sun,
  CheckCircle2,
  Mail,
  ThumbsUp,
  ThumbsDown,
  ExternalLink
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SEO from '../components/SEO';
import { AmazonIcon, FlipkartIcon, AMAZON_URL, FLIPKART_URL } from '../components/MarketplaceButtons';
import { useStoreSettings } from '../context/StoreSettingsContext';

const DEFAULT_TIMELINE = [
  {
    time: 'Minute 0',
    title: 'Easy Application',
    temp: 'Ambient',
    reliefLevel: '0%',
    desc: 'Peel adhesive and stick firmly to the outside of underwear over lower abdomen or back.',
    action: 'Zero bare-skin contact required'
  },
  {
    time: 'Minute 5',
    title: 'Thermal Activation',
    temp: '50°C',
    reliefLevel: '45%',
    desc: 'Natural minerals react gently with ambient air to release continuous therapeutic warmth.',
    action: 'Uterine spasms begin to calm'
  },
  {
    time: 'Hour 1',
    title: 'Peak Muscle Relief',
    temp: '53°C',
    reliefLevel: '90%',
    desc: 'Blood flow increases and deep oxygenation melts away pain for hours of uninterrupted ease.',
    action: 'Pain drops from severe to comfortable'
  },
  {
    time: 'Hour 8+',
    title: 'All-Day Freedom',
    temp: '52°C',
    reliefLevel: '100%',
    desc: 'Sustained warmth keeps you active throughout work, college, travel, or restful sleep.',
    action: 'Full-day worry-free comfort'
  }
];

const DEFAULT_STEPS = [
  {
    step: '01',
    title: 'Remove from packaging',
    subtitle: 'Heats up within 5 mins',
    desc: 'Simple and convenient to use, the ZEBA Pain Relief Heating Pad heats up within 5 minutes when exposed to air. The pad should feel soft when it is working.',
    badge: 'Zero Skin Irritation',
    icon: Flame,
    accent: 'text-brand-brightPink bg-brand-softPink'
  },
  {
    step: '02',
    title: 'Stick it on',
    subtitle: 'Apply to underwear exterior',
    desc: 'Stick the pad securely to your underwear and enjoy soothing warmth and relief. Every hour, remove it for 5 minutes to give your skin a short break, then reattach it.',
    badge: 'Instant Thermal Core',
    icon: Layers,
    accent: 'text-brand-gold bg-[#FDF5D6]'
  },
  {
    step: '03',
    title: 'Go forth, worry-free',
    subtitle: 'Continuous muscle relaxation',
    desc: 'Designed for life on the go, the ZEBA Period Pain Relief Heating Pad provides discreet, soothing relief from cramps, so you can stay comfortable and carry on with your day.',
    badge: 'Clinically Proven Heat',
    icon: Heart,
    accent: 'text-brand-brightPink bg-brand-softPink'
  }
];

const DEFAULT_INGREDIENTS = [
  {
    num: '01',
    name: 'Iron Powder',
    role: 'Core Thermal Source',
    desc: 'Creates gentle, consistent therapeutic heat when naturally oxidised by air contact.'
  },
  {
    num: '02',
    name: 'Vermiculite',
    role: 'Mineral Heat Insulator',
    desc: 'Natural mineral that locks in heat and disperses steady warmth evenly across the pad surface.'
  },
  {
    num: '03',
    name: 'Purified Salt',
    role: 'Thermal Catalyst',
    desc: 'Natural catalyst that accelerates and stabilizes the heat curve for 8+ uninterrupted hours.'
  },
  {
    num: '04',
    name: 'Activated Carbon',
    role: 'Temperature Regulator',
    desc: 'Porous carbon ensures safe temperature moderation preventing hot spots or skin irritation.'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 1,
    author_name: 'Fathima Noureen',
    rating: 5,
    title: 'No more popping painkillers every month',
    comment: 'I was looking for a 100% drug-free solution and ZEBA exceeded my expectations. The temperature is consistent and very soothing.',
    location: 'Calicut, Kerala',
    is_verified_purchase: true
  },
  {
    id: 2,
    author_name: 'Drishya K.',
    rating: 5,
    title: 'Must-have for travel and college',
    comment: 'Ordered the 3-pack bundle and it arrived in 2 days. The lavender packaging is so premium and pretty. Highly recommended to all girls!',
    location: 'Malappuram, Kerala',
    is_verified_purchase: true
  },
  {
    id: 3,
    author_name: 'Pooja Nair',
    rating: 5,
    title: 'Gentle warmth with zero skin irritation',
    comment: 'Since you stick it on the outside of your underwear, there is zero itching or red marks. Heats up so fast and feels like a warm comforting hug.',
    location: 'Kochi, Kerala',
    is_verified_purchase: true
  },
  {
    id: 4,
    author_name: 'Ananya',
    rating: 5,
    title: 'Life Saver During Long Work Days!',
    comment: 'I usually have crippling cramps on day 1 and 2. ZEBA is so discreet under my formal pants and keeps warming for more than 8 hours straight. Completely replaced my bulky hot water bag.',
    location: 'Bengaluru, Karnataka',
    is_verified_purchase: true
  }
];

const DEFAULT_FAQS = [
  {
    id: 1,
    q: 'What is ZEBA Periods Pain Relief Pad?',
    a: 'ZEBA is a convenient, air-activated heating pad designed to provide soothing warmth during your period. It is designed to fit into your daily routine, helping you stay comfortable at home, at college, at work, or while travelling.',
    category: 'About ZEBA',
    badge: 'Everyday Comfort'
  },
  {
    id: 2,
    q: 'How does ZEBA Heating Pad work?',
    a: 'ZEBA uses an air-activated mineral heating technology. Once you open the sealed pouch, the ingredients react with oxygen in the air to generate warmth. Follow the instructions on the product packaging for proper use.',
    category: 'Heat & Performance',
    badge: 'Air-Activated'
  },
  {
    id: 3,
    q: 'How do I use the ZEBA pad correctly?',
    a: 'Open the sealed pouch when you are ready to use the pad. Remove the protective liner and attach the adhesive side to the OUTSIDE of your underwear or another suitable garment, following the product instructions. The pad should not be stuck directly onto your skin or placed inside the underwear against your body.',
    category: 'How to Use',
    badge: 'Easy Application'
  },
  {
    id: 4,
    q: 'Can I use ZEBA directly on my skin?',
    a: 'No. Do not apply the ZEBA heating pad directly to bare skin. Attach it to the outside of a suitable garment and follow all safety instructions on the packaging. If you experience excessive heat, discomfort, redness, or irritation, remove the pad immediately.',
    category: 'Safety & Usage',
    badge: 'Skin Contact Safety'
  },
  {
    id: 5,
    q: 'How long does the ZEBA pad provide warmth?',
    a: 'The duration of warmth depends on the product specifications and usage conditions. Please check the product packaging for the stated heating duration and temperature. Always follow the recommended usage time and never use the pad longer than instructed.',
    category: 'Heat & Performance',
    badge: 'Soothing Warmth'
  },
  {
    id: 6,
    q: 'How long does ZEBA take to heat up?',
    a: 'ZEBA begins generating heat after the sealed pouch is opened and the heating ingredients are exposed to air. The time needed to reach the intended temperature may vary. Refer to the packaging for the expected activation and heating time.',
    category: 'Heat & Performance',
    badge: 'Quick Activation'
  },
];

export default function Home() {
  const { settings, getWhatsAppUrl } = useStoreSettings();
  const [products, setProducts] = useState([]);
  const [timelineStages, setTimelineStages] = useState(DEFAULT_TIMELINE);
  const [howToUseSteps, setHowToUseSteps] = useState(DEFAULT_STEPS);
  const [naturalIngredients, setNaturalIngredients] = useState(DEFAULT_INGREDIENTS);
  const [faqs, setFaqs] = useState(DEFAULT_FAQS);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [loading, setLoading] = useState(true);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(1);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [helpfulVotes, setHelpfulVotes] = useState({});
  const [videoInView, setVideoInView] = useState(false);
  const videoContainerRef = React.useRef(null);

  useEffect(() => {
    if (!videoContainerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVideoInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(videoContainerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    // 1. Fetch products independently and release loading immediately
    api.get('/products', { signal: controller.signal })
      .then((prodRes) => {
        if (prodRes?.success && prodRes.products?.length > 0) {
          setProducts(prodRes.products);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) console.warn('Product load note:', err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    // 2. Fetch site content asynchronously in background
    api.get('/content', { signal: controller.signal })
      .then((contentRes) => {
        if (contentRes?.success && contentRes.content) {
          const c = contentRes.content;
          if (c.timeline_stages?.items) setTimelineStages(c.timeline_stages.items);
          if (c.natural_ingredients?.items) setNaturalIngredients(c.natural_ingredients.items);
          if (c.how_to_use_steps?.items) {
            const icons = [Flame, Layers, Heart];
            const accents = [
              'text-brand-brightPink bg-brand-softPink',
              'text-brand-gold bg-[#FDF5D6]',
              'text-brand-brightPink bg-brand-softPink'
            ];
            setHowToUseSteps(c.how_to_use_steps.items.map((item, idx) => ({
              ...item,
              icon: icons[idx % icons.length] || Flame,
              accent: accents[idx % accents.length] || 'text-brand-brightPink bg-brand-softPink'
            })));
          }
        }
      })
      .catch(() => {});

    // 3. Fetch FAQs asynchronously in background
    api.get('/faqs', { signal: controller.signal })
      .then((faqRes) => {
        if (faqRes?.success && faqRes.faqs?.length > 0) {
          const defaultFaqMap = new Map(DEFAULT_FAQS.map(df => [df.q.trim().toLowerCase(), df]));
          setFaqs(faqRes.faqs.map((f, i) => {
            const matchedDefault = defaultFaqMap.get(f.question?.trim().toLowerCase()) || DEFAULT_FAQS[i];
            return {
              id: f.id || i + 1,
              q: f.question,
              a: f.answer,
              category: f.category || matchedDefault?.category || 'About ZEBA',
              badge: matchedDefault?.badge || 'Verified FAQ'
            };
          }));
        }
      })
      .catch(() => {});

    // 4. Fetch Reviews asynchronously in background
    api.get('/reviews', { signal: controller.signal })
      .then((revRes) => {
        if (revRes?.success && revRes.reviews?.length > 0) {
          setReviews(revRes.reviews);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#FDF7F8] text-[#38283D] relative selection:bg-brand-pink selection:text-white">
      <SEO
        title="Periods Pain Relief Heating Pad - 100% Safe Natural Heat"
        description="Soothe menstrual cramps in minutes with ZEBA air-activated heating pads. 100% natural minerals, discreet, 8-hour soothing warmth. Order online with Pan-India COD."
        schema={faqSchema}
      />
      {/* Full Landing Page Lifestyle Background Photo */}
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-cover bg-center bg-no-repeat opacity-[0.22] transition-opacity duration-700"
        style={{ backgroundImage: "url('/images/zeba-1pack-sm.webp')" }}
        aria-hidden="true"
      />
      <div 
        className="fixed inset-0 pointer-events-none -z-10 bg-gradient-to-b from-[#FDF7F8]/75 via-[#FDF7F8]/80 to-[#FDF7F8]/90 backdrop-blur-[0.5px]" 
        aria-hidden="true"
      />
      
      {/* 1. HERO SECTION (Product-Focused Burgundy Banner) */}
      <section className="relative isolate overflow-hidden pt-14 pb-16 md:pt-20 md:pb-24 min-h-[520px] md:min-h-[600px] flex items-center bg-[#2E000B]">
        {/* Hero Banner Image (Mobile & Desktop) */}
        <picture className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
          <source media="(max-width: 640px)" srcSet="/images/Landingpage_sm.png" type="image/png" />
          <img 
            src="/images/Landing%20page%201.png"
            alt="ZEBA Periods Pain Relief Heating Pad Banner"
            width="1672"
            height="941"
            fetchpriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        {/* Burgundy Gradient Scrim: Rich dark contrast on left/mobile for text legibility, clear on center-right to showcase packaging */}
        <div 
          className="absolute inset-0 bg-[#240009]/65 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#240009]/92 sm:via-[#3B0010]/68 sm:to-[#240009]/15 -z-10 pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle Decorative Burgundy/Gold Ambient Shapes */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-brightPink/15 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-gold/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6 text-center lg:text-left mx-auto lg:mx-0">
            {/* Large High-Contrast Heading */}
            <h1 className="font-brand font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.18] drop-shadow-sm">
              Menstrual Cramps Shouldn’t Stop You.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F9E784] via-[#FDF5D6] to-[#E2A4B2]">
                Feel Soothed in Minutes.
              </span>
            </h1>

            {/* Supporting text in warm blush-ivory tone */}
            <p className="text-base sm:text-lg text-burgundy-100/95 max-w-xl leading-relaxed font-medium drop-shadow-xs">
              Wearable, air-activated natural heat therapy delivering up to 8 hours of soothing period relief wherever you go.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <Link
                to="/products"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-brightPink to-brand-deepPink hover:opacity-95 text-white font-brand font-bold text-sm tracking-wider uppercase shadow-xl shadow-black/35 border border-brand-gold/40 flex items-center justify-center space-x-2 btn-tactile animate-shimmer"
              >
                <span>Shop Heating Pads</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="#how-to-use"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white/95 border-2 border-brand-gold/40 hover:border-brand-gold text-brand-deepPurple hover:text-brand-brightPink font-brand font-bold text-sm tracking-wider uppercase shadow-sm hover:shadow transition-all text-center btn-tactile backdrop-blur-sm"
              >
                How It Works
              </a>
            </div>

            {/* Amazon (3-Pack) & Flipkart (1-Pack) Purchase Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-burgundy-100/90">
                Also Available On:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={FLIPKART_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#2874F0] hover:bg-[#1a5bc9] text-white text-xs font-bold transition-all shadow-sm hover:shadow active:scale-95 border border-blue-400/30 group"
                  title="Buy ZEBA 1-Pack on Flipkart"
                >
                  <FlipkartIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Flipkart (1-Pack)</span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>

                <a
                  href={AMAZON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#131921] hover:bg-[#232F3E] text-white text-xs font-bold transition-all shadow-sm hover:shadow active:scale-95 border border-white/10 group"
                  title="Buy ZEBA 3-Pack on Amazon"
                >
                  <AmazonIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Amazon (3-Pack)</span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>



          </div>
        </div>
      </section>

      {/* 2. TICKER BANNER (Deep Purple & Gold Packaging Aesthetic) */}
      <div className="bg-[#5F3F68] text-white py-3 overflow-hidden border-y border-brand-gold/30 shadow-sm">
        <div className="animate-ticker text-xs font-bold tracking-wider uppercase flex items-center space-x-8 text-brand-lightGold">
          <span>ULTRA THIN DESIGN</span>
          <span>•</span>
          <span>AIR-ACTIVATED HEAT THERAPY</span>
          <span>•</span>
          <span>100% NATURAL MINERAL CORE</span>
          <span>•</span>
          <span>UP TO 8 HOURS CONTINUOUS COMFORT</span>
          <span>•</span>
          <span>ZERO BULK & DISCREET WEAR</span>
          <span>•</span>
          <span>SOOTHES PERIOD CRAMPS NATURALLY</span>
        </div>
      </div>

      {/* 3. PRODUCT SHOWCASE (1-Pack Starter & 3-Pack Value Box) */}
      <section className="py-16 sm:py-20 bg-white" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-brightPink bg-brand-softPink px-3 py-1 rounded-full border border-brand-primaryPink/30">
              Natural Cramp Care
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-deepPurple">
              Choose the Right Pack for Your Cycle
            </h2>
            <p className="text-sm text-[#805A82]">
              Select our single starter pack or the multi-day 3-Pack Value Box for complete menstrual cycle comfort.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[1, 2].map(n => (
                <div key={n} className="h-96 rounded-3xl bg-brand-softPink/60 animate-pulse border border-brand-pink/20" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFeatured={product.pack_count > 1}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 4. INTERACTIVE WARMTH & CRAMP RELIEF SIMULATOR */}
      <section className="py-16 sm:py-20 bg-[#FDF7F8] border-t border-brand-primaryPink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-brightPink bg-white px-3 py-1 rounded-full border border-brand-primaryPink/30">
              Therapeutic Action
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-deepPurple">
              How Relief Unfolds Over Time
            </h2>
            <p className="text-sm text-[#805A82]">
              Experience the natural thermal reaction melting away muscular spasms from first application to all-day comfort.
            </p>
          </div>

          {/* Timeline of Thermal Heat Relief Infographic Image Showcase */}
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-white p-2 sm:p-4 shadow-xl border-2 border-brand-primaryPink/25 hover:border-brand-brightPink/40 transition-all duration-300">
            <img
              src="/images/Thermal-Heat-Relief-Timeline.webp"
              alt="Timeline of Thermal Heat Relief for Period Cramps - Early Activation, Peak Soothing Comfort, Long-Lasting Continuous Warmth"
              width="1956"
              height="804"
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-2xl object-cover shadow-xs"
            />
          </div>

          {/* Interactive Stepper Navigation */}
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {timelineStages.map((stage, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTimelineIdx(idx)}
                  className={`p-4 rounded-2xl border text-left transition-all btn-tactile ${
                    activeTimelineIdx === idx
                      ? 'bg-brand-deepPurple text-white border-brand-deepPurple shadow-lg ring-2 ring-brand-brightPink/40'
                      : 'bg-white text-brand-darkPurple border-brand-primaryPink/20 hover:border-brand-primaryPink'
                  }`}
                >
                  <span className={`text-[11px] font-mono font-bold block ${activeTimelineIdx === idx ? 'text-brand-lightGold' : 'text-brand-purple'}`}>
                    {stage.time}
                  </span>
                  <span className="font-display font-bold text-sm block mt-0.5">
                    {stage.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Stage Deep-Dive Card */}
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-brand-primaryPink/30 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 rounded-full bg-brand-softPink text-brand-brightPink font-bold text-xs border border-brand-primaryPink/30">
                    {timelineStages[activeTimelineIdx].time}
                  </span>
                  <span className="text-xs font-semibold text-[#805A82]">
                    Phase {activeTimelineIdx + 1} of 4
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-deepPurple">
                  {timelineStages[activeTimelineIdx].title}
                </h3>

                <p className="text-sm text-[#805A82] leading-relaxed">
                  {timelineStages[activeTimelineIdx].desc}
                </p>

                <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-brand-deepPink bg-brand-softPink px-3.5 py-2 rounded-xl border border-brand-primaryPink/30">
                  <TrendingDown className="w-4 h-4 text-brand-brightPink flex-shrink-0" />
                  <span>{timelineStages[activeTimelineIdx].action}</span>
                </div>
              </div>

              {/* Gauge & Metrics Card (Packaging Plum/Purple) */}
              <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#5F3F68] to-[#38283D] p-6 text-white text-center space-y-4 shadow-md border border-brand-gold/40">
                <div className="flex items-center justify-between text-xs text-burgundy-200 border-b border-white/10 pb-3">
                  <span>Target Temp</span>
                  <span className="font-mono font-bold text-brand-gold">{timelineStages[activeTimelineIdx].temp}</span>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider text-burgundy-200 block mb-1">Cramp Ease Level</span>
                  <span className="font-display font-black text-4xl text-brand-gold">
                    {timelineStages[activeTimelineIdx].reliefLevel}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-brand-gold to-brand-brightPink h-full rounded-full transition-all duration-500"
                    style={{ width: timelineStages[activeTimelineIdx].reliefLevel }}
                  />
                </div>

                <p className="text-[10px] text-burgundy-200/80 pt-1">
                  Continuous soothing thermal distribution
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 5. HOW TO USE IT (Packaging Deep Purple Section Background) */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#5F3F68] to-[#4A2F52] text-white border-t border-brand-pink/20" id="how-to-use">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-lightGold bg-white/10 px-3 py-1 rounded-full border border-white/20">
              Simple Application
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
              How to Use It
            </h2>
            <p className="text-sm text-burgundy-100/80">
              Three simple steps to soothing, uninterrupted period comfort anywhere.
            </p>
          </div>

          {/* Official Visual Infographic */}
          <div className="rounded-3xl bg-white p-4 sm:p-6 border-2 border-brand-gold/40 shadow-2xl max-w-5xl mx-auto overflow-hidden">
            <img
              src="/images/zeba-how-to-use-guide.webp"
              alt="ZEBA How to Use It - 4 Step Visual Guide"
              width="1536"
              height="678"
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-2xl object-cover shadow-sm"
            />
          </div>

          {/* 3 Interactive Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {howToUseSteps.map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white text-[#38283D] border border-brand-primaryPink/30 shadow-lg space-y-4 hover:shadow-2xl hover:border-brand-gold transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl bg-brand-deepPurple text-brand-gold text-xs font-mono font-bold flex items-center justify-center border border-brand-gold/30">
                        {s.step}
                      </span>
                      <span className="text-[10px] font-bold text-brand-deepPurple uppercase tracking-wider">
                        {s.badge}
                      </span>
                    </div>

                    <div className={`w-11 h-11 rounded-2xl ${s.accent} flex items-center justify-center transition-transform group-hover:scale-105 border border-brand-primaryPink/20`}>
                      <IconComp className="w-5 h-5" />
                    </div>

                    <h3 className="font-display font-extrabold text-lg text-brand-deepPurple uppercase tracking-wide">
                      {s.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-brightPink">
                      {s.subtitle}
                    </p>
                    <p className="text-xs text-[#805A82] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Crucial Safety Reminder */}
          <div className="p-4 rounded-2xl bg-white/10 border border-brand-gold/40 text-brand-lightGold text-xs font-medium text-center max-w-2xl mx-auto flex items-center justify-center space-x-2 backdrop-blur-md">
            <span className="font-bold text-brand-gold">⚠️ Safety Notice:</span>
            <span>Always apply to the outside of your undergarments — never stick directly onto bare skin!</span>
          </div>

        </div>
      </section>

      {/* 6. WHAT'S INSIDE? PURE NATURAL GOODNESS (Ingredients Breakdown) */}
      <section className="py-16 sm:py-20 bg-[#FDF7F8] border-t border-brand-primaryPink/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-brightPink bg-white px-3 py-1 rounded-full border border-brand-primaryPink/30">
              Clean Formulation
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-deepPurple">
              What’s Inside? Pure Natural Goodness.
            </h2>
            <p className="text-sm text-[#805A82]">
              Formulated with 100% safe, non-toxic mineral components that generate natural heat upon contact with air.
            </p>
          </div>

          {/* Official Ingredients Infographic */}
          <div className="rounded-3xl bg-white p-4 sm:p-6 border-2 border-brand-primaryPink/30 shadow-lg max-w-5xl mx-auto overflow-hidden">
            <img
              src="/images/zeba-whats-inside-ingredients.webp"
              alt="ZEBA What's Inside Pure Natural Goodness Ingredients"
              width="1363"
              height="768"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/images/zeba-whats-inside-ingredients.jpg';
              }}
              className="w-full h-auto rounded-2xl object-cover shadow-sm"
            />
          </div>

          {/* 4 Mineral Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {naturalIngredients.map((ing, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-brand-primaryPink/30 shadow-sm space-y-3 hover:shadow-md hover:border-brand-brightPink transition-all"
              >
                <div className="flex items-center space-x-2.5">
                  <span className="w-7 h-7 rounded-xl bg-brand-brightPink text-white font-mono font-bold text-xs flex items-center justify-center">
                    {ing.num}
                  </span>
                  <h3 className="font-display font-extrabold text-base text-brand-deepPurple">{ing.name}</h3>
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-softPink text-brand-deepPurple border border-brand-primaryPink/30">
                  {ing.role}
                </span>
                <p className="text-xs text-[#805A82] leading-relaxed">{ing.desc}</p>
              </div>
            ))}
          </div>

          {/* Guarantee Seal Box (Packaging Deep Purple) */}
          <div className="max-w-xl mx-auto p-6 rounded-3xl bg-[#5F3F68] text-white text-center shadow-xl border-2 border-brand-gold/50 space-y-2">
            <div className="flex items-center justify-center space-x-2 text-brand-gold font-bold text-sm uppercase tracking-wider">
              <Award className="w-5 h-5 text-brand-gold" />
              <span>Safe & Gentle Formula Guarantee</span>
            </div>
            <p className="text-xs text-burgundy-100">
              100% Drug-Free • Fragrance-Free • Hypoallergenic • Zero Harsh Chemicals
            </p>
          </div>

        </div>
      </section>

      {/* 6.5 REAL CUSTOMER REVIEWS (Loaded from Database) */}
      {reviews.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-t border-brand-primaryPink/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-brightPink bg-brand-softPink px-3 py-1 rounded-full border border-brand-primaryPink/30">
                Real Customer Stories
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-deepPurple">
                Loved by Women Across India
              </h2>
              <p className="text-sm text-[#805A82]">
                Real verified reviews from students, professionals, and mothers who trust ZEBA every month.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-6 rounded-3xl bg-[#FDF7F8] border border-brand-primaryPink/25 shadow-sm space-y-3 flex flex-col justify-between hover:shadow-md transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1 text-brand-gold">
                      {[...Array(rev.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                      ))}
                    </div>

                    {rev.title && (
                      <h4 className="font-display font-bold text-sm text-brand-deepPurple">
                        "{rev.title}"
                      </h4>
                    )}

                    <p className="text-xs text-[#805A82] leading-relaxed italic">
                      "{rev.comment}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-brand-primaryPink/20 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-xs text-brand-deepPurple block">
                        {rev.author_name}
                      </span>
                      <span className="text-[10px] text-[#805A82] block">
                        {rev.location || 'India'}
                      </span>
                    </div>
                    {rev.is_verified_purchase && (
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-2">
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-deepPurple hover:bg-brand-brightPink text-white font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
              >
                <Star className="w-4 h-4 fill-brand-gold text-brand-gold" />
                <span>Write a Review / View All Reviews</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 7. GOT QUESTIONS? WE GOT ANSWERS (Clean & Elevated Centered Layout) */}
      <section className="py-20 sm:py-24 bg-[#FDF7F8] border-t border-brand-primaryPink/20 relative overflow-hidden" id="faq">
        {/* Ambient Lighting Accents */}
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-brand-primaryPink/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-deepPurple/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-primaryPink/30 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-brand-brightPink" />
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-brightPink">
                Support & Guidance
              </span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-brand-deepPurple tracking-tight">
              Got Questions? We Got Answers.
            </h2>
            
            <p className="text-sm sm:text-base text-[#805A82] max-w-xl mx-auto leading-relaxed">
              Everything you need to know about wearability, mineral safety, all-day heat therapy, and satisfaction guarantee.
            </p>
          </div>

          {/* Accordion Cards */}
          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const hasVoted = helpfulVotes[faq.id || idx];

              return (
                <div
                  key={faq.id || idx}
                  className={`rounded-3xl bg-white border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-brand-brightPink/50 shadow-md ring-1 ring-brand-brightPink/20'
                      : 'border-brand-primaryPink/25 hover:border-brand-primaryPink/60 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 group focus:outline-none"
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      {faq.badge && (
                        <span className="inline-block text-[10px] font-bold text-brand-brightPink bg-brand-softPink px-2.5 py-0.5 rounded-full border border-brand-primaryPink/20">
                          {faq.badge}
                        </span>
                      )}
                      <h3 className={`font-display font-bold text-sm sm:text-base leading-snug transition-colors ${
                        isOpen ? 'text-brand-brightPink' : 'text-brand-deepPurple group-hover:text-brand-brightPink'
                      }`}>
                        {faq.q}
                      </h3>
                    </div>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-brand-brightPink text-white rotate-180 shadow-xs'
                        : 'bg-brand-softPink text-brand-deepPurple group-hover:bg-brand-brightPink group-hover:text-white'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 space-y-4 border-t border-brand-primaryPink/15 bg-gradient-to-b from-brand-softPink/20 to-transparent">
                      <p className="text-xs sm:text-sm text-[#5C3D61] leading-relaxed font-normal">
                        {faq.a}
                      </p>

                      <div className="pt-3 border-t border-brand-primaryPink/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#805A82]">
                        <span className="text-[11px] font-medium flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Verified by ZEBA Medical Advisory</span>
                        </span>

                        <div className="flex items-center space-x-2">
                          <span className="text-[11px]">Was this helpful?</span>
                          {hasVoted ? (
                            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                              Thanks for your feedback!
                            </span>
                          ) : (
                            <div className="flex items-center space-x-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setHelpfulVotes(prev => ({ ...prev, [faq.id || idx]: 'yes' }));
                                }}
                                className="p-1 rounded-md hover:bg-emerald-100 text-[#805A82] hover:text-emerald-700 transition-colors"
                                aria-label="Helpful"
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setHelpfulVotes(prev => ({ ...prev, [faq.id || idx]: 'no' }));
                                }}
                                className="p-1 rounded-md hover:bg-burgundy-100 text-[#805A82] hover:text-burgundy-700 transition-colors"
                                aria-label="Not helpful"
                              >
                                <ThumbsDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. FINAL HIGH-CONVERTING CTA BANNER WITH FULL BACKGROUND VIDEO */}
      <section className="py-24 sm:py-28 text-white text-center relative overflow-hidden border-t border-brand-gold/30 bg-[#2A1D2E]">
        
        {/* Full-Bleed Ambient Background Video (Lazy Loaded with Observer) */}
        <div ref={videoContainerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          {videoInView ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/videos/zeba-video-poster.webp"
              className="w-full h-full object-cover scale-105"
            >
              <source src="/videos/zeba-comfort-video.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src="/videos/zeba-video-poster.webp"
              alt="ZEBA Comfort Ambient Background"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover scale-105"
            />
          )}
          {/* Subtle balanced gradient overlay for brand harmony while keeping the video clear and visible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B1E]/80 via-[#2A1332]/35 to-[#1A0B1E]/70" />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        {/* Content Container */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
            Ready for Worry-Free Period Comfort?
          </h2>

          <p className="text-white text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Order your ZEBA Periods Pain Relief Heating Pads today and experience gentle soothing warmth whenever you need it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <Link
              to="/products"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-brightPink to-brand-deepPink hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-brand-pink/35 flex items-center justify-center space-x-2 btn-tactile animate-shimmer"
            >
              <span>Shop Heating Pads</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={getWhatsAppUrl('Hi ZEBA Team, I want to order ZEBA Heating Pads')}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl shadow-emerald-900/30 flex items-center justify-center space-x-2 btn-tactile"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Micro Trust Strip */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-burgundy-200/90 font-medium">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Drug-Free</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Flame className="w-4 h-4 text-brand-brightPink" />
              <span>8H Air-Activated Warmth</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              <span>Discreet & Odorless</span>
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
