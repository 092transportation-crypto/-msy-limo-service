import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import QuickLinksBar from "@/components/QuickLinksBar";
import CallForQuoteSection from "@/components/CallForQuoteSection";
import UniqueFeatures from "@/components/UniqueFeatures";
import ServicesPortfolio from "@/components/ServicesPortfolio";
import FleetSection from "@/components/FleetSection";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import CTASection from "@/components/CTASection";
import FAQSection, { faqData } from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SEO, { buildFaqSchema } from "@/components/SEO";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/localBusinessSchema";

const homeFaqSchema = buildFaqSchema(
  faqData.map(({ question, answer }) => ({ q: question, a: answer }))
);

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-black"
    >
      <SEO
        title="MSY Airport Car Service & New Orleans Limo | No Surge"
        description="Never pay surge again: MSY airport car service & New Orleans limo with flat rates, flight tracking & 24/7 dispatch. Licensed & insured. (877) 609-1919."
        path="/"
        schema={[LOCAL_BUSINESS_SCHEMA, homeFaqSchema]}
      />

      <Navigation />
      
      <main>
        <HeroSection />
        <TrustBar />
        <QuickLinksBar />
        <CallForQuoteSection />
        <UniqueFeatures />
        <ServicesPortfolio />
        <FleetSection />
        <ServiceAreasSection />
        {/* SEO: New Orleans service overview */}
        <section className="py-16 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" style={{ fontFamily: "'Playfair Display', serif" }}>
              New Orleans Limo &amp; Chauffeur Service, Citywide and Beyond
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              MSY Limo Service is the New Orleans limo service locals and visitors trust for polished, on-time rides.
              Our New Orleans car service pairs licensed, professionally attired chauffeurs with a spotless luxury
              fleet — whether you need a New Orleans chauffeur service for a night in the French Quarter, a black car
              to a convention, or an airport transfer at dawn.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              We serve the whole metro: Metairie chauffeur service for business travelers, Gretna and Marrero chauffeur
              service on the West Bank, Mandeville chauffeur service and Covington car service across the Northshore,
              plus Slidell and every parish in between. One flat quote, every mile in style.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Further out, our reserved chauffeurs run committed, flight-tracked transfers to <Link to="/lafayette-la-limo-service" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">Lafayette</Link>,{" "}
              <Link to="/lake-charles-la-limo-service" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">Lake Charles</Link>,{" "}
              <Link to="/houma-limo-service" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">Houma</Link> and{" "}
              <Link to="/baton-rouge-limo-service" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">Baton Rouge</Link> — the kind of long-distance Louisiana trip a rideshare driver
              usually won't accept. Looking for something closer to home? See our full{" "}
              <Link to="/service-areas" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">service area directory</Link> or ask about{" "}
              <Link to="/new-orleans-limo-service-near-me" className="text-amber-400 hover:text-amber-300 underline underline-offset-2">limo service near you</Link>.
            </p>
          </div>
        </section>

        <CTASection />
        <FAQSection />
        <ContactSection />
      </main>
      
      <Footer />
    </motion.div>
  );
};

export default HomePage;
