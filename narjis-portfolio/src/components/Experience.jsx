import { Reveal, SectionLabel } from './Reveal'

const experiences = [
  {
    id: 'anokhya',
    period: 'Campus Event',
    role: 'Anokhya 3.0 — DSCE',
    tag: 'Event Organizing & Coordination',
    accent: 'sage',
    summary:
      'Event organizing and coordination experience spanning technical, gaming, and campus activities, alongside involvement in sponsorship and event-footfall planning.',
    details: [
      'AI Picture to Prompt',
      'BGMI',
      'Valorant',
      'Outdoor Treasure Hunt',
    ],
    note: 'Estimated event attendance: 500–1,000.',
  },
  {
    id: 'pr-operations',
    period: 'Leadership',
    role: 'Team Public Relations & Operations',
    tag: 'Position of Responsibility',
    accent: 'terracotta',
    summary:
      'Contributed within Team Public Relations & Operations, applying communication, coordination, and organizational skills in collaborative team and event settings.',
    details: [
      'Communication',
      'Public Relations',
      'Team Coordination',
      'Operational Planning',
      'Leadership',
      'Collaboration',
      'Event Coordination',
      'Problem-Solving',
    ],
  },
  {
    id: 'research',
    period: '27 Sep – 6 Dec',
    role: 'Research Coordination',
    tag: 'Progress Tracking',
    accent: 'sage',
    summary:
      'Coordinated research progress tracking across student teams examining limitations of large language models and proposed solutions.',
    metrics: [
      { value: '31', label: 'Teams' },
      { value: '62', label: 'Students' },
    ],
    note: 'Research topic: "Demerits of LLM Model and its Solution"',
  },
  {
    id: 'codezero',
    period: 'Community',
    role: 'CodeZero',
    tag: 'Member',
    accent: 'terracotta',
    summary:
      'Member of CodeZero, engaging in a peer community centered around coding culture and problem solving.',
  },
  {
    id: 'mudita',
    period: 'DSCE',
    role: 'Team Mudita',
    tag: 'Social Responsibility Cell',
    accent: 'sage',
    summary:
      'Member of Team Mudita, the Social Responsibility Cell at Dayananda Sagar College of Engineering.',
  },
  {
    id: 'oscode',
    period: '2024–Present',
    role: 'OSCode',
    tag: 'Member',
    accent: 'beige',
    summary:
      'Member since 2024, engaging with peers interested in open-source learning, collaborative building, and technical growth.',
  },
]

const dotColor = {
  sage: 'bg-[#899B82]',
  terracotta: 'bg-[#C98F78]',
  beige: 'bg-[#D9CDBB]',
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel>Leadership &amp; Responsibilities</SectionLabel>
              <h2 className="mt-5 font-serif text-[clamp(2.1rem,4vw,3.2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
                Beyond the{' '}
                <span className="italic text-[#6E8068]">screen.</span>
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-[#77766F]">
                Organizing campus events, supporting public relations and
                operations, participating in student communities, and
                coordinating collaborative research have shaped how I work with
                people as much as how I write code.
              </p>

              {/* Subtle decorative vertical flourish */}
              <div className="mt-10 hidden items-center gap-3 lg:flex">
                <span className="h-2 w-2 rounded-full bg-[#899B82]" aria-hidden="true" />
                <span className="h-px w-12 bg-[#E8E3D9]" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#77766F]">
                  DSCE · Bengaluru
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8">
            <div className="relative space-y-6 pl-7 sm:pl-9">
              {/* Vertical hairline */}
              <div
                className="pointer-events-none absolute bottom-4 left-[7px] top-4 w-px bg-[#E8E3D9] sm:left-[9px]"
                aria-hidden="true"
              />

              {experiences.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.06}>
                  <article className="relative rounded-2xl border border-[#E8E3D9] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#D9CDBB] hover:shadow-[0_14px_34px_rgba(41,43,39,0.05)] sm:p-7">
                    {/* Timeline node dot */}
                    <span
                      className={`absolute -left-[27px] top-7 h-3 w-3 rounded-full ring-4 ring-[#FAF8F3] sm:-left-[33px] ${
                        dotColor[exp.accent]
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77766F]">
                        {exp.tag}
                      </span>
                      <span className="rounded-full bg-[#FAF8F3] px-3 py-0.5 text-[12px] font-medium text-[#77766F] ring-1 ring-inset ring-[#E8E3D9]">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-[24px] font-medium leading-snug text-[#292B27]">
                      {exp.role}
                    </h3>

                    <p className="mt-2.5 text-[15px] leading-[1.72] text-[#77766F]">
                      {exp.summary}
                    </p>

                    {/* Optional event or responsibility tags */}
                    {exp.details && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.details.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#E8E3D9] bg-[#FAF8F3] px-3 py-1 text-[12.5px] font-medium text-[#292B27]/85"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Optional factual counters (only exact provided numbers) */}
                    {exp.metrics && (
                      <div className="mt-5 inline-flex flex-wrap gap-8 border-t border-[#E8E3D9]/80 pt-4">
                        {exp.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-serif text-[26px] font-medium leading-none text-[#292B27]">
                              {m.value}
                            </p>
                            <p className="mt-1 text-[11.5px] uppercase tracking-[0.15em] text-[#77766F]">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {exp.note && (
                      <p className="mt-4 text-[13px] italic text-[#77766F]">
                        {exp.note}
                      </p>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
