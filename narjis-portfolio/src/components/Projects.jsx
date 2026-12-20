import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Layers } from 'lucide-react'
import { projectCategoryOrder, projects } from '../data/projects'
import { Reveal, SectionLabel } from './Reveal'

const filterTabs = [
  { id: 'All', label: 'All (9)' },
  { id: 'AI & Machine Learning', label: 'AI & ML' },
  { id: 'Full-Stack Development', label: 'Full-Stack' },
  {
    id: 'Geospatial Intelligence & Social Impact',
    label: 'Geospatial & Impact',
  },
]

function ProjectCard({ project, featured = false, delay = 0 }) {
  return (
    <Reveal delay={delay} className={featured ? 'lg:col-span-2' : ''}>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8E3D9] bg-[#FFFFFF] transition-all duration-500 hover:-translate-y-1 hover:border-[#D9CDBB] hover:shadow-[0_22px_52px_rgba(41,43,39,0.07)] ${
          featured ? 'lg:grid lg:grid-cols-12' : ''
        }`}
      >
        {/* Project Visual Thumbnail */}
        <div
          className={`relative overflow-hidden bg-[#F1EEE6] ${
            featured
              ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]'
              : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292B27]/10 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-15"
            aria-hidden="true"
          />

          {/* Subtle index badge */}
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[#E8E3D9]/90 bg-[#FAF8F3]/92 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#292B27] backdrop-blur-sm">
            {project.index}
          </span>
        </div>

        {/* Card Content */}
        <div
          className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
            featured ? 'lg:col-span-6 lg:p-10' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6E8068]">
                {project.category}
              </span>
              {project.impactNote && (
                <span className="rounded-full bg-[#C98F78]/14 px-2.5 py-0.5 text-[11px] font-medium text-[#B07760]">
                  {project.impactNote}
                </span>
              )}
            </div>

            <h3
              className={`mt-3 font-serif font-medium leading-[1.18] tracking-[-0.015em] text-[#292B27] ${
                featured ? 'text-[28px] sm:text-[34px]' : 'text-[24px]'
              }`}
            >
              {project.name}
            </h3>

            <p className="mt-3 text-[15px] leading-[1.72] text-[#77766F]">
              {project.description}
            </p>

            {/* Verified highlights list */}
            {project.highlights && project.highlights.length > 0 && (
              <ul className="mt-5 grid gap-1.5 sm:grid-cols-2">
                {project.highlights.slice(0, featured ? 6 : 6).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] leading-snug text-[#292B27]/80"
                  >
                    <span
                      className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#C98F78]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-7 border-t border-[#E8E3D9]/80 pt-5">
            {/* Tech stack chips */}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#FAF8F3] px-2.5 py-1 text-[11.5px] font-medium text-[#77766F] ring-1 ring-inset ring-[#E8E3D9]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action links — strictly verified URLs only */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#292B27] px-4 py-2 text-[13px] font-medium text-[#FAF8F3] transition-all duration-300 hover:bg-[#6E8068]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E8E3D9] bg-[#F1EEE6]/80 px-4 py-2 text-[12.5px] font-medium text-[#77766F]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.repoPendingLabel || 'Project Archive · Repo Link Soon'}
                  </span>
                </span>
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#292B27]/15 px-4 py-2 text-[13px] font-medium text-[#292B27] transition-colors hover:border-[#C98F78] hover:text-[#292B27]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const visibleGroups =
    activeFilter === 'All' ? projectCategoryOrder : [activeFilter]

  return (
    <section
      id="projects"
      className="relative border-t border-[#E8E3D9]/80 bg-[#F1EEE6]/45 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,4vw,3.3rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#292B27]">
              Some things I&apos;ve{' '}
              <span className="italic text-[#C98F78]">built.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#77766F]">
              Nine projects spanning AI &amp; machine learning, computer vision,
              full-stack web development, and geospatial social impact.
            </p>
          </Reveal>

          {/* Interactive Category Filter Tabs */}
          <Reveal delay={0.1}>
            <div
              className="flex flex-wrap items-center gap-1 rounded-full border border-[#E8E3D9] bg-[#FFFFFF] p-1"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {filterTabs.map((tab) => {
                const selected = activeFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                      selected
                        ? 'text-[#FAF8F3]'
                        : 'text-[#77766F] hover:text-[#292B27]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#292B27]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {tab.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        {/* Grouped Project Sections */}
        <div className="mt-14 space-y-16">
          {visibleGroups.map((groupName, groupIdx) => {
            const groupProjects = projects.filter(
              (p) => p.categoryGroup === groupName
            )
            return (
              <div key={groupName}>
                <Reveal
                  delay={groupIdx * 0.04}
                  className="mb-7 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E8E3D9] pb-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        groupIdx % 3 === 0
                          ? 'bg-[#899B82]'
                          : groupIdx % 3 === 1
                            ? 'bg-[#C98F78]'
                            : 'bg-[#D9CDBB]'
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-[23px] font-medium tracking-[-0.01em] text-[#292B27] sm:text-[26px]">
                      {groupName}
                    </h3>
                  </div>
                  <span className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-[#77766F]">
                    {groupProjects.length}{' '}
                    {groupProjects.length === 1 ? 'Project' : 'Projects'}
                  </span>
                </Reveal>

                <div className="grid gap-7 lg:grid-cols-2">
                  {groupProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      featured={Boolean(project.featured)}
                      delay={(idx % 2) * 0.07}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Quiet note inviting exploration on GitHub */}
        <Reveal delay={0.12} className="mt-16 text-center">
          <a
            href="https://github.com/NarjisT"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-[#D9CDBB] pb-1 text-[14px] font-medium text-[#292B27] transition-colors hover:border-[#899B82] hover:text-[#6E8068]"
          >
            <span>Explore more repositories on GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
