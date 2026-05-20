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
        { name: "Experience", id: "about" },
        { name: "Services", id: "services" },
        { name: "Reviews", id: "testimonials" },
        { name: "Contact", id: "visit" },
      ]}
      brandName="Dental Relief"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{ variant: "radial-gradient" }}
      title="Redefining the Dental Experience."
      description="Welcome to an artsy, relaxing sanctuary located at 1537 N Broad St, New Orleans, LA 70119. We combine elite clinical precision with compassionate care. Contact us at +1 504-945-2099."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-p1z7ioh7.jpg?_wi=1"
      imageAlt="Luxurious Dental Clinic Reception"
      mediaAnimation="opacity"
      avatars={[
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-m9xjigvf.jpg", alt: "Interior Design Detail 1" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-bij3tv0x.jpg", alt: "Interior Design Detail 2" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-tm6yphi4.jpg", alt: "Interior Design Detail 3" },
      ]}
      avatarText="Trusted by patients who value design and care"
      marqueeItems={[
        { type: "text-icon", text: "24/7 Support", icon: Clock },
        { type: "text-icon", text: "Advanced Care", icon: Shield },
        { type: "text-icon", text: "Artistic Precision", icon: Palette },
        { type: "text-icon", text: "Modern Studio", icon: Sparkles },
        { type: "text-icon", text: "Patient Centric", icon: Smile },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="A Sanctuary of Care"
      title="Uncompromising Attention, Relaxing Atmosphere."
      description="At Dental Relief, we intentionally broke the sterile, clinical mold. Our practice boasts an artsy, relaxing environment purposefully designed to put you completely at ease."
      subdescription="Visit us at 1537 N Broad St, New Orleans, LA 70119 or call +1 504-945-2099 to schedule your appointment with Dr. Plummer."
      icon={Sparkles}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-p1z7ioh7.jpg?_wi=2"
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
          description: "True luxury means responsiveness. Dr. Plummer accommodates prompt, expert emergency interventions.",          media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-m9xjigvf.jpg", imageAlt: "Clinic detail" },
          items: [{ icon: Clock, text: "Immediate availability" }, { icon: Shield, text: "Priority access" }],
          reverse: false 
        },
        { 
          title: "Advanced Crowns", 
          description: "Restoring form, structural integrity, and exquisite aesthetics using high-grade porcelain.",          media: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DyzRRQv3IfYxemNpdMSBdMIpII/uploaded-1779269673079-bij3tv0x.jpg", imageAlt: "Clinic chair" },
          items: [{ icon: Crown, text: "Durable materials" }, { icon: CheckCircle, text: "Flawless aesthetics" }],
          reverse: true 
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
        { id: "1", name: "Sarah J.", role: "Patient", testimonial: "The environment is so calming, unlike any dentist office I've ever visited.", icon: Star },
        { id: "2", name: "Michael C.", role: "Patient", testimonial: "Precise, professional, and beautiful aesthetics. Truly redefines dental care.", icon: Star },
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
        { id: "m1", value: "1000+", title: "Smiles Transformed", items: ["Restorative dentistry", "Cosmetic artistry"] },
        { id: "m2", value: "15+", title: "Years Experience", items: ["Expert clinical skills", "Dedication to craft"] },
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
        { id: "f1", title: "How do I schedule an emergency?", content: "Simply call our concierge line at +1 504-945-2099 for priority instructions." },
        { id: "f2", title: "Where are you located?", content: "We are located at 1537 N Broad St, New Orleans, LA 70119. We look forward to seeing you." },
      ]}
      title="Common Questions"
      description="Everything you need to know about your visits."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="visit" data-section="visit">
      <ContactText
      useInvertedBackground={false}
      background={{ variant: "sparkles-gradient" }}
      text="Plan your visit to our sanctuary of care at 1537 N Broad St, New Orleans, LA 70119 or call us at +1 504-945-2099."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Dental Relief"
      copyrightText="© 2026 Dental Relief | 1537 N Broad St, New Orleans, LA 70119 | +1 504-945-2099"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
