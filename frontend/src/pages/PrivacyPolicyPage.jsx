import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/localBusinessSchema";

const BUSINESS = "MSY Limo Service";
const SITE = "https://msylimoservice.com";
const TITLE = "Privacy Policy & SMS Terms | MSY Limo Service";
const DESCRIPTION =
  "MSY Limo Service Privacy Policy & SMS Terms: what we collect, how we use it, and SMS opt-in/opt-out. Mobile opt-in data is never shared for marketing.";
const PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE}/privacy-policy`,
  isPartOf: { "@type": "WebSite", url: SITE },
};

const linkClass = "text-amber-400 underline hover:text-amber-300";

const H2 = ({ children }) => (
  <h2
    className="text-3xl font-medium mt-12 mb-6 text-amber-500"
    style={{ fontFamily: "'Playfair Display', serif" }}
  >
    {children}
  </h2>
);
const H3 = ({ children }) => <h3 className="text-xl font-semibold text-white mt-8 mb-3">{children}</h3>;
const P = ({ children }) => <p className="text-white/70 leading-relaxed mb-4">{children}</p>;
const UL = ({ items }) => (
  <ul className="list-disc pl-6 space-y-2 text-white/70 leading-relaxed mb-4">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const BookingLink = () => (
  <Link to="/booking" className={linkClass}>
    {SITE}/booking
  </Link>
);
const ContactLink = () => (
  <Link to="/contact" className={linkClass}>
    {SITE}/contact
  </Link>
);

const PrivacyPolicyPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title={TITLE}
        description={DESCRIPTION}
        path="/privacy-policy"
        schema={[LOCAL_BUSINESS_SCHEMA, PAGE_SCHEMA]}
      />
      <Navigation />

      <section className="pt-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
          <p className="text-amber-400 text-sm tracking-wider mb-4">LEGAL</p>
          <h1
            className="text-4xl md:text-5xl font-medium mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Privacy Policy &amp; SMS Terms and Conditions
          </h1>
          <p className="text-white/60 text-sm">Effective date: November 26, 2026</p>
        </div>
      </section>

      <section className="pb-20 bg-black">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <H2>Privacy Policy</H2>

          <H3>Information We Collect</H3>
          <P>{BUSINESS} may collect the following information from customers:</P>
          <UL
            items={[
              "Name",
              "Phone number",
              "Email address",
              "Billing information",
              "Reservation and trip details, such as pickup and drop-off locations, dates, times, flight numbers and passenger counts",
              "Information submitted through phone calls, forms, emails, or customer interactions",
            ]}
          />

          <H3>How We Use Your Information</H3>
          <P>We use your information to:</P>
          <UL
            items={[
              "Provide chauffeured transportation and customer support",
              "Schedule and confirm reservations and pickup times",
              "Track flights and adjust airport pickups for delays",
              "Send trip confirmations, driver and vehicle details, and service updates",
              "Process bookings, payments and billing inquiries",
              "Respond to customer requests",
              "Send SMS communications when consent has been provided",
            ]}
          />

          <H3>How We Share Your Information</H3>
          <P>
            We do not sell, rent, or share personal information with third parties for marketing
            purposes.
          </P>
          <P>
            We may share information with service providers who assist us in operating our business
            and delivering services. These providers are required to protect your information and
            use it only for authorized business purposes.
          </P>

          <H3>SMS Consent</H3>
          <P>
            Customers may provide consent to receive SMS messages by submitting the reservation form
            on our website at <BookingLink />.
          </P>
          <P>
            <strong className="text-white">
              Mobile opt-in information and SMS consent data will never be sold, rented, or shared
              with any third parties or affiliates for marketing or promotional purposes.
            </strong>{" "}
            This includes your phone number and the fact that you opted in. No mobile information is
            shared with third parties for their own marketing.
          </P>
          <P>
            Phone numbers collected for SMS communications are used solely by {BUSINESS} for the
            purposes for which consent was provided (such as reservation updates and customer care).
          </P>

          <H2>SMS Terms and Conditions</H2>

          <H3>Types of Messages You May Receive</H3>
          <P>By providing consent, you may receive SMS messages related to:</P>
          <UL
            items={[
              "Reservation and trip confirmations",
              "Pickup time reminders",
              "Driver and vehicle details for your trip",
              "Flight-delay and schedule updates",
              "Booking and payment notifications",
              "Customer care follow-ups",
            ]}
          />

          <H3>Message Frequency</H3>
          <P>
            Message frequency varies with your reservations and your interactions with {BUSINESS}.
          </P>

          <H3>Message and Data Rates</H3>
          <P>
            Message and data rates may apply. Charges are determined by your mobile carrier and
            service plan.
          </P>

          <H3>Opt-In Method</H3>
          <P>
            Customers opt in to receive SMS messages by checking the SMS consent box on the
            reservation form on our website (<BookingLink />), or by providing verbal consent during
            a phone call or in-person conversation with a {BUSINESS} representative.
          </P>
          <P>At the time consent is obtained, customers are informed that:</P>
          <UL
            items={[
              "Message frequency may vary.",
              "Message and data rates may apply.",
              "Reply STOP to unsubscribe.",
              "Reply HELP for assistance.",
            ]}
          />

          <H3>Opt-Out</H3>
          <P>You may opt out of SMS communications at any time by replying STOP to any message.</P>
          <P>
            After opting out, you will receive a confirmation message and no further SMS messages
            will be sent unless you provide new consent or reply START to re-subscribe.
          </P>

          <H3>Help</H3>
          <P>
            For assistance, reply HELP to any SMS message, call{" "}
            <a href="tel:+18776091919" className={linkClass}>
              (877) 609-1919
            </a>
            , or contact us through our website: <ContactLink />.
          </P>

          <H3>Standard Messaging Disclosures</H3>
          <UL
            items={[
              "Message frequency may vary.",
              "Message and data rates may apply.",
              "To opt out at any time, text STOP.",
              `For assistance, text HELP or visit ${SITE}/contact.`,
              "SMS consent is not shared with third parties or affiliates for marketing purposes.",
            ]}
          />

          <H3>Contact Information</H3>
          <P>
            {BUSINESS}
            <br />
            9836 Lyon Ave, Laurel, MD 20723
            <br />
            Phone:{" "}
            <a href="tel:+18776091919" className={linkClass}>
              (877) 609-1919
            </a>
            <br />
            Email:{" "}
            <a href="mailto:info@msylimoservice.com" className={linkClass}>
              info@msylimoservice.com
            </a>
            <br />
            Website:{" "}
            <a href={SITE} className={linkClass}>
              {SITE}
            </a>
          </P>

          <H3>Policy Links</H3>
          <P>
            Visit{" "}
            <Link to="/privacy-policy" className={linkClass}>
              {SITE}/privacy-policy
            </Link>{" "}
            for our Privacy Policy and SMS Terms and Conditions.
          </P>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
