import { Film, Music, Palette, PenTool } from 'lucide-react'
import { Reveal, SectionLabel } from './Reveal'

const hobbies = [
  {
    number: '01',
    title: 'Music',
    description:
      'Listening to music and exploring different sounds and genres.',
    icon: Music,
    cardBg: 'bg-[#F3EFE6]',
    iconWrap: 'bg-[#899B82]/18 text-[#5E7157]',
    accentDot: 'bg-[#899B82]',
  },
  {
    number: '02',
    title: 'Painting',
    description:
      'Exploring creativity through colours, art and visual expression.',
    icon: Palette,
    cardBg: 'bg-[#F5EBE5]',
    iconWrap: 'bg-[#C98F78]/20 text-[#9E6650]',
    accentDot: 'bg-[#C98F78]',
  },
  {
    number: '03',
    title: 'Video Editing',
    description:
      'Enjoy experimenting with visual storytelling, editing and creating engaging content.',
    icon: Film,
    cardBg: 'bg-[#EDF1EA]',
    iconWrap: 'bg-[#899B82]/20 text-[#5E7157]',
    accentDot: 'bg-[#899B82]',
  },
  {
    number: '04',
    title: 'UI/UX Design',
    description:
      'Exploring visual aesthetics, user experiences, layouts and creative digital interfaces.',
    icon: PenTool,
    cardBg: 'bg-[#F4EEE4]',
    iconWrap: 'bg-[#D9CDBB]/55 text-[#5D574D]',
    accentDot: 'bg-[#C98F78]',
  },
]

export default function Interests() {
  return (
    <section
      id="hobbies"
      className="relative border-t border-[#E8E3D9]/80 bg-[#F1EEE6]/45 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>Hobbies &amp; Creative Life</SectionLabel>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
              Beyond <span className="italic text-[#C98F78]">Technology</span>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#77766F]">
              A little glimpse of what inspires me outside development.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hobbies.map((hobby, idx) => {
            const Icon = hobby.icon
            return (
              <Reveal key={hobby.title} delay={idx * 0.06}>
                <article
                  className={`group flex h-full flex-col justify-between rounded-[1.75rem] border border-[#E8E3D9] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D9CDBB] hover:shadow-[0_18px_42px_rgba(41,43,39,0.06)] ${hobby.cardBg}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${hobby.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-[14px] italic text-[#77766F]">
                        {hobby.number}
                      </span>
                    </div>

                    <h3 className="mt-9 font-serif text-[25px] font-medium leading-snug tracking-[-0.015em] text-[#292B27]">
                      {hobby.title}
                    </h3>

                    <p className="mt-3 text-[14.5px] leading-[1.72] text-[#292B27]/72">
                      {hobby.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 pt-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${hobby.accentDot}`}
                      aria-hidden="true"
                    />
                    <span
                      className="h-px flex-1 bg-[#292B27]/12 transition-colors duration-300 group-hover:bg-[#292B27]/25"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
