import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#E8E3D9] bg-[#FAF8F3] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="font-serif text-[16px] text-[#292B27]">
            Designed &amp; built with curiosity by Narjis Tabbassum.
          </p>
          <p className="mt-1 text-[12.5px] text-[#77766F]">
            &copy; 2026 Narjis Tabbassum. All rights reserved.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 rounded-full border border-[#E8E3D9] bg-[#FFFFFF] px-4 py-2 text-[12.5px] font-medium text-[#292B27] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#899B82] hover:text-[#6E8068]"
          aria-label="Scroll back to top"
        >
          <span>Back to Top</span>
          <ArrowUp
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  )
}
