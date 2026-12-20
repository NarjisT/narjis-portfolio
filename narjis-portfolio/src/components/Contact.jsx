import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { Reveal, SectionLabel } from './Reveal'

const contactItems = [
  {
    label: 'Email',
    value: 'narjis.tabb@gmail.com',
    href: 'mailto:narjis.tabb@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'Phone',
    value: '+91 91275 57707',
    href: 'tel:+919127557707',
    icon: Phone,
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/NarjisT',
    href: 'https://github.com/NarjisT',
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/narjis-tabbassum',
    href: 'https://www.linkedin.com/in/narjis-tabbassum/',
    icon: Linkedin,
    external: true,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-x-clip border-t border-[#E8E3D9]/80 bg-[#F1EEE6]/70 py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle warm editorial blob */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-[#D9CDBB]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#E8E3D9] bg-[#FFFFFF] p-8 shadow-[0_24px_60px_rgba(41,43,39,0.05)] sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Left Copy & CTA Buttons */}
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel>Get in Touch</SectionLabel>
                <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.09] tracking-[-0.022em] text-[#292B27]">
                  Have an idea? Let&apos;s build something{' '}
                  <span className="italic text-[#6E8068]">meaningful.</span>
                </h2>
                <p className="mt-6 max-w-lg text-[16px] leading-[1.78] text-[#77766F]">
                  I&apos;m always interested in connecting with people, exploring
                  interesting ideas and collaborating on projects that make a
                  difference.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="mailto:narjis.tabb@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-[#292B27] px-6 py-3.5 text-[14px] font-medium text-[#FAF8F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6E8068]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/narjis-tabbassum/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#292B27]/15 bg-[#FAF8F3] px-6 py-3.5 text-[14px] font-medium text-[#292B27] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#899B82] hover:bg-[#899B82]/10"
                  >
                    <Linkedin className="h-4 w-4 text-[#6E8068]" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href="https://github.com/NarjisT"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#292B27]/15 bg-[#FAF8F3] px-6 py-3.5 text-[14px] font-medium text-[#292B27] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C98F78] hover:bg-[#C98F78]/10"
                  >
                    <Github className="h-4 w-4 text-[#B07760]" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Contact Directory */}
            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="divide-y divide-[#E8E3D9] rounded-2xl border border-[#E8E3D9] bg-[#FAF8F3] px-6 py-2">
                  {contactItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E3D9] bg-[#FFFFFF] text-[#6E8068] transition-colors group-hover:border-[#899B82] group-hover:bg-[#899B82] group-hover:text-[#FAF8F3]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#77766F]">
                              {item.label}
                            </p>
                            <p className="truncate text-[14px] font-medium text-[#292B27] group-hover:text-[#6E8068]">
                              {item.value}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#77766F] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#292B27]"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
