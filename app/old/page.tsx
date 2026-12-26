"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const HEADER_TEXT = "Building AI-integrated experiences and experiments";

function ArchiveHeading() {
  // Keep the full heading in the HTML and on the first hydration render.
  const [displayed, setDisplayed] = useState(HEADER_TEXT);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let index = 0;
    setDisplayed("");
    const interval = window.setInterval(() => {
      index++;
      if (index === HEADER_TEXT.length) finish();
      else setDisplayed(HEADER_TEXT.slice(0, index));
    }, 80);

    function stop() {
      window.clearInterval(interval);
      reducedMotion.removeEventListener("change", finish);
    }

    function finish() {
      stop();
      setDisplayed(HEADER_TEXT);
    }

    reducedMotion.addEventListener("change", finish);
    return stop;
  }, []);

  return (
    <h1 id="main_page_header" className="typewriter text-5xl md:text-6xl font-bold text-white mb-8 leading-tight" aria-label={HEADER_TEXT}>
      <span aria-hidden="true">
        {displayed}{displayed !== HEADER_TEXT && <span className="blinking-cursor">▌</span>}
      </span>
    </h1>
  );
}

export default function Home() {
  return (
    <>
      <header className="[@media(min-height:30rem)]:sticky top-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto flex flex-wrap px-[24px] py-4 flex-col md:flex-row items-center">
          <a className="flex flex-wrap justify-center items-center gap-x-3 text-white mb-3 md:mb-0 font-semibold tracking-tight" href="https://neuralbytes.net">
            <Image src="/images/neuralbytes_logo.png" alt="" width={40} height={40} className="rounded-lg" />
            <span className="text-lg">NeuralBytes</span>
          </a>
          <nav className="md:ml-auto flex flex-wrap items-center justify-center text-sm gap-x-3 gap-y-2 sm:gap-x-8">
            <a className="text-gray-400 hover:text-white transition-colors duration-200" href="/">&larr; Back</a>
            <a className="text-gray-400 hover:text-white transition-colors duration-200" href="https://intergalacticpro.neuralbytes.net">IntergalacticPro</a>
            <a className="text-gray-400 hover:text-white transition-colors duration-200" href="https://alphapredict.neuralbytes.net">AlphaPredict</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-gray-900 min-h-screen flex items-center">
          <div className="container mx-auto px-[24px] py-32">
            <div className="max-w-4xl mx-auto text-center">
              <ArchiveHeading />
              <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                We&apos;re dedicated to integrating AI into products and services to create experiences that were never possible before.
              </p>

              <div className="max-w-md mx-auto">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="bg-gray-800/50 rounded-lg p-1 flex flex-col sm:flex-row items-stretch border border-gray-700">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      disabled
                      className="min-w-0 flex-1 bg-transparent text-white px-4 py-3 outline-none placeholder-gray-500 cursor-not-allowed"
                    />
                    <button
                      type="submit"
                      disabled
                      className="bg-red-500 text-white font-medium px-6 py-3 rounded-md opacity-60 cursor-not-allowed"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="text-sm text-gray-400">Subscriptions are no longer active.</p>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-900 py-24">
          <div className="container mx-auto px-[24px]">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white mb-4">Get in Touch</h2>
                <p className="text-gray-400 text-lg">Have questions? We&apos;d love to hear from you.</p>
              </div>

              <div className="bg-gray-800/50 rounded-2xl p-6 sm:p-8 md:p-12 border border-gray-700">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                      <input
                        id="name"
                        disabled
                        name="name"
                        type="text"
                        className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                      <input
                        id="email"
                        disabled
                        name="email"
                        type="email"
                        className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                    <input
                      id="subject"
                        disabled
                      name="subject"
                      type="text"
                      className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                    <textarea
                      id="message"
                        disabled
                      name="message"
                      rows={5}
                      className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200 resize-none"
                      placeholder="Tell us what's on your mind..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled
                    className="w-full bg-red-500 text-white font-semibold py-4 rounded-lg opacity-60 cursor-not-allowed"
                  >
                    Send Message
                  </button>

                  <p className="text-sm text-gray-400 text-center mt-4">The contact form is no longer active.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-[24px] py-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex flex-wrap justify-center items-center gap-x-3 mb-6 md:mb-0">
              <Image src="/images/neuralbytes_logo.png" alt="" width={40} height={40} className="rounded-lg" />
              <span className="text-white font-semibold text-lg">NeuralBytes</span>
            </div>

            <div className="flex items-center space-x-6 mb-6 md:mb-0">
              <a href="https://www.linkedin.com/company/neuralbytes/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-500 hover:text-white transition-colors duration-200">
                <svg fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-6 h-6" viewBox="0 0 24 24">
                  <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" stroke="none" />
                </svg>
              </a>
            </div>

            <p className="text-sm text-gray-400">&copy; 2024-2025 NeuralBytes, Inc.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
