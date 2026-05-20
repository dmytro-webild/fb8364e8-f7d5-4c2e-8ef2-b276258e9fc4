"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { CheckCircle, Clock, Crown, Palette, Shield, Smile, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="large"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Experience",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "visit",
        },
      ]}
      brandName="Dental Relief"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Redefining the Dental Experience."
      description="Welcome to an artsy, relaxing sanctuary where elite clinical precision meets unparalleled compassionate care. Guided by Dr. Plummer, we deliver radiant health elegantly tailored to you."
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826293.jpg?_wi=1"
      imageAlt="Luxurious Dental Clinic Reception"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/modern-minimalist-office-black-white_23-2151777551.jpg",
          alt: "Modern and minimalist office",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151780733.jpg",
          alt: "Modern and minimalist office",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-office-space-with-futuristic-decor-furniture_23-2151797620.jpg",
          alt: "Modern office space",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-kitchen-interior-design_23-2151821312.jpg",
          alt: "Modern kitchen interior",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683415.jpg",
          alt: "Luxurious hotel interior",
        },
      ]}
      avatarText="Trusted by over 1,000+ satisfied patients"
      marqueeItems={[
        {
          type: "text-icon",
          text: "24/7 Support",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Advanced Care",
          icon: Shield,
        },
        {
          type: "text-icon",
          text: "Artistic Precision",
          icon: Palette,
        },
        {
          type: "text-icon",
          text: "Modern Studio",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Patient Centric",
          icon: Smile,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="A Sanctuary of Care"
      title="Uncompromising Attention, Relaxing Atmosphere."
      description="At Dental Relief, we intentionally broke the sterile, clinical mold. Our practice boasts an artsy, relaxing environment purposefully designed to put you completely at ease."
      subdescription="Dr. Plummer balances a patient-first ethos with clinical mastery. He takes the unhurried time to explain every detail, ensuring you are empowered, comfortable, and flawlessly cared for."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/revealing-shot-orthodontic-chair-with-nobody-teeth-x-ray-images-modern-display_482257-14035.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "24/7 Emergency Care",
          description: "True luxury means responsiveness. Dr. Plummer accommodates prompt, expert emergency interventions.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/empty-stomatology-orthodontist-bright-office-room-with-nobody-it_482257-15349.jpg",
          },
          items: [
            {
              icon: Clock,
              text: "Immediate availability",
            },
            {
              icon: Shield,
              text: "Priority access",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826293.jpg?_wi=2",
          imageAlt: "modern dental clinic lounge interior",
        },
        {
          title: "Advanced Crowns",
          description: "Restoring form, structural integrity, and exquisite aesthetics using high-grade porcelain.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/living-room-with-white-couch-coffee-table_188544-18668.jpg",
          },
          items: [
            {
              icon: Crown,
              text: "Durable materials",
            },
            {
              icon: CheckCircle,
              text: "Flawless aesthetics",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/revealing-shot-orthodontic-chair-with-nobody-teeth-x-ray-images-modern-display_482257-14035.jpg?_wi=2",
          imageAlt: "modern dental clinic lounge interior",
        },
        {
          title: "Cosmetic Rehabilitation",
          description: "Masterfully sculpting smiles that complement natural symmetry.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/watercolor-hospital-health-care-illustration_23-2151621089.jpg",
          },
          items: [
            {
              icon: Sparkles,
              text: "Custom veneers",
            },
            {
              icon: Star,
              text: "Enhanced confidence",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-smiling-while-talking-doctor_107420-73983.jpg?_wi=1",
          imageAlt: "modern dental clinic lounge interior",
        },
      ]}
      title="Bespoke Clinical Services"
      description="Excellence in Dental Artistry"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Patient",
          testimonial: "I fell on a Saturday, broke my tooth, and he took time out of his day on Sunday to repair my tooth. Amazing care.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-smiling-while-talking-doctor_107420-73983.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael C.",
          role: "Patient",
          testimonial: "He got me in on a Saturday and helped with an emergency filling. Super kind and the office is artsy/relaxing.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-nurse-feeling-happy-about-good-news-she-has-received-while-working-hospital_637285-4972.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Patient",
          testimonial: "He takes the time to explain everything going on with your dental situation. My go-to for all needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12661.jpg",
        },
        {
          id: "4",
          name: "David K.",
          role: "Patient",
          testimonial: "Dr. Plummer is the absolute best. Calm, professional, and very precise with his work.",
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-female-photographer-holds-professional-camera-tripod-traveler-backpack_613910-227.jpg",
        },
        {
          id: "5",
          name: "Jessica L.",
          role: "Patient",
          testimonial: "Beautiful office, wonderful staff, and incredible dentistry. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-putting-medical-mask_23-2148757395.jpg",
        },
      ]}
      title="Grateful Patient Stories"
      description="The Verdict"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1000+",
          title: "Smiles Transformed",
          items: [
            "Restorative dentistry",
            "Cosmetic artistry",
          ],
        },
        {
          id: "m2",
          value: "15+",
          title: "Years Experience",
          items: [
            "Expert clinical skills",
            "Dedication to craft",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "Emergency Support",
          items: [
            "Always here for you",
            "Immediate relief",
          ],
        },
      ]}
      title="Practice Achievements"
      description="Our standard of care in numbers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do I schedule an emergency?",
          content: "Simply call our concierge line at +1 504-945-2099 at any time for priority instructions.",
        },
        {
          id: "f2",
          title: "Do you accept new patients?",
          content: "Yes, we are currently welcoming new patients who appreciate a high-end, comfortable dental experience.",
        },
        {
          id: "f3",
          title: "Is the practice accessible?",
          content: "Yes, we are located on N Broad St with easy access for all our patients.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about your visits."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="visit" data-section="visit">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Plan your visit to our sanctuary of care. Located at 1537 N Broad St, New Orleans, LA. Call us at +1 504-945-2099 to reserve your appointment."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Dental Relief"
      copyrightText="© 2026 Dental Relief. Crafted For Absolute Comfort."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
