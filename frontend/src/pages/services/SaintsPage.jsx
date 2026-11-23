import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO, { buildFaqSchema } from "@/components/SEO";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/localBusinessSchema";
import { Trophy, Clock, CheckCircle, Phone, ArrowRight, MapPin, Users, Car, Calendar, Star } from "lucide-react";
import PageFaq from "@/components/PageFaq";
import { ensureFiveFaqs } from "@/lib/faqExtras";

const SAINTS_FAQS = ensureFiveFaqs([
  { q: "Do you provide transportation to Saints games at the Superdome?", a: "Yes. We run door-to-door game day service from anywhere in Greater New Orleans, with drop-off near the Caesars Superdome entrance. Your post-game pickup is scheduled in advance." },
  { q: "Can you drop our group at a tailgate spot?", a: "Absolutely. We deliver groups to Champions Square or your preferred tailgate location hours before kickoff, with SUVs and Sprinter vans for larger crews." },
  { q: "How do post-game pickups work?", a: "Your chauffeur stages at a pre-agreed pickup point and monitors the game clock. You're rolling shortly after the final whistle instead of sitting in garage traffic." },
  { q: "Do you offer season packages for Saints home games?", a: "Yes — season ticket holders can set up recurring game-day bookings at discounted rates. Call (877) 609-1919 to arrange your season schedule." },
  { q: "Can you handle playoff or prime-time games with later kickoffs?", a: "Yes. Playoff and Sunday/Monday night games carry different traffic and parking patterns than a 1 p.m. kickoff, and our chauffeurs plan the pickup and staging point around the specific game time." },
  { q: "Do you also run Pelicans game day transportation at the Smoothie King Center?", a: "Yes, with the same door-to-door and post-game pickup model. Our Pelicans game day guide has the arena-specific details." },
], { slug: "saints" });
const saintsFaqSchema = buildFaqSchema(SAINTS_FAQS);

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

const SaintsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const gameServices = [
    {
      icon: Car,
      title: "Game Day Transfers",
      description: "Luxury transportation to and from the Caesars Superdome for all Saints home games"
    },
    {
      icon: Users,
      title: "Group Transportation",
      description: "SUVs and party buses for tailgate groups of any size"
    },
    {
      icon: Calendar,
      title: "Season Packages",
      description: "Discounted rates for season ticket holders with recurring bookings"
    },
    {
      icon: MapPin,
      title: "Tailgate Drop-off",
      description: "We'll drop you at your preferred tailgate location"
    },
  ];

  const features = [
    "Door-to-door service from your home or hotel",
    "Skip the parking hassle and traffic",
    "Professional chauffeurs who know game day routes",
    "Complimentary bottled water & phone chargers",
    "Flexible pickup times before and after the game",
    "Wait service available during the game",
    "Perfect for corporate entertaining",
    "Handicap accessible vehicles available",
  ];

  const venues = [
    { 
      name: "Caesars Superdome", 
      event: "New Orleans Saints NFL Games",
      address: "1500 Sugar Bowl Dr, New Orleans, LA 70112",
      capacity: "73,000 fans",
      link: "https://www.superdome.com"
    },
    { 
      name: "Smoothie King Center", 
      event: "New Orleans Pelicans NBA Games",
      address: "1501 Dave Dixon Dr, New Orleans, LA 70113",
      capacity: "16,867 fans",
      link: "https://www.smoothiekingcenter.com"
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="Saints Game Day Limo | Skip the Superdome Parking Garage"
        description="Door-to-door Saints game day limo to the Caesars Superdome: tailgate drop-offs, post-game pickups & group vans up to 13. (877) 609-1919 to book."
        path="/services/saints-game-day"
        schema={[LOCAL_BUSINESS_SCHEMA, saintsFaqSchema]}
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-28 bg-black text-white relative overflow-hidden">
        {/* Saints black and gold accent */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 via-black to-amber-500"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="text-amber-400 text-sm tracking-wider mb-4"
              >
                WHO DAT NATION
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" 
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                New Orleans Saints Game Day Transportation
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-white/70 text-lg leading-relaxed mb-8"
              >
                Arrive at the Caesars Superdome in style. Skip the parking nightmare and traffic 
                with our premium game day limo service. Perfect for Saints fans, corporate 
                groups, and visitors experiencing the electric atmosphere of Who Dat Nation.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/contact" className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-3 rounded-xl font-bold hover:from-amber-400 hover:to-amber-500 transition-all inline-flex items-center gap-2">
                    Book Game Day Ride <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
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
                src="/images/stock/u-1706092647576.webp" 
                alt="Football players making a tackle during a game" 
                className="rounded-2xl shadow-2xl shadow-amber-500/10 border border-amber-500/20"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Venues Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-medium text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            New Orleans Sports Venues
          </motion.h2>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {venues.map((venue, index) => (
              <motion.a 
                href={venue.link}
                target="_blank"
                rel="noopener noreferrer"
                key={venue.name} 
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-black/50 border border-amber-500/20 p-8 rounded-xl hover:border-amber-500/40 transition-all block"
              >
                <motion.div
                  initial={{ rotate: -10, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Trophy className="w-10 h-10 text-amber-400 mb-4" strokeWidth={1.5} />
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-2">{venue.name}</h3>
                <p className="text-amber-400 text-sm mb-2">{venue.event}</p>
                <p className="text-white/60 text-sm mb-1">{venue.address}</p>
                <p className="text-white/40 text-sm">Capacity: {venue.capacity}</p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-medium text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Game Day Services
          </motion.h2>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {gameServices.map((service, index) => (
              <motion.div 
                key={service.title} 
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-gray-900/50 border border-amber-500/10 p-6 rounded-xl text-center hover:border-amber-500/30 transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-14 h-14 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <service.icon className="w-7 h-7 text-amber-400" />
                </motion.div>
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-white/60 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.img 
                src="/images/stock/u-1767584413129.webp" 
                alt="Aerial view of a New England football stadium at sunset" 
                className="rounded-2xl shadow-2xl shadow-amber-500/10 border border-amber-500/20"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-medium mb-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" style={{ fontFamily: "'Playfair Display', serif" }}>
                Why Saints Fans Choose MSY Limo
              </h2>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-4"
              >
                {features.map((feature, i) => (
                  <motion.div 
                    key={feature} 
                    variants={itemVariants}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/70">{feature}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Game Day Package */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900/50 border border-amber-500/20 rounded-2xl p-8 md:p-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="w-8 h-8 text-amber-400" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-semibold text-white">Game Day Packages</h3>
                <p className="text-white/60 text-sm">All-inclusive transportation for Saints fans</p>
              </div>
            </div>
            <div className="space-y-4 text-white/70">
              {[
                { package: "Standard Game Day (Sedan)", desc: "1-3 passengers", price: "From $150 round-trip" },
                { package: "Premium Game Day (SUV)", desc: "1-6 passengers", price: "From $250 round-trip" },
                { package: "Group Package (Sprinter)", desc: "7-13 passengers", price: "From $450 round-trip" },
                { package: "VIP Tailgate Package", desc: "Includes 4-hour wait time", price: "From $400" },
              ].map((item, i) => (
                <motion.div 
                  key={item.package}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`flex flex-col sm:flex-row sm:justify-between py-3 ${i < 3 ? 'border-b border-amber-500/10' : ''}`}
                >
                  <div>
                    <span className="text-white font-medium">{item.package}</span>
                    <span className="text-white/50 text-sm ml-2">({item.desc})</span>
                  </div>
                  <span className="text-amber-400 font-semibold">{item.price}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-white/40 text-sm mt-6">* Prices may vary on high-demand games. Book early for playoffs!</p>
          </motion.div>
        </div>
      </section>

      {/* SEO: game day logistics */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300" style={{ fontFamily: "'Playfair Display', serif" }}>
            Skipping the Superdome Parking Garage
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            A home Saints game floods the CBD and Superdome garages with tens of thousands of cars converging on the
            same few exits at once, and the post-game crawl out of the parking structures regularly runs 30 to 60
            minutes before a single car moves. A reserved chauffeur removes both ends of that problem — dropped off
            near the gate before kickoff, and picked up at a pre-agreed point the moment the final whistle blows,
            rather than waiting in a structure for the garage to clear.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            Tailgate groups book us for the same reason. We'll drop your group at Champions Square or a preferred
            tailgate spot hours ahead of kickoff with an SUV or Sprinter van, then stage nearby for a pickup that
            doesn't require anyone to walk to a distant parking lot after the game.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Game-day traffic and parking patterns shift for{" "}
            <Link to="/new-orleans-saints-superdome-game-day-traffic-parking-guide" className="text-amber-400 hover:text-amber-300">playoff and prime-time games</Link>, and
            the same door-to-door approach works for{" "}
            <Link to="/new-orleans-pelicans-smoothie-king-center-game-day-transportation-guide" className="text-amber-400 hover:text-amber-300">Pelicans games</Link> at
            the Smoothie King Center next door. Corporate groups entertaining clients on game day can book the same
            service through our{" "}
            <Link to="/services/corporate-transportation" className="text-amber-400 hover:text-amber-300">corporate transportation</Link> account
            for consolidated billing.
          </p>
          <p className="text-gray-300 leading-relaxed mt-4">
            Season ticket holders who book a chauffeur for every home game set up a standing arrangement once and skip re-booking for each
            Sunday — we confirm your preferred tailgate spot and pickup window for the season and simply dispatch the car on schedule. For
            a single big game, especially a rivalry matchup or a late-season game with playoff stakes, we recommend booking a few days
            ahead once the kickoff time is announced, since both tailgate drop-offs and post-game pickups fill up fastest for the games
            everyone in the city is talking about.
          </p>
        </div>
      </section>

      {/* Who Dat CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-16 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-medium mb-4 text-black" 
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Who Dat Ready to Ride?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-black/70 mb-8"
          >
            Book your Saints game day transportation and focus on cheering for the black and gold!
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/contact" className="bg-black text-amber-400 px-8 py-4 rounded-xl font-bold hover:bg-gray-900 transition-colors inline-block">
                Book Game Day Ride
              </Link>
            </motion.div>
            <motion.a 
              href="tel:+18776091919" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-black text-black px-8 py-4 rounded-xl font-bold hover:bg-black hover:text-amber-400 transition-colors inline-block"
            >
              Call (877) 609-1919
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      <PageFaq faqs={SAINTS_FAQS} />

      {/* Related game-day & venue pages */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-medium mb-8 text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>
            Superdome & Game-Day Pages
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              { to: "/caesars-superdome-transportation", label: "Caesars Superdome Transportation" },
              { to: "/smoothie-king-center-transportation", label: "Smoothie King Center" },
              { to: "/warehouse-district-cbd-limo-service", label: "Warehouse District Tailgating" },
              { to: "/services/special-events", label: "Special Events" },
              { to: "/services/hourly-charter", label: "Hourly Charter" },
              { to: "/new-orleans-saints-superdome-game-day-traffic-parking-guide", label: "Saints Game Day Traffic & Parking Guide" },
              { to: "/new-orleans-pelicans-smoothie-king-center-game-day-transportation-guide", label: "Pelicans Game Day Guide" },
              { to: "/blog/saints-playoff-prime-time-game-day-logistics", label: "Saints Playoff & Prime-Time Game Logistics" },
              { to: "/services/corporate-transportation", label: "Corporate Transportation" },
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

export default SaintsPage;
