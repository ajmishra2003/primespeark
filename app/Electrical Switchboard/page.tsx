
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock,
  Flame,
  Gauge,
  Home,
  Lightbulb,
  Phone,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Electrical Switchboard Upgrades Sydney | Prime Spark Electrical",
  description:
    "Upgrade your electrical switchboard in Sydney with Prime Spark Electrical. Licensed electricians, upfront pricing and professional switchboard upgrades.",
};

const callbackLink = "https://level2.primesparkelectrical.com.au/";
const phoneNumber = "tel:+61401421541";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Improved Electrical Safety",
    description:
      "Modern switchboards with safety switches help protect your family and property.",
  },
  {
    icon: Zap,
    title: "Reliable Power Supply",
    description:
      "Reduce electrical issues and support the demands of modern appliances.",
  },
  {
    icon: Gauge,
    title: "More Capacity",
    description:
      "Make room for additional circuits, air conditioning, EV chargers and other upgrades.",
  },
  {
    icon: Lightbulb,
    title: "Modern Protection",
    description:
      "Replace outdated components with modern electrical protection equipment.",
  },
];

const warningSigns = [
  "Your switchboard still has old ceramic fuses",
  "Circuit breakers frequently trip",
  "You notice flickering lights",
  "Your switchboard feels hot or makes unusual buzzing sounds",
  "There is a burning smell or visible damage",
  "You are planning renovations or installing new appliances",
];

const services = [
  {
    icon: Zap,
    title: "Complete Switchboard Upgrades",
    description:
      "Replace outdated switchboards with modern equipment designed for your property's electrical needs.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Switch Installation",
    description:
      "Install safety switches to help protect people from electric shock.",
  },
  {
    icon: Gauge,
    title: "Circuit Breaker Replacement",
    description:
      "Replace old or faulty circuit breakers with suitable modern alternatives.",
  },
  {
    icon: Plug,
    title: "Additional Circuit Installation",
    description:
      "Add circuits to support new appliances, renovations and increased power requirements.",
  },
  {
    icon: Home,
    title: "Residential Switchboard Upgrades",
    description:
      "Switchboard solutions for houses, apartments and residential properties.",
  },
  {
    icon: Building2,
    title: "Commercial Switchboard Upgrades",
    description:
      "Electrical switchboard upgrades for commercial properties and businesses.",
  },
];

const process = [
  {
    number: "01",
    title: "Initial Assessment",
    description:
      "We assess your existing switchboard and understand your property's electrical requirements.",
  },
  {
    number: "02",
    title: "Upfront Quote",
    description:
      "We explain the recommended work and provide clear pricing before proceeding.",
  },
  {
    number: "03",
    title: "Professional Installation",
    description:
      "Our electricians complete the agreed upgrade and relevant electrical checks.",
  },
  {
    number: "04",
    title: "Testing & Handover",
    description:
      "We test the installation and explain the completed work.",
  },
];

const reasons = [
  "Licensed and insured electricians",
  "ASP Level 2 accredited",
  "Upfront pricing and clear communication",
  "Quality electrical components",
  "Professional workmanship",
  "Service across Sydney",
];

const areas = [
  "Sydney CBD",
  "Western Sydney",
  "Inner West",
  "Eastern Suburbs",
  "North Sydney",
  "South Sydney",
  "Hills District",
];

const faqs = [
  {
    question: "How do I know if my switchboard needs upgrading?",
    answer:
      "Old ceramic fuses, frequently tripping breakers, flickering lights, visible damage or a lack of safety switches can indicate that your switchboard needs professional assessment.",
  },
  {
    question: "How much does a switchboard upgrade cost in Sydney?",
    answer:
      "The cost depends on your existing switchboard, the number of circuits, the equipment required and the complexity of the installation. We provide an upfront quote after assessing your requirements.",
  },
  {
    question: "How long does a switchboard upgrade take?",
    answer:
      "Many standard upgrades can be completed within a day. The actual timeframe depends on the condition of the existing installation and the scope of work.",
  },
  {
    question: "Do I need to replace my entire switchboard?",
    answer:
      "Not always. An electrician can inspect your existing board and recommend whether a complete replacement or a smaller upgrade is appropriate.",
  },
  {
    question: "Can I upgrade my switchboard before installing an EV charger?",
    answer:
      "Yes. A switchboard assessment can help determine whether your existing electrical installation has sufficient capacity for an EV charger and any additional circuits.",
  },
  {
    question: "Do you provide switchboard upgrades across Sydney?",
    answer:
      "Yes. Prime Spark Electrical services Sydney CBD, Western Sydney, Inner West, Eastern Suburbs, North Sydney, South Sydney and the Hills District.",
  },
];

function QuoteButton({
  children = "Get a Free Quote",
}: {
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={callbackLink}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FCAA2B] px-6 py-3.5 text-sm font-bold text-[#05070C] transition hover:bg-white"
    >
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}

export default function SwitchboardUpgradesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#05070C]">
      {/* HERO */}
      <section className="relative bg-[#05070C] px-5 py-20 text-white md:px-10 md:py-28">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#007DE3]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-gray-200">
              <span className="h-2 w-2 rounded-full bg-[#FCAA2B]" />
              Sydney Switchboard Specialists
            </div>

            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Electrical Switchboard Upgrades{" "}
              <span className="text-[#007DE3]">Sydney</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
              Upgrade your old electrical switchboard with a safer, more
              reliable solution. Professional switchboard upgrades for Sydney
              homes and businesses.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <QuoteButton />
              <a
                href={phoneNumber}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-bold text-white transition hover:bg-white hover:text-[#05070C]"
              >
                <Phone size={18} />
                0401 421 541
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-[#FCAA2B]" size={18} />
                Licensed & Insured
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-[#FCAA2B]" size={18} />
                ASP Level 2 Accredited
              </span>
            </div>
          </div>

          {/* Switchboard illustration */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rounded-3xl bg-[#007DE3]/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white/15 bg-[#111923] p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                    Prime Spark Electrical
                  </p>
                  <h2 className="mt-2 text-xl font-bold">
                    Modern Switchboard
                  </h2>
                </div>
                <div className="rounded-xl bg-[#007DE3]/20 p-3 text-[#007DE3]">
                  <Zap size={28} />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080D14] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                    Circuit Protection
                  </span>
                  <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                    Modern System
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-white/10 bg-[#1A2634] p-3"
                    >
                      <div className="mx-auto h-10 w-5 rounded-sm border border-gray-500 bg-gray-300">
                        <div className="mx-auto mt-2 h-4 w-2 rounded-sm bg-[#007DE3]" />
                      </div>
                      <div className="mx-auto mt-3 h-1.5 w-8 rounded-full bg-gray-600" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#007DE3]/10 p-3">
                    <ShieldCheck className="text-[#007DE3]" size={22} />
                    <p className="mt-2 text-xs font-semibold text-gray-200">
                      Safety Protection
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#FCAA2B]/10 p-3">
                    <Gauge className="text-[#FCAA2B]" size={22} />
                    <p className="mt-2 text-xs font-semibold text-gray-200">
                      Circuit Control
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-sm text-gray-400">
                Safer power starts with the right switchboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-[#007DE3] px-5 py-6 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { icon: ShieldCheck, text: "Licensed & Insured" },
            { icon: Award, text: "10+ Years Experience" },
            { icon: BadgeCheck, text: "ASP Level 2 Accredited" },
            { icon: Clock, text: "Professional Service" },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center justify-center gap-3 text-center"
            >
              <item.icon size={24} className="shrink-0" />
              <span className="text-sm font-bold md:text-base">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO / BENEFITS */}
      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Why Upgrade?
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Is Your Electrical Switchboard Ready for Modern Living?
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Older switchboards may not be designed to handle the electrical
              demands of modern homes and businesses. Upgrading your
              switchboard can improve electrical safety and help your property
              handle todays power requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-[#007DE3] hover:shadow-xl"
              >
                <div className="inline-flex rounded-xl bg-[#007DE3]/10 p-4 text-[#007DE3]">
                  <item.icon size={28} />
                </div>
                <h3 className="mt-6 text-lg font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WARNING SIGNS */}
      <section className="bg-gray-50 px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Warning Signs
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Signs Your Switchboard May Need an Upgrade
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Your switchboard plays an important role in protecting your
              electrical installation. If you notice any of these warning
              signs, arrange an inspection by a licensed electrician.
            </p>

            <div className="mt-8 space-y-4">
              {warningSigns.map((sign) => (
                <div key={sign} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-[#007DE3]"
                    size={20}
                  />
                  <p className="text-gray-700">{sign}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#05070C] p-8 text-white md:p-12">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FCAA2B]/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex rounded-2xl bg-[#FCAA2B]/15 p-4 text-[#FCAA2B]">
                <Flame size={34} />
              </div>
              <h3 className="mt-7 text-2xl font-extrabold">
                Noticed a Burning Smell?
              </h3>
              <p className="mt-4 leading-8 text-gray-300">
                A burning smell, smoke, unusual heat or visible damage around
                your switchboard can indicate a serious electrical problem.
                Do not touch or attempt to repair the switchboard. Keep clear
                and arrange urgent professional assessment. If there is fire
                or immediate danger, contact emergency services.
              </p>
              <a
                href={phoneNumber}
                className="mt-8 inline-flex items-center gap-2 font-bold text-[#FCAA2B] hover:text-white"
              >
                <Phone size={18} />
                Call 0401 421 541
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Our Services
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Complete Switchboard Upgrade Services in Sydney
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              From replacing outdated switchboards to installing modern
              electrical protection, we provide solutions tailored to your
              propertys requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-gray-200 p-7 transition hover:border-[#007DE3] hover:shadow-lg"
              >
                <div className="inline-flex rounded-xl bg-[#007DE3]/10 p-4 text-[#007DE3]">
                  <service.icon size={28} />
                </div>
                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEVEL 2 */}
      <section className="bg-[#05070C] px-5 py-20 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#FCAA2B]">
              Accredited Electrical Services
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              ASP Level 2 Electricians in Sydney
            </h2>
            <p className="mt-5 leading-8 text-gray-300">
              Some electrical upgrades require the services of an accredited
              Level 2 electrician. Prime Spark Electrical can assist with
              relevant electrical work and service requirements, depending on
              the property and scope of the job.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Professional electrical assessment",
                "Relevant service and connection work",
                "Electrical upgrades for residential properties",
                "Clear communication throughout the job",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#FCAA2B]" size={20} />
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-9">
              <QuoteButton>Speak to Our Team</QuoteButton>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#007DE3]">
              <Award size={34} />
            </div>
            <h3 className="mt-7 text-2xl font-bold">
              Qualified. Experienced. Professional.
            </h3>
            <p className="mt-4 leading-8 text-gray-300">
              Get support from an electrical team focused on safe,
              professional workmanship and solutions suited to your property.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/5 p-5">
                <ShieldCheck className="text-[#FCAA2B]" size={26} />
                <p className="mt-3 font-bold">Licensed & Insured</p>
              </div>
              <div className="rounded-xl bg-white/5 p-5">
                <BadgeCheck className="text-[#FCAA2B]" size={26} />
                <p className="mt-3 font-bold">Level 2 Accredited</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-gray-50 px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Pricing Guide
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Switchboard Upgrade Costs in Sydney
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Every property is different. The final price depends on the
              existing installation, equipment and work required.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8">
              <h3 className="text-xl font-bold">Standard Upgrade</h3>
              <p className="mt-4 text-4xl font-extrabold text-[#007DE3]">
                $800–$1,900
              </p>
              <p className="mt-3 text-sm text-gray-500">
                Indicative price range
              </p>
              <p className="mt-6 leading-7 text-gray-600">
                For suitable standard switchboard replacement and upgrade
                requirements.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#007DE3] bg-white p-8">
              <h3 className="text-xl font-bold">More Complex Upgrade</h3>
              <p className="mt-4 text-4xl font-extrabold text-[#007DE3]">
                $2,000–$4,000
              </p>
              <p className="mt-3 text-sm text-gray-500">
                Indicative price range
              </p>
              <p className="mt-6 leading-7 text-gray-600">
                For installations that require additional work, equipment or
                more complex electrical modifications.
              </p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-gray-500">
            Prices are indicative only and are not a fixed quote. Actual costs
            depend on site conditions and the scope of work. Final pricing
            should be confirmed following an inspection.
          </p>
          <div className="mt-9 text-center">
            <QuoteButton>Request an Upfront Quote</QuoteButton>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Our Process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Our Switchboard Upgrade Process
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div key={step.number} className="relative">
                <span className="text-5xl font-black text-[#007DE3]/20">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              Why Prime Spark?
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Why Choose Prime Spark Electrical?
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              We focus on professional electrical services, clear
              communication and quality workmanship. Our team works to
              understand your requirements and recommend a suitable solution.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-5"
              >
                <CheckCircle2
                  className="shrink-0 text-[#007DE3]"
                  size={22}
                />
                <span className="font-semibold">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold uppercase tracking-widest text-[#007DE3]">
            Where We Work
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Switchboard Upgrades Across Sydney
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            We provide electrical switchboard upgrade services across Sydney
            and surrounding suburbs.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-gray-200 bg-gray-50 px-6 py-3 text-sm font-semibold transition hover:border-[#007DE3] hover:bg-[#007DE3] hover:text-white"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 px-5 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-[#007DE3]">
              FAQs
            </p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {faq.question}
                  <span className="text-2xl text-[#007DE3] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#05070C] px-5 py-20 text-center text-white md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="font-bold uppercase tracking-widest text-[#FCAA2B]">
            Get Started Today
          </p>
          <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">
            Ready to Upgrade Your Electrical Switchboard?
          </h2>
          <p className="mt-6 leading-8 text-gray-300">
            Get in touch with Prime Spark Electrical to discuss your
            switchboard upgrade requirements and arrange a quote.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <QuoteButton>Request a Free Quote</QuoteButton>
            <a
              href={phoneNumber}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 font-bold transition hover:bg-white hover:text-[#05070C]"
            >
              <Phone size={18} />
              0401 421 541
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
