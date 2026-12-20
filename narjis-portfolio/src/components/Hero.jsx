import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react'

/**
 * To replace the editorial monogram frame with your own photograph:
 * 1. Place your portrait file inside `src/assets/images/` (e.g., `portrait.jpg`).
 * 2. Import it below:
 *      import portraitImg from '../assets/images/portrait.jpg'
 * 3. Pass it as `const PORTRAIT_SRC = portraitImg` (or place it in `public/portrait.jpg`
 *    and set `const PORTRAIT_SRC = '/portrait.jpg'`).
 */
const PORTRAIT_SRC = null

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40"
    >
      {/* Subtle warm editorial background accent */}
      <div
        className="pointer-events-none absolute right-[-8%] top-[-6%] h-[420px] w-[420px] rounded-full bg-[#F1EEE6] opacity-90 blur-3xl sm:h-[560px] sm:w-[560px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-10%] top-[45%] h-[280px] w-[280px] rounded-full bg-[#899B82]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#C98F78]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#77766F]">
                Hello, I&apos;m Narjis Tabbassum
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.14)}
              className="mt-6 font-serif text-[clamp(2.5rem,5.4vw,4.65rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#292B27]"
            >
              Building{' '}
              <span className="italic text-[#6E8068]">thoughtful technology</span>{' '}
              for real-world problems.
            </motion.h1>

            <motion.p
              {...fadeUp(0.24)}
              className="mt-7 max-w-xl text-[16.5px] leading-[1.72] text-[#77766F] sm:text-[17.5px]"
            >
              I&apos;m an Artificial Intelligence &amp; Machine Learning undergraduate
              who enjoys exploring ideas, building digital experiences and turning
              real-world problems into practical technology-driven solutions.
            </motion.p>

            <motion.p
              {...fadeUp(0.32)}
              className="mt-5 text-[13px] font-medium tracking-[0.06em] text-[#292B27]/80"
            >
              Interested in AI/ML <span className="mx-1.5 text-[#C98F78]">·</span>{' '}
              Full-Stack Development <span className="mx-1.5 text-[#C98F78]">·</span>{' '}
              Product Thinking <span className="mx-1.5 text-[#C98F78]">·</span> UI/UX
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              {...fadeUp(0.4)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#292B27] px-7 py-3.5 text-[14px] font-medium text-[#FAF8F3] shadow-[0_6px_18px_rgba(41,43,39,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6E8068]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#292B27]/18 bg-[#FFFFFF]/80 px-7 py-3.5 text-[14px] font-medium text-[#292B27] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C98F78] hover:text-[#292B27]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 text-[#C98F78]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              {...fadeUp(0.48)}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[#77766F]"
            >
              <a
                href="https://github.com/NarjisT"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#292B27]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span className="text-[#D9CDBB]" aria-hidden="true">|</span>
              <a
                href="https://www.linkedin.com/in/narjis-tabbassum/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#292B27]"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="text-[#D9CDBB]" aria-hidden="true">|</span>
              <a
                href="mailto:narjis.tabb@gmail.com"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#292B27]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Visual Composition */}
          <div className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[420px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Subtle offset cream shape behind frame */}
              <div
                className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] rounded-tl-[7rem] border border-[#D9CDBB]/80 bg-[#F1EEE6]"
                aria-hidden="true"
              />

              {/* Subtle abstract sage arc */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -left-7 top-16 h-16 w-16 rounded-full border border-[#899B82]/50 bg-[#899B82]/10"
                aria-hidden="true"
              />

              {/* Decorative vertical editorial caption */}
              <span
                className="pointer-events-none absolute -right-7 top-1/2 hidden -translate-y-1/2 rotate-90 origin-center whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.28em] text-[#77766F]/70 sm:block"
                aria-hidden="true"
              >
                Bengaluru · AI &amp; ML · 2024–2028
              </span>

              {/* Main Portrait Container (Replace PORTRAIT_SRC above to display your photo) */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] rounded-tl-[7rem] border border-[#E8E3D9] bg-[#FFFFFF] shadow-[0_20px_50px_rgba(41,43,39,0.06)]">
                {PORTRAIT_SRC ? (
                  <img
                    src={PORTRAIT_SRC}
                    alt="Portrait of Narjis Tabbassum"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="paper-texture relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#FAF8F3] via-[#F4F0E7] to-[#EDE7DA] p-8">
                    {/* Top editorial detail */}
                    <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#77766F]">
                      <span>Portfolio</span>
                      <span>Ed. 2026</span>
                    </div>

                    {/* Central refined geometric & typographic monogram composition */}
                    <div className="relative flex items-center justify-center">
                      {/* Soft orbital rings inspired by technology & craft */}
                      <svg
                        viewBox="0 0 260 260"
                        className="h-[220px] w-[220px] text-[#899B82]/45 sm:h-[245px] sm:w-[245px]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="130"
                          cy="130"
                          r="112"
                          stroke="#D9CDBB"
                          strokeWidth="1"
                        />
                        <circle
                          cx="130"
                          cy="130"
                          r="86"
                          stroke="currentColor"
                          strokeWidth="1"
                          strokeDasharray="4 6"
                        />
                        <path
                          d="M42 162 C 88 92, 172 92, 218 162"
                          stroke="#C98F78"
                          strokeWidth="1.2"
                          strokeOpacity="0.65"
                        />
                        <path
                          d="M66 130 Q 130 46 194 130"
                          stroke="#899B82"
                          strokeWidth="1"
                          strokeOpacity="0.55"
                        />
                        {/* Minimal node dots */}
                        <circle cx="130" cy="18" r="3.5" fill="#C98F78" />
                        <circle cx="216" cy="130" r="3" fill="#899B82" />
                        <circle cx="62" cy="182" r="2.5" fill="#292B27" fillOpacity="0.45" />
                        <circle cx="192" cy="70" r="2" fill="#292B27" fillOpacity="0.35" />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-serif text-[72px] font-normal italic leading-none tracking-[-0.04em] text-[#292B27] sm:text-[80px]">
                          NT
                        </span>
                        <span className="mt-3 h-px w-10 bg-[#C98F78]" aria-hidden="true" />
                        <span className="mt-3 text-[10.5px] uppercase tracking-[0.22em] text-[#77766F]">
                          Portrait Placeholder
                        </span>
                      </div>
                    </div>

                    {/* Bottom replacement guidance kept tasteful */}
                    <div className="w-full border-t border-[#E8E3D9] pt-4 text-center">
                      <p className="text-[11.5px] leading-relaxed text-[#77766F]">
                        Easy to swap with your own photo in{' '}
                        <code className="rounded bg-[#FFFFFF]/80 px-1.5 py-0.5 text-[10.5px] text-[#292B27]">
                          Hero.jsx
                        </code>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Editorial Note Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative -mt-6 ml-4 mr-4 sm:absolute sm:-bottom-5 sm:-left-10 sm:m-0 sm:max-w-[260px]"
              >
                <div className="flex items-start gap-3 rounded-2xl border border-[#E8E3D9] bg-[#FFFFFF] p-4 shadow-[0_14px_34px_rgba(41,43,39,0.08)]">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#899B82]/15 text-[#6E8068]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766F]">
                      Right Now
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-snug text-[#292B27]">
                      Currently exploring AI-powered applications.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Small terracotta accent dot */}
              <div
                className="pointer-events-none absolute -bottom-3 right-8 hidden h-3 w-3 rounded-full bg-[#C98F78] sm:block"
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
