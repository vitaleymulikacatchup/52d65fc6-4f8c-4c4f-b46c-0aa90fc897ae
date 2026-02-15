"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Sparkles, Star, Award, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="sharp"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Denver Auto Detailing"
          navItems={[
            { name: "Services", id: "services" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Pricing", id: "pricing" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Professional Car Detailing in Denver"
          description="Transform your vehicle with expert detailing services. We specialize in paint protection, ceramic coating, and comprehensive interior cleaning to keep your car looking showroom-ready."
          tag="Premium Detailing Service"
          tagIcon={Sparkles}
          background={{ variant: "sparkles-gradient" }}
          mediaItems={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-car-detailing-coating-car_1303-30596.jpg",              imageAlt: "Professional car detailing showcase"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22308.jpg",              imageAlt: "Shiny polished car exterior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-polishing-car-with-orbital-applicator_1303-30576.jpg",              imageAlt: "Clean detailed car interior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22299.jpg",              imageAlt: "Gleaming wheel and tire detail"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-car-clean-using-brush-clean-up-all-details-inside-vehicle_1303-30586.jpg",              imageAlt: "Ceramic coating application"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22304.jpg",              imageAlt: "Before and after detailing transformation"
            }
          ]}
          buttons={[
            { text: "Book Your Service", href: "contact" },
            { text: "View Our Portfolio", href: "portfolio" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Excellence in Automotive Care"
          description="With over 15 years of experience in Denver, we've built a reputation for delivering exceptional detailing results. Our team uses premium products and advanced techniques to protect and enhance your vehicle's appearance."
          tag="About Us"
          imageSrc="https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22301.jpg"
          imageAlt="Denver detailing team at work"
          useInvertedBackground={false}
          buttons={[
            { text: "Learn More", href: "services" }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardSix
          title="Our Services"
          description="Comprehensive detailing solutions tailored to your vehicle's needs"
          tag="What We Offer"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "Exterior Detailing",              description: "Professional washing, paint correction, waxing, and protective coatings to restore your vehicle's shine and protect against environmental damage.",              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22308.jpg",              imageAlt: "Exterior car detailing"
            },
            {
              id: 2,
              title: "Interior Cleaning",              description: "Deep cleaning of upholstery, carpets, leather conditioning, and dashboard treatment to restore your interior to pristine condition.",              imageSrc: "https://img.b2bpic.net/free-photo/man-polishing-car-with-orbital-applicator_1303-30576.jpg",              imageAlt: "Interior car cleaning"
            },
            {
              id: 3,
              title: "Ceramic Coating",              description: "Advanced ceramic protection system that provides long-lasting paint protection, water beading, and ease of maintenance for your vehicle.",              imageSrc: "https://img.b2bpic.net/free-photo/man-car-clean-using-brush-clean-up-all-details-inside-vehicle_1303-30586.jpg",              imageAlt: "Ceramic coating service"
            },
            {
              id: 4,
              title: "Wheel & Tire Care",              description: "Professional wheel cleaning, tire shine, and brake dust removal to make your wheels and tires look brand new.",              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22299.jpg",              imageAlt: "Wheel and tire detailing"
            }
          ]}
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardThree
          title="Our Portfolio"
          description="Showcase of our recent detailing transformations"
          tag="Before & After"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="slide-up"
          carouselMode="buttons"
          products={[
            {
              id: "1",              name: "Black SUV - Full Detail",              price: "$349",              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22308.jpg",              imageAlt: "Black SUV after professional detailing"
            },
            {
              id: "2",              name: "White Sedan - Ceramic Coat",              price: "$599",              imageSrc: "https://img.b2bpic.net/free-photo/man-car-clean-using-brush-clean-up-all-details-inside-vehicle_1303-30586.jpg",              imageAlt: "White sedan with ceramic coating"
            },
            {
              id: "3",              name: "Gray Truck - Interior Detail",              price: "$299",              imageSrc: "https://img.b2bpic.net/free-photo/man-polishing-car-with-orbital-applicator_1303-30576.jpg",              imageAlt: "Gray truck interior cleaning"
            },
            {
              id: "4",              name: "Silver Coupe - Wheel Shine",              price: "$199",              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22299.jpg",              imageAlt: "Silver coupe with detailed wheels"
            },
            {
              id: "5",              name: "Blue SUV - Complete Package",              price: "$799",              imageSrc: "https://img.b2bpic.net/free-photo/car-wash-detailing-station_1303-22304.jpg",              imageAlt: "Blue SUV before and after transformation"
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          title="Simple Transparent Pricing"
          description="Choose the perfect service package for your vehicle"
          tag="Pricing Plans"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          carouselMode="buttons"
          plans={[
            {
              id: "express",              badge: "Popular",              badgeIcon: Star,
              price: "$149",              subtitle: "Quick refresh",              buttons: [
                { text: "Book Now", href: "contact" }
              ],
              features: [
                "Exterior wash & dry",                "Tire shine",                "Air freshener",                "2-hour service"
              ]
            },
            {
              id: "standard",              badge: "Most Popular",              badgeIcon: Sparkles,
              price: "$349",              subtitle: "Complete detail",              buttons: [
                { text: "Book Now", href: "contact" }
              ],
              features: [
                "Full exterior wash & clay",                "Paint correction",                "Premium wax application",                "Interior vacuuming",                "Dashboard & trim detail",                "4-hour service"
              ]
            },
            {
              id: "premium",              badge: "Best Value",              badgeIcon: Award,
              price: "$699",              subtitle: "Premium protection",              buttons: [
                { text: "Book Now", href: "contact" }
              ],
              features: [
                "Complete exterior detail",                "Ceramic coating application",                "Deep interior cleaning",                "Leather conditioning",                "Engine bay detailing",                "Wheel & tire restoration",                "6-hour service",                "6-month warranty"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Denver Auto Detailing transformed my car! The attention to detail is incredible - everything looks brand new. I've been recommending them to all my friends. Professional, affordable, and they truly care about their work."
          rating={5}
          author="James Mitchell, Denver"
          avatars={[
            { src: "https://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg", alt: "Customer 1" },
            { src: "https://img.b2bpic.net/free-photo/smiling-businessman-standing-airport_107420-85035.jpg", alt: "Customer 2" },
            { src: "https://img.b2bpic.net/free-photo/smiling-senior-businessman-pointing-with-finger_1262-3108.jpg", alt: "Customer 3" },
            { src: "https://img.b2bpic.net/free-photo/smiling-millennial-man-looking-camera-cafe-headshot-portrait_1163-5163.jpg", alt: "Customer 4" },
            { src: "https://img.b2bpic.net/free-photo/alone-specialist-handsome-daydreaming-collar_1262-870.jpg", alt: "Customer 5" },
            { src: "https://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg", alt: "Customer 6" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our detailing services"
          tag="Help & Support"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
          faqs={[
            {
              id: "1",              title: "How long does a full detail take?",              content: "A standard full detail typically takes 4-6 hours depending on your vehicle's condition and size. Express services take 2 hours, while premium detailing with ceramic coating can take up to 8 hours. We'll provide a time estimate during booking."
            },
            {
              id: "2",              title: "What is ceramic coating and how long does it last?",              content: "Ceramic coating is a protective liquid polymer that bonds to your paint, creating a durable hydrophobic layer. It lasts 2-3 years with proper maintenance and provides excellent protection against UV rays, water spots, and contaminants."
            },
            {
              id: "3",              title: "Do you offer mobile detailing services?",              content: "Yes! We offer mobile detailing services throughout the Denver metro area. We bring all our equipment and products directly to you. Mobile services are available by appointment."
            },
            {
              id: "4",              title: "Is your work guaranteed?",              content: "We stand behind our work with a satisfaction guarantee. If you're not completely happy with our service, we'll make it right. Premium packages include a 6-month warranty on ceramic coating."
            },
            {
              id: "5",              title: "What products do you use?",              content: "We use only premium automotive detailing products from trusted brands like Meguiar's, Chemical Guys, and Gyeon. All products are safe for your vehicle's paint and interior materials."
            },
            {
              id: "6",              title: "How often should I get my car detailed?",              content: "For best results, we recommend professional detailing every 3-4 months. With ceramic coating protection, you can extend this to 6-12 months. Regular detailing maintains your vehicle's value and appearance."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Transform Your Vehicle?"
          ctaDescription="Book your detailing appointment today and experience the Denver Auto Detailing difference. Call us or schedule online."
          ctaButton={{
            text: "Schedule Appointment",            href: "https://calendly.com/denverautodetailing"
          }}
          ctaIcon={Phone}
          useInvertedBackground={false}
          animationType="slide-up"
          accordionAnimationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "1",              title: "How do I book an appointment?",              content: "You can book online through our calendar, call us at (303) 555-0147, or email info@denverdetailing.com. We offer flexible scheduling for your convenience."
            },
            {
              id: "2",              title: "What is your service area?",              content: "We proudly serve the greater Denver metro area including Aurora, Littleton, Westminster, and surrounding communities. Mobile detailing is available throughout the region."
            },
            {
              id: "3",              title: "Do you offer discounts for multiple vehicles?",              content: "Yes! We offer package discounts for 2+ vehicles. Contact us for special pricing on fleet or multi-car detailing services."
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Denver Auto Detailing"
          columns={[
            {
              items: [
                { label: "Services", href: "services" },
                { label: "Pricing", href: "pricing" },
                { label: "Portfolio", href: "portfolio" }
              ]
            },
            {
              items: [
                { label: "About Us", href: "about" },
                { label: "Testimonials", href: "testimonials" },
                { label: "FAQ", href: "faq" }
              ]
            },
            {
              items: [
                { label: "Contact", href: "contact" },
                { label: "Book Now", href: "contact" },
                { label: "Service Area", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}