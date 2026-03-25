"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="medium"
        background="noise"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Best Budz"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Experience Premium Smoke Shop Service Done Right"
      description="Friendly experts guide you to exactly what you need. Curated selection. Fair prices. A space where you actually feel welcome"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/confident-elderly-woman-wearing-party-hat-blowing-whistle-looking-up-pink_141793-98258.jpg",
          alt: "Friendly smoker",
        },
        {
          src: "http://img.b2bpic.net/free-vector/organic-flat-person-meditating-peacefully_23-2148917336.jpg",
          alt: "Experienced smoker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-schoolboy-white-t-shirt-writes-down-records-notepad-busy-with-studying_273609-44842.jpg",
          alt: "Novice smoker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-present-holding-big-pinecone-red-background-high-quality-photo_114579-60957.jpg",
          alt: "Gift buyer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-senior-woman-with-coffee-cup_23-2148001283.jpg",
          alt: "Budget-conscious customer",
        },
      ]}
      buttons={[
        {
          text: "Visit Us Today",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Your Trusted Local Smoke Shop"
      description="Best Budz is more than just a smoke shop; it's a community hub built on expertise, quality, and a welcoming vibe. Discover a curated selection and receive personalized guidance from our friendly team."
      bulletPoints={[
        {
          title: "Knowledgeable Staff",
          description: "Our team offers expert advice and trustworthy recommendations for every product.",
        },
        {
          title: "Curated Selection",
          description: "We hand-pick every product to ensure top-tier quality and a diverse range.",
        },
        {
          title: "Welcoming Atmosphere",
          description: "Enjoy a judgment-free space where everyone feels comfortable and respected.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/hand-marijuana-leaves_1150-12595.jpg"
      imageAlt="Modern interior of Best Budz Smoke Shop"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      animationType="slide-up"
      features={[
        {
          id: "expert-guidance",
          title: "Expert Guidance",
          description: "Our friendly staff are passionate connoisseurs, offering personalized recommendations and answering all your questions to ensure you find exactly what you need.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-adults-studying-together_23-2150331655.jpg",
          imageAlt: "Knowledgeable staff helping a customer",
        },
        {
          id: "curated-selection",
          title: "Premium Product Curation",
          description: "Forget overwhelming choices. We meticulously hand-select every item on our shelves, from classic essentials to the latest innovations, ensuring top-tier quality and a diverse range for every preference.",
          imageSrc: "http://img.b2bpic.net/free-photo/hookah-still-life-assortment_23-2149213304.jpg",
          imageAlt: "Display of premium smoke shop products",
        },
        {
          id: "welcoming-atmosphere",
          title: "Inviting & Respectful Space",
          description: "Step into an environment designed for comfort and ease. Our shop is clean, well-organized, and free of judgment, fostering a relaxed atmosphere where you can explore at your own pace.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-vaping-from-hookah-bar_23-2149194154.jpg",
          imageAlt: "Welcoming and clean smoke shop interior",
        },
        {
          id: "fair-pricing",
          title: "Fair & Transparent Pricing",
          description: "We believe quality doesn't have to break the bank. Enjoy competitive pricing and clear value on all our products, ensuring you always know you're getting a great deal without hidden costs.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-with-equipment-soldering-working-home_1157-47200.jpg",
          imageAlt: "Price tags on smoke shop products",
        },
      ]}
      title="Why Best Budz Stands Out"
      description="We've redefined the smoke shop experience, focusing on what truly matters to our customers: expertise, quality, and a judgment-free environment."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      animationType="slide-up"
      products={[
        {
          id: "product-1",
          name: "Zenith Vape Pen",
          price: "$79.99",
          variant: "Midnight Black",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-white-cosmetic-spray-bottle-white-background_9975-134363.jpg",
          imageAlt: "Sleek Zenith Vape Pen",
        },
        {
          id: "product-2",
          name: "Artisan Glass Pipe",
          price: "$49.00",
          variant: "Hand-Blown Clarity",
          imageSrc: "http://img.b2bpic.net/free-photo/shelled-walnuts-with-nut-cracking-tool-marble-table_2831-7972.jpg",
          imageAlt: "Intricate artisan glass pipe",
        },
        {
          id: "product-3",
          name: "Titanium Herb Grinder",
          price: "$34.50",
          variant: "Precision Grind",
          imageSrc: "http://img.b2bpic.net/free-photo/craftsman-his-own-workshop-performs-finishing-touches-solid-wood-countertop-specialist-is-focused-work-custom-furniture-manufacturing_166373-9088.jpg",
          imageAlt: "Durable titanium herb grinder",
        },
      ]}
      title="Our Curated Selection"
      description="Explore a diverse range of high-quality products, hand-picked for our discerning customers and expertly recommended by our staff."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          date: "July 15, 2024",
          title: "Unmatched Expertise!",
          quote: "The staff here are incredibly knowledgeable and genuinely helpful. They guided me through their selection and helped me find the perfect product. Highly recommend!",
          tag: "Expert Guidance",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-wearing-pajamas-holding-smartphone_273609-13222.jpg",
          avatarAlt: "Sarah J. Avatar",
        },
        {
          id: "2",
          name: "Michael T.",
          date: "July 10, 2024",
          title: "My New Go-To Shop",
          quote: "Best Budz has the best curated selection I've seen. Every item feels premium, and the prices are surprisingly fair. This is definitely my new favorite smoke shop.",
          tag: "Quality Products",
          avatarSrc: "http://img.b2bpic.net/free-photo/darkskinned-guy-white-shirt-laughs-isolated-background-charming-man-great-mood-smiling-white-backdrop_197531-28665.jpg",
          avatarAlt: "Michael T. Avatar",
        },
        {
          id: "3",
          name: "Emily R.",
          date: "July 01, 2024",
          title: "Welcoming & Comfortable",
          quote: "I always felt intimidated by other smoke shops, but Best Budz is so welcoming. The atmosphere is relaxed, and the staff are super friendly. A truly judgment-free zone!",
          tag: "Great Atmosphere",
          avatarSrc: "http://img.b2bpic.net/free-photo/expressive-young-woman-posing-studio_176474-29249.jpg",
          avatarAlt: "Emily R. Avatar",
        },
        {
          id: "4",
          name: "David K.",
          date: "June 25, 2024",
          title: "Excellent Service Every Time",
          quote: "Every visit to Best Budz is a pleasure. The service is consistently excellent, and they really go the extra mile to ensure you're satisfied. Fantastic business!",
          tag: "Customer Service",
          avatarSrc: "http://img.b2bpic.net/free-photo/well-done-smiling-handsome-man-pointing-fingers-camera-congratulate-praise-good-work-lookin_1258-174411.jpg",
          avatarAlt: "David K. Avatar",
        },
      ]}
      title="What Our Community Says"
      description="Hear from satisfied customers who've experienced the Best Budz difference in quality, service, and atmosphere."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      useInvertedBackground={false}
      animationType="slide-up"
      faqs={[
        {
          id: "faq1",
          title: "What are your operating hours?",
          content: "We are open Monday to Saturday from 10 AM to 8 PM, and Sunday from 12 PM to 6 PM. Check our Google Maps listing for any holiday hour adjustments!",
        },
        {
          id: "faq2",
          title: "Do you offer online ordering or delivery?",
          content: "Currently, we focus on providing a premium in-store experience with personalized service. We do not offer online ordering or delivery at this time, but we hope to in the future!",
        },
        {
          id: "faq3",
          title: "What forms of payment do you accept?",
          content: "We accept all major credit cards (Visa, Mastercard, American Express, Discover) and cash. We also offer convenient digital payment options. Please inquire in-store for details.",
        },
      ]}
      ctaTitle="Visit Our Store Today"
      ctaDescription="Experience the Best Budz difference in person. Our friendly team is ready to welcome you and assist with all your needs."
      ctaButton={{
        text: "Get Directions",
        href: "https://maps.google.com/?q=Best+Budz+Smoke+Shop",
      }}
      ctaIcon={MapPin}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Best Budz"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
