import { ArrowDown, ExternalLink, FileText } from 'lucide-react'
import { Reveal, SectionLabel } from './Reveal'

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative border-t border-[#E8E3D9]/80 bg-[#FAF8F3] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] border border-[#E8E3D9] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F3] to-[#F1EEE6] p-8 shadow-[0_18px_46px_rgba(41,43,39,0.04)] sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionLabel>Curriculum Vitae</SectionLabel>
                <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
                  My <span className="italic text-[#6E8068]">Resume</span>
                </h2>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.76] text-[#77766F]">
                  Interested in knowing more about my academic background,
                  technical skills and project experience?
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#292B27] px-6 py-3.5 text-[13.5px] font-medium uppercase tracking-[0.08em] text-[#FAF8F3] shadow-[0_6px_18px_rgba(41,43,39,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6E8068]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>

                  <a
                    href="/resume.pdf"
                    download="Narjis-Tabbassum-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-[#292B27]/18 bg-[#FFFFFF] px-6 py-3.5 text-[13.5px] font-medium uppercase tracking-[0.08em] text-[#292B27] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C98F78] hover:bg-[#C98F78]/8"
                  >
                    <ArrowDown className="h-4 w-4 text-[#B07760]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              {/* Minimal Editorial Document Preview Motif */}
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[300px] rounded-2xl border border-[#E8E3D9] bg-[#FFFFFF] p-6 shadow-[0_14px_34px_rgba(41,43,39,0.06)]">
                  <div className="flex items-center justify-between border-b border-[#E8E3D9] pb-4">
                    <div>
                      <p className="font-serif text-[18px] text-[#292B27]">
                        Narjis Tabbassum
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#77766F]">
                        One-Page ATS Resume
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#899B82]/14 text-[#6E8068]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#77766F]">Education</span>
                      <span className="font-medium text-[#292B27]">
                        B.E. AI &amp; ML · 2024–2028
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#77766F]">CGPA</span>
                      <span className="font-medium text-[#6E8068]">8.67</span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#77766F]">Projects</span>
                      <span className="font-medium text-[#292B27]">
                        9 Featured Works
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-[#77766F]">Format</span>
                      <span className="font-medium text-[#292B27]">
                        PDF · Ready to Print
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
