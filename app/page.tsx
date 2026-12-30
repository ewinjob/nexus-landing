"use client";

import { useEffect, useState } from "react";
import { Unbounded } from "next/font/google";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import PageFooter from "./components/PageFooter";

const heading = Unbounded({ subsets: ["latin"] });

const buttonStyle =
  "inline-block rounded-sm bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition-all hover:rounded-lg hover:bg-white";

const platforms = [
  {
    word: "Learn",
    name: "AI Career Learning",
    who: "For students and job seekers",
    text: "A clear path from your first line of code to proof of your skills.",
    steps: [
      "Take a short skill test",
      "Learn level by level",
      "Earn certificates and build a portfolio",
    ],
    link: "#route",
    action: "See the learning route",
  },
  {
    word: "Get hired",
    name: "AI Hiring",
    who: "For candidates and employers",
    text: "Employers see verified skills and real projects, not only resumes.",
    steps: [
      "Candidates share their skills",
      "Employers post what they need",
      "AI helps match them",
    ],
    link: "https://zecpath.com",
    action: "Visit zecpath.com",
  },
  {
    word: "Build",
    name: "Startup Hub",
    who: "For first-time founders",
    text: "Support and a community while you move from idea to product.",
    steps: ["Share your idea", "Build a first version", "Improve and grow"],
    link: "https://zec-path-ai-startup-hub-frontend.vercel.app/",
    action: "Visit Startup Hub",
  },
  {
    word: "Sell",
    name: "E-Commerce (coming soon)",
    who: "For business owners",
    text: "Your own branded online store, customers and orders.",
    steps: [
      "Create your store and add products",
      "Connect your payment account",
      "Publish and take orders",
    ],
    link: "#questions",
    action: "Read common questions",
  },
];

const levels = [
  { name: "Start", text: "Tell us your goal and take a short test." },
  { name: "Basic", text: "Programming fundamentals, Git and problem solving." },
  { name: "Intermediate", text: "Frameworks, databases and APIs." },
  { name: "Advanced", text: "Architecture, CI/CD and a final project." },
  { name: "Get hired", text: "Earn certificates, work on real tickets and meet employers." },
];

const gradientBox = "bg-linear-to-br from-cyan-300/25 to-white/5";
const plainBox = "bg-white/5 hover:bg-white/10";

const features = [
  {
    name: "AI tutor",
    text: "Hints any time, so you learn to solve problems yourself.",
    style: `lg:col-span-4 ${gradientBox}`,
  },
  {
    name: "Code in the browser",
    text: "Write, run and get AI code review.",
    style: `lg:col-span-2 ${plainBox}`,
  },
  {
    name: "Regular tests",
    text: "Daily, weekly, monthly and final tests.",
    style: `lg:col-span-2 ${plainBox}`,
  },
  {
    name: "Mock interviews",
    text: "Practice technical and HR questions.",
    style: `lg:col-span-4 ${gradientBox}`,
  },
  {
    name: "Community",
    text: "Small study groups and mentor hours.",
    style: `lg:col-span-3 ${plainBox}`,
  },
  {
    name: "English and Malayalam",
    text: "Made for phones and slow internet.",
    style: `lg:col-span-3 ${plainBox}`,
  },
];

const benefits = [
  { name: "Students", text: "A clear path and proof of your skills." },
  { name: "Employers", text: "Real projects and verified skills to check." },
  { name: "Founders", text: "Support while you turn an idea into a product." },
  { name: "Business owners", text: "Your own store, customers and orders." },
];

const faqs = [
  {
    question: "Do I need to know coding?",
    answer: "You do not need any coding experience. We teach you from the very beginning.",
  },
  {
    question: "Can I use everything now?",
    answer: "Some features are ready later than others. We are adding them step by step.",
  },
  {
    question: "Will I surely get a job?",
    answer: "We cannot promise a job. We help you learn skills and show your work to employers.",
  },
  {
    question: "Who made ZecPath?",
    answer: "ZecPath is made by a company called Zecser Business LLP.",
  },
];

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const active = platforms[selected];
  const isExternal = active.link.startsWith("http");

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#07090a] font-sans text-slate-100">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-6">
        {/* Hero */}
        <section
          data-aos="fade-up"
          className="grid min-h-[calc(100vh-4.5rem)] content-center items-center gap-12 py-16 text-center lg:grid-cols-[3fr_2fr] lg:text-left"
        >
          <div>
            <h1 className={`${heading.className} text-3xl font-bold leading-snug md:text-5xl md:leading-tight`}>
              <span className="block bg-linear-to-b from-white to-slate-400 bg-clip-text text-transparent">
                Either you drive AI,
              </span>
              <span className="block text-cyan-300">or AI will drive you</span>
              <span className="mt-4 block text-xl font-normal text-slate-400 md:text-3xl">
                and decide your{" "}
                <span className="text-white underline decoration-cyan-300 decoration-4 underline-offset-8">
                  limits.
                </span>
              </span>
            </h1>
            <p className="mx-auto mt-8 max-w-md text-lg leading-8 text-slate-400 lg:mx-0">
              Take the wheel. Learn the skills and start your journey with ZecPath NEXUS.
            </p>
            <a href="#platforms" className={`mt-8 ${buttonStyle}`}>
              Take control
            </a>
          </div>
          <img
            src="/nexus-mark.jpeg"
            alt="ZecPath NEXUS logo"
            className="mx-auto size-56 rounded-3xl border border-cyan-300/30 shadow-[0_0_80px_rgba(34,211,238,0.2)] transition duration-500 hover:scale-105 md:size-80"
          />
        </section>

        {/* Platforms */}
        <section data-aos="fade-right" id="platforms" className="scroll-mt-20 border-t border-white/15 py-24">
          <h2 className={`${heading.className} text-2xl font-semibold md:text-3xl`}>
            What do you want to do?
          </h2>
          <p className="mt-4 text-slate-400">
            One place for learning, hiring, startups and online selling.
          </p>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col items-start gap-2">
              {platforms.map((platform, index) => (
                <button
                  key={platform.word}
                  onClick={() => setSelected(index)}
                  aria-pressed={index === selected}
                  className={`${heading.className} cursor-pointer rounded-full px-6 py-2 text-left text-4xl font-bold transition-all duration-300 hover:translate-x-3 hover:bg-white/10 active:scale-95 sm:text-6xl ${
                    index === selected
                      ? "translate-x-3 bg-white/5 text-white"
                      : "text-white/20 hover:text-white/60"
                  }`}
                >
                  {platform.word}
                </button>
              ))}
            </div>

            <div className="border-l-2 border-cyan-300 py-2 pl-8 lg:min-h-96">
              <p className="text-sm text-cyan-300">{active.who}</p>
              <h3 className={`${heading.className} mt-2 text-2xl font-semibold`}>{active.name}</h3>
              <p className="mt-4 text-lg text-slate-300">{active.text}</p>
              <ol className="mt-6">
                {active.steps.map((step, index) => (
                  <li key={step} className="flex gap-4 border-b border-white/10 py-3">
                    <span className="text-cyan-300">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
              <a
                href={active.link}
                target={isExternal ? "_blank" : "_self"}
                rel="noreferrer"
                className={`mt-6 ${buttonStyle}`}
              >
                {active.action}
              </a>
            </div>
          </div>
        </section>

        {/* Learning route */}
        <section data-aos="fade-up" id="route" className="scroll-mt-20 border-t border-white/15 py-24">
          <h2 className={`${heading.className} text-2xl font-semibold md:text-3xl`}>
            The learning route
          </h2>
          <p className="mt-4 text-slate-400">
            Python Full-Stack, MEAN / MERN Stack, or Data Science and AI.
          </p>
          <ol className="mt-14 grid md:grid-cols-5">
            {levels.map((level) => (
              <li
                key={level.name}
                className="relative border-l border-cyan-300/50 pb-8 pl-6 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-5 md:pt-8"
              >
                <span className="absolute -left-2 top-1 size-4 rotate-45 border-2 border-cyan-300 bg-[#07090a] md:-top-2 md:left-0" />
                <h3 className="text-lg font-semibold">{level.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{level.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section data-aos="zoom-in" className="border-t border-white/15 py-24">
          <h2 className={`${heading.className} text-center text-2xl font-semibold md:text-3xl`}>
            What you get while learning
          </h2>
          <div className="mt-12 grid gap-3 lg:grid-cols-6">
            {features.map((feature) => (
              <div
                key={feature.name}
                className={`flex min-h-44 flex-col justify-end rounded-2xl p-7 transition duration-300 hover:-translate-y-1 ${feature.style}`}
              >
                <h3 className={`${heading.className} text-lg font-semibold`}>{feature.name}</h3>
                <p className="mt-2 text-slate-400">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section data-aos="fade-left" className="border-t border-white/15 py-24">
          <h2 className={`${heading.className} text-center text-2xl font-semibold md:text-3xl`}>
            Who it helps
          </h2>
          <div className="mt-12">
            {benefits.map((benefit) => (
              <div
                key={benefit.name}
                className="group grid items-center gap-2 border-b border-white/10 px-6 py-8 transition-all duration-300 hover:rounded-2xl hover:bg-cyan-300/70 md:grid-cols-2"
              >
                <h3 className={`${heading.className} text-2xl font-bold text-white/40 transition-colors group-hover:text-slate-950 md:text-3xl`}>
                  {benefit.name}
                </h3>
                <p className="text-lg text-slate-300 group-hover:text-slate-950">{benefit.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Questions */}
        <section data-aos="fade-up" id="questions" className="scroll-mt-20 border-t border-white/15 py-24">
          <h2 className={`${heading.className} text-center text-2xl font-semibold md:text-3xl`}>
            Common questions
          </h2>
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors duration-300 ${
                    isOpen ? "border-cyan-300 bg-white/5" : "border-white/10"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-lg"
                  >
                    {faq.question}
                    <span
                      className={`text-2xl text-cyan-300 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-slate-400">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to action */}
        <section data-aos="zoom-in-up" className="mb-24 rounded-4xl bg-cyan-300/80 px-6 py-20 text-center text-slate-950">
          <h2 className={`${heading.className} text-3xl font-bold md:text-5xl`}>
            Ready to take the wheel?
          </h2>
          <p className="mt-4 text-lg">Choose your path and start today.</p>
          <a
            href="/"
            className="mt-8 inline-block rounded-full bg-slate-950 px-8 py-3 font-semibold text-white transition hover:scale-105"
          >
            Start now →
          </a>
        </section>
      </main>

      <PageFooter />
    </div>
  );
}