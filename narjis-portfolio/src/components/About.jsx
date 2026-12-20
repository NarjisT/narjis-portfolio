import { Calendar, GraduationCap, MapPin, Award } from 'lucide-react'
import { Reveal, SectionLabel } from './Reveal'

const facts = [
  {
    label: 'College',
    value: 'Dayananda Sagar College of Engineering',
    icon: GraduationCap,
  },
  {
    label: 'Degree',
    value: 'B.E. Artificial Intelligence & Machine Learning',
    icon: Award,
  },
  {
    label: 'Duration',
    value: '2024–2028',
    icon: Calendar,
  },
  {
    label: 'CGPA',
    value: '8.67',
    highlight: true,
    icon: Award,
  },
  {
    label: 'Location',
    value: 'Bengaluru, India',
    icon: MapPin,
  },
]

const journeySteps = [
  {
    year: '2024',
    title: 'Began B.E. in AI & ML',
    detail: 'Joined DSCE & OSCode community',
  },
  {
    year: '2025',
    title: 'Building & Leading',
    detail: 'Full-stack apps, ML prototypes & Anokhya 3.0',
  },
  {
    year: '2026',
    title: 'Exploring Impact',
    detail: 'Computer vision, AI tools & collaborative research',
  },
  {
    year: '2028',
    title: 'Expected Graduation',
    detail: 'Ready to contribute at scale',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="relative border-y border-[#E8E3D9]/80 bg-[#F1EEE6]/60 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Narrative Story */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>About</SectionLabel>
              <h2 className="mt-5 font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
                A little <span className="italic text-[#C98F78]">about me.</span>
              </h2>
              <p className="mt-4 text-[13.5px] font-medium leading-relaxed tracking-[0.04em] text-[#6E8068]">
                AI &amp; ML Undergraduate{' '}
                <span className="mx-1.5 text-[#C98F78]">|</span> Aspiring
                Developer <span className="mx-1.5 text-[#C98F78]">|</span>{' '}
                Exploring AI, Full-Stack Development &amp; Product Design.
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-8 space-y-5 text-[16px] leading-[1.82] text-[#292B27]/85 sm:text-[16.5px]"
            >
              <p>
                I&apos;m an Artificial Intelligence and Machine Learning
                undergraduate at Dayananda Sagar College of Engineering,
                Bangalore.
              </p>
              <p>
                I enjoy exploring the intersection of artificial intelligence,
                full-stack development, UI/UX design and product development.
              </p>
              <p>
                I love experimenting with new ideas, building practical
                applications and exploring how technology can solve real-world
                problems.
              </p>
              <p>
                Beyond development, I enjoy creative activities, collaborating
                with people, organizing events and taking on responsibilities
                that involve communication, coordination and teamwork.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <blockquote className="mt-9 border-l-2 border-[#899B82] pl-5 font-serif text-[21px] italic leading-relaxed text-[#292B27] sm:text-[23px]">
                &ldquo;I believe technology becomes meaningful when it solves
                problems that matter.&rdquo;
              </blockquote>
            </Reveal>

            {/* Minimal horizontal editorial journey strip */}
            <Reveal delay={0.24} className="mt-12">
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#77766F]">
                Academic Arc · 2024–2028
              </p>
              <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-4">
                <div
                  className="pointer-events-none absolute left-0 right-0 top-[9px] hidden h-px bg-[#D9CDBB] sm:block"
                  aria-hidden="true"
                />
                {journeySteps.map((step, i) => (
                  <div key={step.year} className="relative">
                    <span
                      className={`relative z-10 mb-3 block h-[18px] w-[18px] rounded-full border-2 border-[#F1EEE6] ${
                        i === 2
                          ? 'bg-[#C98F78]'
                          : i === 3
                            ? 'border-[#899B82] bg-[#FAF8F3]'
                            : 'bg-[#899B82]'
                      }`}
                      aria-hidden="true"
                    />
                    <p className="font-serif text-[18px] font-medium text-[#292B27]">
                      {step.year}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[#292B27]/90">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[12px] leading-snug text-[#77766F]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: Information Panel */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <div className="overflow-hidden rounded-3xl border border-[#E8E3D9] bg-[#FFFFFF] shadow-[0_14px_40px_rgba(41,43,39,0.04)]">
                {/* Panel header with subtle botanical geometric motif */}
                <div className="flex items-center justify-between border-b border-[#E8E3D9] bg-[#FAF8F3] px-7 py-5">
                  <div>
                    <p className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#77766F]">
                      Academic Snapshot
                    </p>
                    <p className="mt-0.5 font-serif text-[19px] text-[#292B27]">
                      Narjis Tabbassum
                    </p>
                  </div>
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="22" cy="22" r="20" stroke="#E8E3D9" strokeWidth="1" />
                    <path
                      d="M22 10C22 10 14 17 14 24C14 28.4 17.6 32 22 32C26.4 32 30 28.4 30 24C30 17 22 10 22 10Z"
                      fill="#899B82"
                      fillOpacity="0.18"
                      stroke="#899B82"
                      strokeWidth="1.2"
                    />
                    <path d="M22 14V32" stroke="#899B82" strokeWidth="1.1" />
                    <circle cx="22" cy="22" r="2" fill="#C98F78" />
                  </svg>
                </div>

                {/* Fact rows */}
                <dl className="divide-y divide-[#E8E3D9]/80 px-7 py-2">
                  {facts.map((fact) => {
                    const Icon = fact.icon
                    return (
                      <div
                        key={fact.label}
                        className="flex items-start justify-between gap-4 py-5"
                      >
                        <div className="min-w-0">
                          <dt className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#77766F]">
                            {fact.label}
                          </dt>
                          <dd
                            className={`mt-1.5 leading-snug text-[#292B27] ${
                              fact.highlight
                                ? 'font-serif text-[28px] font-medium text-[#6E8068]'
                                : 'text-[15px] font-medium'
                            }`}
                          >
                            {fact.value}
                          </dd>
                        </div>
                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1EEE6] text-[#77766F]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    )
                  })}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
