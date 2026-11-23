import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO, { buildFaqSchema } from "@/components/SEO";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/localBusinessSchema";
import { PartyPopper, CheckCircle, Phone, ArrowRight, Music, GraduationCap, Star } from "lucide-react";
import PageFaq from "@/components/PageFaq";
import { ensureFiveFaqs } from "@/lib/faqExtras";

const EVENTS_FAQS = ensureFiveFaqs([
  { q: "Do you provide limo service for proms and graduations?", a: "Yes. Prom and graduation packages include a professional chauffeur and party-ready vehicles. Parents can count on the safety standards of a Licensed & Insured Louisiana Carrier." },
  { q: "Can you take us to concerts and games at the Superdome or Smoothie King Center?", a: "Absolutely. We drop you at the entrance and schedule a post-event pickup so you skip parking entirely — including Saints game days and major concerts." },
  { q: "How late do you operate for events?", a: "24/7. Late-night pickups after galas, festivals, and nights out are a core service — your ride home is scheduled before you even go out." },
  { q: "Is there surge pricing during festivals like Mardi Gras?", a: "Never. Event transportation is flat-rate, confirmed at booking. We do recommend reserving early for Mardi Gras, Jazz Fest, and Essence Fest weekends." },
  { q: "Can you take our group to a bachelor or bachelorette party night out?", a: "Yes. A stretch limousine or party-ready SUV keeps the whole group together for dinner, Bourbon Street or Frenchmen Street, and the ride home. The vehicle is reserved before the night starts." },
  { q: "Do you offer transportation for quinceañeras, birthdays and graduations?", a: "Yes, and they are booked the same way as a prom or gala, with a flat rate confirmed at booking. Decorated-vehicle and photo-stop options are available on request." },
  { q: "Can you coordinate pickup for a large group across several hotels before an event?", a: "Yes. Tell us each pickup address and we'll sequence a Sprinter van route, or dispatch multiple vehicles, so everyone arrives together." },
], { slug: "events" });
const eventsFaqSchema = buildFaqSchema(EVENTS_FAQS);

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

const EventsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const events = [
    { icon: GraduationCap, title: "Prom & Graduation", desc: "Make prom night unforgettable" },
    { icon: Music, title: "Concerts & Sports", desc: "VIP arrival at events" },
    { icon: Star, title: "Galas & Parties", desc: "Arrive in style to any celebration" },
  ];

  const features = [
    "Late-night availability",
    "Safe, reliable transportation",
    "Party-ready stretch limousines",
    "Professional chauffeurs",
    "Complimentary refreshments",
    "Flexible pickup scheduling",
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="New Orleans Event Limo | Proms, Concerts, Galas & Bachelorette"
        description="Flat-rate event limo service in New Orleans: proms, concerts, galas, bachelor/bachelorette nights & 24/7 late-night pickups. (877) 609-1919 to book."
        path="/services/special-events"
        schema={[LOCAL_BUSINESS_SCHEMA, eventsFaqSchema]}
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
                <PartyPopper className="w-5 h-5 text-amber-400" />
                <p className="text-amber-400 text-sm tracking-wider">OUR SERVICES</p>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" 
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Special Events & Night Out
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white/80 text-lg leading-relaxed mb-8"
              >
                Arrive in style for concerts, galas, proms, sports events, and nights out. 
                Safe, reliable transportation so you can celebrate without worry throughout 
                Greater New Orleans and Louisiana.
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
                  Book Event Transportation <ArrowRight className="w-4 h-4" />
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
                src="/images/stock/u-1492684223066.webp" 
                alt="Confetti falling over a concert crowd" 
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
            Events We Cover
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {events.map((event, index) => (
              <motion.div 
                key={event.title} 
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-black/50 border border-amber-500/20 p-8 rounded-xl text-center hover:border-amber-500/40 transition-all"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.15 }}
                >
                  <event.icon className="w-12 h-12 text-amber-500 mx-auto mb-4" strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-xl font-semibold text-amber-500 mb-2">{event.title}</h3>
                <p className="text-white/60">{event.desc}</p>
              </motion.div>
            ))}
          </motion.div>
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
                Event Service Features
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
                Book Your Event Transportation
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

      {/* SEO: special events booking */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" style={{ fontFamily: "'Playfair Display', serif" }}>
            Book Your Special Event Limo in New Orleans Today
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            When the night matters, VIP transportation in New Orleans is the difference between a good evening and an
            unforgettable one. Arrive at the Superdome, Smoothie King Center, or a French Quarter gala in a stretch
            limousine with a professional chauffeur holding the door — no parking, no rideshare roulette, no waiting
            in the rain after the encore.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            We handle concerts, galas, proms, bachelor and bachelorette parties, and game days with late-night
            availability and flat, all-inclusive pricing. Tell us the venue and the schedule; your chauffeur handles
            everything else. Book online in minutes or call 24/7 — your VIP night starts at the curb.
          </p>
          <p className="text-gray-300 leading-relaxed">
            A reserved vehicle also removes the one real headache of event nights: pricing that spikes the moment doors
            open or a game lets out. Rideshare demand peaks exactly when a venue empties all at once, while your flat
            rate is confirmed before the event even starts. Our <Link to="/services/special-events" className="text-amber-400 hover:text-amber-300">special events page</Link> and
            event-specific guides — from <Link to="/mardi-gras-parade-transportation" className="text-amber-400 hover:text-amber-300">Mardi Gras</Link> to the{" "}
            <Link to="/new-orleans-convention-center-transportation" className="text-amber-400 hover:text-amber-300">Convention Center</Link> — cover the venue details that matter most on the night.
          </p>
          <p className="text-gray-300 leading-relaxed mt-4">
            Celebrations come in more shapes than a prom or a game day. We run{" "}
            <Link to="/new-orleans-bachelor-party-transportation" className="text-amber-400 hover:text-amber-300">bachelor</Link> and{" "}
            <Link to="/new-orleans-bachelorette-party-transportation" className="text-amber-400 hover:text-amber-300">bachelorette</Link> nights
            with a stretch limousine or party-ready SUV reserved before the group even leaves the hotel,{" "}
            <Link to="/new-orleans-birthday-party-limo-service" className="text-amber-400 hover:text-amber-300">milestone birthday</Link> parties,
            and <Link to="/new-orleans-quinceanera-limo-service" className="text-amber-400 hover:text-amber-300">quinceañera</Link> celebrations
            with the same flat-rate, no-surge standard. For a casino night at{" "}
            <Link to="/caesars-new-orleans-casino-transportation" className="text-amber-400 hover:text-amber-300">Caesars New Orleans</Link> or
            a show at the{" "}
            <Link to="/house-of-blues-new-orleans-transportation" className="text-amber-400 hover:text-amber-300">House of Blues</Link>, the
            same reserved vehicle waits outside and drives you home when the night actually ends, rather than when a rideshare app finally finds a driver.
          </p>
          <p className="text-gray-300 leading-relaxed mt-4">
            Group events are where booking ahead matters most. A stretch limousine or Sprinter van for a prom, bachelorette weekend, or
            milestone birthday is one of the first things to sell out on a popular Saturday, especially during spring prom season, wedding
            season or a major festival weekend. Reserving two to three weeks ahead secures the vehicle class you actually want instead of
            whatever is still available the week of the event — call early and we'll hold your date while you finalize the guest count.
          </p>
          <p className="text-gray-300 leading-relaxed mt-4">
            Every event booking is confirmed with a flat rate up front, covering the chauffeur, the vehicle and standard wait time, so
            there's never a surprise add-on once the night is underway.
          </p>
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
              { to: "/services/wedding-limo", title: "Wedding Limo", desc: "Elegant wedding transportation" },
              { to: "/services/hourly-charter", title: "Hourly Charter", desc: "Flexible by-the-hour service" },
              { to: "/services/saints-game-day", title: "Saints Game Day", desc: "Superdome game-day transfers" },
              { to: "/new-orleans-bachelorette-party-transportation", title: "Bachelorette Parties", desc: "Group night-out transportation" },
              { to: "/fleet", title: "Our Fleet", desc: "View our luxury vehicles" },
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

      <PageFaq faqs={EVENTS_FAQS} />

      {/* Related event & venue pages */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-medium mb-8 text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Events, By Occasion & Venue
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              { to: "/new-orleans-prom-limo-service", label: "Prom Limo Service" },
              { to: "/new-orleans-bachelorette-party-transportation", label: "Bachelorette Party" },
              { to: "/new-orleans-quinceanera-limo-service", label: "Quinceañera" },
              { to: "/mardi-gras-parade-transportation", label: "Mardi Gras" },
              { to: "/jazz-fest-fair-grounds-transportation", label: "Jazz Fest" },
              { to: "/caesars-superdome-transportation", label: "Caesars Superdome" },
              { to: "/smoothie-king-center-transportation", label: "Smoothie King Center" },
              { to: "/house-of-blues-new-orleans-transportation", label: "House of Blues" },
              { to: "/new-orleans-bachelor-party-transportation", label: "Bachelor Party Transportation" },
              { to: "/new-orleans-birthday-party-limo-service", label: "Birthday Party Limo Service" },
              { to: "/caesars-new-orleans-casino-transportation", label: "Caesars New Orleans Casino" },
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

export default EventsPage;
