import { skillCategories, softSkills } from '../data/skills'
import { Reveal, SectionLabel } from './Reveal'

const accentStyles = {
  sage: {
    dot: 'bg-[#899B82]',
    chipHover:
      'hover:border-[#899B82]/60 hover:bg-[#899B82]/10 hover:text-[#292B27]',
    num: 'text-[#6E8068]',
  },
  terracotta: {
    dot: 'bg-[#C98F78]',
    chipHover:
      'hover:border-[#C98F78]/60 hover:bg-[#C98F78]/10 hover:text-[#292B27]',
    num: 'text-[#B07760]',
  },
  beige: {
    dot: 'bg-[#D9CDBB]',
    chipHover:
      'hover:border-[#D9CDBB] hover:bg-[#F1EEE6] hover:text-[#292B27]',
    num: 'text-[#77766F]',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionLabel>Technical Toolkit</SectionLabel>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
              Things I <span className="italic text-[#6E8068]">work with.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#77766F]">
              Languages, frameworks, machine learning tools and product habits
              I reach for when turning ideas into working software.
            </p>
          </Reveal>
        </div>

        {/* Categorized Bento Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const accent = accentStyles[category.accent] || accentStyles.sage
            const isWide = category.id === 'ai-ml' || category.id === 'tools'
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className={isWide ? 'lg:col-span-2' : ''}
              >
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E8E3D9] bg-[#FFFFFF] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9CDBB] hover:shadow-[0_14px_34px_rgba(41,43,39,0.05)] sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-serif text-[13px] italic ${accent.num}`}
                      >
                        {category.index}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${accent.dot} transition-transform duration-300 group-hover:scale-125`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-serif text-[22px] font-medium tracking-[-0.01em] text-[#292B27]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#77766F]">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center rounded-full border border-[#E8E3D9] bg-[#FAF8F3] px-3.5 py-1.5 text-[13px] font-medium text-[#292B27]/85 transition-all duration-200 ${accent.chipHover}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Dedicated Soft Skills Subsection */}
        <Reveal delay={0.14} className="mt-12">
          <div className="rounded-3xl border border-[#E8E3D9] bg-[#F1EEE6]/65 p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B07760]">
                  Soft Skills
                </p>
                <h3 className="mt-2 font-serif text-[26px] font-medium tracking-[-0.01em] text-[#292B27]">
                  How I collaborate &amp;{' '}
                  <span className="italic text-[#6E8068]">lead.</span>
                </h3>
              </div>
              <p className="max-w-sm text-[14px] leading-relaxed text-[#77766F]">
                Strengths built through event organizing, team coordination,
                communication and peer initiatives.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {softSkills.map((skill, idx) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8E3D9] bg-[#FFFFFF] px-4 py-2 text-[13.5px] font-medium text-[#292B27]/90 shadow-[0_1px_2px_rgba(41,43,39,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#899B82]/60"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx % 3 === 0
                        ? 'bg-[#899B82]'
                        : idx % 3 === 1
                          ? 'bg-[#C98F78]'
                          : 'bg-[#D9CDBB]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
