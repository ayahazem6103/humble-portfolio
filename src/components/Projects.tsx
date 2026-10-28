import { Button } from './Button'
import { ProjectVisual } from './ProjectVisual'
import { useLocale } from '../i18n/useLocale'

export function Projects() {
  const { strings } = useLocale()
  const { projects } = strings

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-(--max-content) px-(--page-inline) py-(--section-block)"
    >
      <h2 className="mb-12 text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)] md:mb-16">
        {projects.title}
      </h2>

      <div className="flex flex-col gap-16 md:gap-24">
        {projects.items.map((project, index) => {
          const reverse = index % 2 === 1
          return (
            <article
              key={project.id}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12"
            >
              <div className={reverse ? 'md:order-2' : undefined}>
                <ProjectVisual visual={project.visual} title={project.title} />
              </div>

              <div className={reverse ? 'md:order-1' : undefined}>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {project.title}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-jet-800 bg-jet-900/80 px-2.5 py-1 text-xs font-medium text-lavender-200"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 max-w-prose text-lavender-200">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    as="a"
                    href={project.githubUrl ?? '#contacts'}
                    variant="filled"
                  >
                    {projects.github}
                  </Button>
                  <a
                    href={project.liveUrl ?? '#contacts'}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-jet-50 transition-colors hover:text-thistle-300"
                  >
                    {projects.live}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
