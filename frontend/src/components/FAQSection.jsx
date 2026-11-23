import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const faqData = [
  {
    id: "faq-0",
    question: "How early should I reserve my ride?",
    answer: "Reserving a day ahead is the safe plan, and earlier still for pre-dawn flights out of MSY, festival weekends, Mardi Gras and cruise embarkation days, when our vehicles fill up first. We take same-day requests whenever a car is free. Our phone line at (877) 609-1919 is staffed 24/7."
  },
  {
    id: "faq-1",
    question: "How do I book MSY airport car service?",
    answer: "Reserve online or phone (877) 609-1919, where dispatch picks up around the clock. Give us your flight number when you book. From there we watch the flight and hold your complimentary wait time at Louis Armstrong New Orleans International."
  },
  {
    id: "faq-2",
    question: "What makes MSY Limo different from a taxi or rideshare?",
    answer: "Your price is flat and set when you book, with no surge, and your chauffeur is reserved for you instead of pulled from a queue. MSY Limo Service is a Licensed & Insured Louisiana Carrier running late-model, commercially insured vehicles. Every ride is handled by a background-checked, professionally trained chauffeur."
  },
  {
    id: "faq-3",
    question: "What areas do you serve around New Orleans?",
    answer: "We cover all of Greater New Orleans, from the French Quarter, the CBD and downtown to Metairie, Kenner, Gretna and the rest of the West Bank. North and east of the city we serve Slidell, Mandeville, Covington and Hammond. Longer transfers to Baton Rouge and the Gulf Coast are available as well."
  },
  {
    id: "faq-4",
    question: "What happens if my flight into MSY is delayed?",
    answer: "You don't have to do anything. Dispatch watches every inbound flight into MSY and shifts your pickup to the real landing time. Domestic arrivals include 45 minutes of free waiting and international arrivals include 60."
  },
  {
    id: "faq-5",
    question: "Which vehicles are best for weddings or group nights out?",
    answer: "A stretch limousine carries the bridal party together in classic style. For family outings and group celebrations around New Orleans, the Lincoln Navigator seats six and the Mercedes Sprinter van seats up to 13."
  },
  {
    id: "faq-6",
    question: "Are there hidden charges or taxes on top of my quote?",
    answer: "No. Taxes and fees are already built into the flat rate you confirm when you book. Traffic on I-10, a big event downtown or a late-night pickup won't change that price."
  },
  {
    id: "faq-7",
    question: "What is your cancellation policy?",
    answer: "Sedan and SUV rides can be called off at no cost up to three hours ahead. Sprinter vans, limousines and special-event bookings such as weddings, proms, festivals and group outings need 12 hours' notice to cancel free. A fee may apply after those cutoffs."
  },
  {
    id: "faq-8",
    question: "Do you provide corporate car service at MSY airport?",
    answer: "Yes. Corporate accounts come with priority booking, one consolidated monthly invoice and meet-and-greet for clients arriving at MSY. Hourly charters cover roadshows and multi-stop days around the CBD and beyond."
  }
];

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div 
      className="border-b border-amber-500/20"
      data-testid={faq.id}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-medium text-amber-500 pr-4">{faq.question}</span>
        <ChevronDown 
          className={`w-5 h-5 text-amber-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
      >
        <p className="text-white/70 leading-relaxed">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openId, setOpenId] = useState(null);

  const handleClick = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-black" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-medium tracking-tight mb-4 text-amber-500"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/70"
          >
            MSY Airport Car Service & Chauffeur Questions
          </motion.p>
        </div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {faqData.map((faq) => (
            <FAQItem 
              key={faq.id} 
              faq={faq} 
              isOpen={openId === faq.id}
              onClick={() => handleClick(faq.id)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
