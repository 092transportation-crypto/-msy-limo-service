import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO, { buildFaqSchema } from "@/components/SEO";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/localBusinessSchema";
import { Heart, CheckCircle, Phone, ArrowRight, Sparkles, Users } from "lucide-react";
import PageFaq from "@/components/PageFaq";
import { ensureFiveFaqs } from "@/lib/faqExtras";

const WEDDING_FAQS = ensureFiveFaqs([
  { q: "How far in advance should we book wedding transportation?", a: "We recommend 2 to 4 weeks minimum, and earlier for peak wedding season and festival weekends in New Orleans. Multiple-vehicle coordination books up fastest." },
  { q: "Can you coordinate vehicles for the whole wedding party?", a: "Yes. We can send a luxury sedan for the couple, a stretch limousine for the bridal party and Sprinter shuttles for guests. Everything runs on one timeline with one point of contact." },
  { q: "Do you decorate the wedding vehicle?", a: "Yes, decorated vehicles are available upon request. We can also add red carpet service and a complimentary champagne toast for the newlyweds." },
  { q: "Which New Orleans wedding venues do you serve?", a: "All of them — from French Quarter courtyards and Garden District estates to Northshore venues in Covington and Mandeville. We plan routes and timing around your ceremony schedule." },
  { q: "Can you coordinate transportation around a second-line parade?", a: "Yes — this is one of our most common wedding requests. Your getaway vehicle stages near the second-line's endpoint and times its pickup to when the procession actually arrives." },
  { q: "Can a stretch limousine reach every wedding venue?", a: "Not every one. Some Garden District, Uptown and French Quarter streets are too narrow for a full stretch limo, and we'll recommend a Lincoln Navigator instead when your specific venue calls for it." },
  { q: "Do you provide transportation for out-of-town wedding guests flying into MSY?", a: "Yes, as a flat-rate group transfer in a Sprinter van delivered directly to your hotel block or the venue. Every guest flight is tracked." },
  { q: "What's the cancellation policy for a wedding booking?", a: "Sprinter van and limousine wedding bookings cancel free of charge up to 12 hours before the first pickup. Sedan and SUV add-ons follow the standard 3-hour window." },
  { q: "Do you offer vow renewal and anniversary transportation too?", a: "Yes. Our vow renewal limo service page explains how we plan a half-day or full-day itinerary around a ceremony, photos and dinner for couples renewing their vows." },
  { q: "Can you shuttle wedding guests flying in from out of town?", a: "Yes. A Sprinter van transfer from MSY straight to your hotel block, flight-tracked and flat-rate, is one of our most common wedding bookings." },
], { slug: "wedding" });
const weddingFaqSchema = buildFaqSchema(WEDDING_FAQS);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const WeddingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const packages = [
    { title: "Bride & Groom", desc: "Luxury sedan for the newlyweds", vehicle: "Mercedes-Benz S-Class" },
    { title: "Wedding Party", desc: "Stretch limo for the bridal party", vehicle: "Stretch Limousine" },
    { title: "Guest Shuttle", desc: "Group transport for guests", vehicle: "Mercedes Sprinter" },
  ];

  const features = [
    "Complimentary champagne toast",
    "Decorated vehicles upon request",
    "Red carpet service",
    "Professional uniformed chauffeurs",
    "Multiple vehicle coordination",
    "Flexible scheduling for photos",
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="New Orleans Wedding Limo Service | One Flat Quote, Zero Surprises"
        description="Stretch limo, Sprinter guest shuttle & champagne toast for your New Orleans wedding day — one flat quote, second-line timing included. (877) 609-1919."
        path="/services/wedding-limo"
        schema={[LOCAL_BUSINESS_SCHEMA, weddingFaqSchema]}
      />
      <Navigation />
      
      <section className="pt-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 mb-4"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                <p className="text-amber-400 text-sm tracking-wider">OUR SERVICES</p>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" 
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Wedding Limo Service
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white/80 text-lg leading-relaxed mb-8"
              >
                Make your special day unforgettable with our elegant wedding transportation. 
                From intimate elopements to grand celebrations, we provide luxury vehicles and 
                professional chauffeurs throughout New Orleans, Metairie, Kenner, and Greater Louisiana.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <motion.a 
                  href="/booking"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-3 rounded-xl font-semibold hover:from-amber-400 hover:to-amber-500 transition-all inline-flex items-center gap-2"
                >
                  Book Wedding Limo <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a 
                  href="tel:+18776091919" 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-amber-500 text-amber-400 px-6 py-3 rounded-xl font-semibold hover:bg-amber-500 hover:text-black transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" /> (877) 609-1919
                </motion.a>
              </motion.div>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block"
            >
              <motion.img 
                src="/images/stock/u-1519741497674.webp" 
                alt="Bride holding a bouquet beside the groom in soft sunlight" 
                className="rounded-2xl shadow-2xl shadow-amber-500/10 border border-amber-500/20"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-medium text-center mb-12 text-amber-500" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Wedding Packages
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg, index) => (
              <motion.div 
                key={pkg.title} 
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-black/50 border border-amber-500/20 p-8 rounded-xl hover:border-amber-500/40 transition-all group"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.15 }}
                >
                  <Heart className="w-10 h-10 text-amber-500 mb-4 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-xl font-semibold text-amber-500 mb-2">{pkg.title}</h3>
                <p className="text-white/60 mb-4">{pkg.desc}</p>
                <p className="text-sm text-amber-400/80 font-medium">{pkg.vehicle}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl font-medium mb-6 text-amber-500" style={{ fontFamily: "'Playfair Display', serif" }}>
            Planning Your Wedding Day Transportation
          </h2>
          <div className="space-y-5 text-white/70 leading-relaxed">
            <p>
              A wedding day almost never runs on one vehicle. Most New Orleans weddings we work move through three or four legs — a getting-ready pickup, the ceremony, a photo stop, and the reception, often with a guest shuttle running on its own schedule alongside the wedding party's cars. We plan the whole day as one itinerary rather than a series of separate bookings, with the same chauffeur staying with your wedding party from the first pickup to the getaway car at the end of the night.
            </p>
            <p>
              Venue access matters more here than almost anywhere else in our business. New Orleans has no shortage of stunning venues on streets a stretch limousine simply cannot reach — French Quarter courtyards, historic Garden District blocks, narrow lanes in Covington and Mandeville. We check your exact ceremony and reception addresses in advance and recommend the right vehicle for each one, rather than assuming a stretch limo works everywhere.
            </p>
            <p>
              Second-line parades, a signature New Orleans wedding tradition, add their own timing considerations — a brass band procession through the French Quarter or Garden District needs a staging point for the vehicles, not just a pickup time. We plan around the parade route and build in the buffer a receiving line or a long second line naturally adds to the schedule, so your transportation never becomes the thing holding up the celebration.
            </p>
            <p>
              Out-of-town guests change the math too. Rather than letting each guest find their own way from MSY, most couples book a Sprinter van transfer straight from the terminal to the hotel block, timed to the heaviest arrival window the day before the ceremony, and the same coordination runs in reverse the morning after for a farewell brunch and departure. For couples returning to New Orleans years later to mark the occasion again, our{" "}
              <Link to="/new-orleans-vow-renewal-limo-service" className="text-amber-400 hover:text-amber-300">vow renewal limo service</Link> runs on the same flat-rate, full-day model as the original wedding day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-medium mb-6 text-amber-500" style={{ fontFamily: "'Playfair Display', serif" }}>
                Wedding Service Features
              </h2>
              <motion.ul 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {features.map((feature, i) => (
                  <motion.li 
                    key={feature} 
                    variants={itemVariants}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-amber-400 mt-0.5" />
                    <span className="text-white/80">{feature}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-black/50 border border-amber-500/20 p-8 rounded-2xl text-white"
            >
              <h3 className="text-2xl font-medium mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Book Your Wedding Transportation
              </h3>
              <motion.a 
                href="/booking"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block w-full bg-gradient-to-r from-amber-500 to-amber-600 text-black text-center py-4 rounded-xl font-semibold hover:from-amber-400 hover:to-amber-500 transition-all mb-4"
              >
                Online Reservations
              </motion.a>
              <p className="text-center text-white/70 text-sm">Or call us 24/7</p>
              <a href="tel:+18776091919" className="block text-center text-2xl font-semibold mt-2 text-amber-400 hover:text-amber-300 transition-colors">(877) 609-1919</a>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-medium text-center mb-12 text-amber-500" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Related Services
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6"
          >
            {[
              { to: "/services/special-events", title: "Special Events", desc: "Proms, galas, celebrations" },
              { to: "/new-orleans-vow-renewal-limo-service", title: "Vow Renewal", desc: "Anniversary & vow renewal days" },
              { to: "/fleet", title: "Our Fleet", desc: "View our luxury vehicles" },
              { to: "/services/hourly-charter", title: "Hourly Charter", desc: "Flexible by-the-hour service" },
              { to: "/contact", title: "Get a Quote", desc: "Contact us for pricing" },
            ].map((item) => (
              <motion.div key={item.to} variants={itemVariants} whileHover={{ y: -5 }}>
                <Link to={item.to} className="block bg-black/50 border border-amber-500/20 p-6 rounded-xl hover:border-amber-500/40 transition-all group">
                  <h3 className="font-semibold text-amber-500 group-hover:text-amber-400 mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <PageFaq faqs={WEDDING_FAQS} />

      {/* Related wedding & celebration pages */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-medium mb-8 text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Weddings & Celebrations
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              { to: "/new-orleans-wedding-limo-service", label: "New Orleans Wedding Limo Service" },
              { to: "/second-line-wedding-parade-transportation", label: "Second Line Wedding Parade" },
              { to: "/garden-district-limo-service", label: "Garden District" },
              { to: "/french-quarter-limo-service", label: "French Quarter" },
              { to: "/new-orleans-anniversary-limo-service", label: "Anniversary Limo Service" },
              { to: "/services/special-events", label: "Special Events" },
              { to: "/new-orleans-stretch-limo-rental", label: "Stretch Limo Rental" },
              { to: "/blog/what-is-a-second-line-parade-wedding-tradition-explained", label: "What Is a Second Line Parade?" },
              { to: "/blog/new-orleans-wedding-limo-cost-guide", label: "Wedding Limo Cost Guide" },
              { to: "/top-10-wedding-venues-near-new-orleans", label: "Top 10 Wedding Venues Near New Orleans" },
              { to: "/new-orleans-wedding-weekend-farewell-brunch-departure-guide", label: "Wedding Weekend Farewell Brunch Guide" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-sm text-amber-400 font-medium hover:bg-amber-500/20 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WeddingPage;
