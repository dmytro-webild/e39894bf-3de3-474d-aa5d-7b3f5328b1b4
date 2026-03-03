"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroLogo from "@/components/sections/hero/HeroLogo";
import AboutMetric from "@/components/sections/about/AboutMetric";
import FeatureCardTwentyFive from "@/components/sections/feature/FeatureCardTwentyFive";
import MetricCardTen from "@/components/sections/metrics/MetricCardTen";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactText from "@/components/sections/contact/ContactText";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { CheckCircle, Clock, Clover, Leaf, Palette, Sprout, Star, Trees, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="mediumLarge"
      background="blurBottom"
      cardStyle="gradient-radial"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "home" },
            { name: "Services", id: "services" },
            { name: "About", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Call Now", href: "tel:0828997084" }}
          brandName="Bokwana"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Bokwana Garden Maintenance"
          description="Professional garden services in Pretoria. Available 24 hours. Trusted by homeowners. 4.9★ Rating."
          buttons={[
            { text: "Call Now – 082 899 7084", href: "tel:0828997084" },
            { text: "Get a Free Quote", href: "#contact" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/man-cutting-grass-with-lawn-mover-back-yard-male-shirt_1157-41448.jpg"
          imageAlt="Professional garden maintenance and landscaping in Pretoria"
          showDimOverlay={true}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Bokwana is Pretoria's #1 Garden Service Provider"
          metrics={[
            { icon: Star, label: "Google Rating", value: "4.9★" },
            { icon: Clock, label: "Availability", value: "24 Hours" },
            { icon: Users, label: "Satisfied Clients", value: "28+ Reviews" },
            { icon: CheckCircle, label: "Professional Team", value: "Fully Equipped" },
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyFive
          title="Our Garden Services"
          description="Comprehensive solutions for all your garden maintenance and landscaping needs in Pretoria and surrounding areas."
          tag="Services"
          tagIcon={Leaf}
          features={[
            {
              title: "Garden Maintenance",              description: "Regular garden care, weeding, and upkeep to keep your outdoor space pristine year-round.",              icon: Sprout,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/attractive-gardener-posing-while-trimming-conifer-bush-by-electric-hedge-clippers-sunny-day_7502-10442.jpg?_wi=1",                  imageAlt: "Garden maintenance services"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/close-up-cactus-with-blurred-background_23-2148249096.jpg",                  imageAlt: "Garden maintenance results"},
              ],
            },
            {
              title: "Lawn Care & Grass Services",              description: "Professional lawn care, mowing, treatment, and installation for healthy, lush grass.",              icon: Clover,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/attractive-gardener-posing-while-trimming-conifer-bush-by-electric-hedge-clippers-sunny-day_7502-10442.jpg?_wi=2",                  imageAlt: "Professional lawn care"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/happy-attractive-male-gardener-glasses-posing-while-trimming-bush-with-electric-hedge-clippers_7502-10137.jpg",                  imageAlt: "Lawn transformation"},
              ],
            },
            {
              title: "Tree & Hedge Trimming",              description: "Expert trimming, pruning, and shaping to enhance your garden's aesthetic appeal.",              icon: Trees,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/hands-gardener-orange-gloves-are-trimming-overgrown-green-shrub-using-hedge-shears-sunny-backyard-worker-landscaping-garden-close-up_639032-841.jpg",                  imageAlt: "Hedge and tree trimming"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/terrace-with-trees-forest-cozy-outdoor-relaxation-space_169016-69565.jpg?_wi=1",                  imageAlt: "Professional trimming results"},
              ],
            },
            {
              title: "Landscape Design & Installation",              description: "Creative landscape solutions tailored to your vision. Modern designs with sustainable practices.",              icon: Palette,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/terrace-with-trees-forest-cozy-outdoor-relaxation-space_169016-69565.jpg?_wi=2",                  imageAlt: "Landscape design service"},
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/gardener-with-weedwacker-cutting-grass-garden_329181-20539.jpg",                  imageAlt: "Completed landscape project"},
              ],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[{ text: "Book a Service", href: "#contact" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTen
          title="Our Track Record"
          description="Trusted by Pretoria homeowners and property managers. Proven reliability and exceptional results."
          metrics={[
            {
              id: "1",              title: "Fast Response Time",              subtitle: "Same-day or next-day service available",              category: "Service Quality",              value: "Within 24hrs"},
            {
              id: "2",              title: "Affordable Quotes",              subtitle: "Competitive pricing with no hidden fees",              category: "Value",              value: "Best Price"},
            {
              id: "3",              title: "Detail-Oriented Work",              subtitle: "Meticulous attention to every garden detail",              category: "Quality",              value: "100% Focus"},
          ]}
          animationType="slide-up"
          textboxLayout="centered"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="What Our Clients Say"
          description="Real testimonials from satisfied homeowners and property managers across Pretoria."
          testimonials={[
            {
              id: "1",              name: "Tiaan Mare",              role: "Homeowner",              company: "Montana Park, Pretoria",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg",              imageAlt: "Tiaan Mare testimonial"},
            {
              id: "2",              name: "Tebogo Modiba",              role: "Property Manager",              company: "Pretoria East",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=1",              imageAlt: "Tebogo Modiba testimonial"},
            {
              id: "3",              name: "Eunice Coetzee",              role: "Estate Owner",              company: "Brooklyn, Pretoria",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",              imageAlt: "Eunice Coetzee testimonial"},
            {
              id: "4",              name: "James Wilson",              role: "Business Owner",              company: "Menlyn, Pretoria",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=2",              imageAlt: "James Wilson testimonial"},
          ]}
          kpiItems={[
            { value: "28+", label: "Verified Reviews" },
            { value: "4.9★", label: "Google Rating" },
            { value: "100%", label: "Client Satisfaction" },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about Bokwana Garden Maintenance services."
          tag="Help"
          faqs={[
            {
              id: "1",              title: "Do you offer same-day service?",              content: "Yes! We pride ourselves on fast response times. Many of our clients receive same-day or next-day service. Call us at 082 899 7084 to check availability for your specific needs."},
            {
              id: "2",              title: "Are you available 24 hours?",              content: "Yes, Bokwana Garden Maintenance is open 24 hours. Whether you have an urgent garden emergency or need to schedule routine maintenance, we're here to help at any time."},
            {
              id: "3",              title: "What areas do you service?",              content: "We serve Pretoria and all surrounding areas. Based in Montana Park, we provide professional garden maintenance and landscaping services throughout the greater Pretoria region."},
            {
              id: "4",              title: "How do I get a free quote?",              content: "Simply fill out our contact form or call us at 082 899 7084. We'll discuss your needs, assess your garden, and provide a competitive, transparent quote with no hidden fees."},
            {
              id: "5",              title: "Do you offer regular maintenance packages?",              content: "Absolutely! We offer both once-off services and regular maintenance packages tailored to your needs. Monthly, bi-weekly, or weekly maintenance can keep your garden looking pristine year-round."},
            {
              id: "6",              title: "What makes Bokwana different?",              content: "Our team is detail-oriented, professional, and committed to customer satisfaction. With a 4.9★ rating and 28+ verified reviews, we're known for fast response times, affordable pricing, and exceptional workmanship."},
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to transform your garden? Contact Bokwana Garden Maintenance today for fast, professional service available 24 hours."
          animationType="entrance-slide"
          buttons={[
            { text: "Call Now", href: "tel:0828997084" },
            { text: "Get a Quote", href: "#contact-form" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Services",              items: [
                { label: "Garden Maintenance", href: "#services" },
                { label: "Lawn Care", href: "#services" },
                { label: "Tree Trimming", href: "#services" },
                { label: "Landscape Design", href: "#services" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
                { label: "FAQ", href: "#faq" },
              ],
            },
            {
              title: "Contact",              items: [
                { label: "Call: 082 899 7084", href: "tel:0828997084" },
                { label: "Address: 170 Fynbos St, Montana Park", href: "#" },
                { label: "Pretoria, 0182", href: "#" },
                { label: "Open 24 Hours", href: "#" },
              ],
            },
          ]}
          bottomLeftText="© 2025 Bokwana Garden Maintenance. All rights reserved."
          bottomRightText="Serving Pretoria with Excellence"
        />
      </div>
    </ThemeProvider>
  );
}
