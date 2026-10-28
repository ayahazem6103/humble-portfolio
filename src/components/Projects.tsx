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
      <h2 className="mb-8 text-[clamp(1.6rem,1.3rem+1.5vw,2.5rem)] md:mb-16">
        {projects.title}
      </h2>

      <div className="flex flex-col gap-12 md:gap-24">
        {projects.items.map((project, index) => {
          const reverse = index % 2 === 1
          return (
            <article
              key={project.id}
              className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-12"
            >
              <div className={reverse ? 'md:order-2' : undefined}>
                <ProjectVisual visual={project.visual} title={project.title} />
              </div>

              <div className={`min-w-0 ${reverse ? 'md:order-1' : ''}`}>
                <h3 className="text-xl font-extrabold tracking-tight md:text-3xl">
                  {project.title}
                </h3>

                <ul className="mt-3 flex flex-wrap gap-1.5 md:mt-4 md:gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-jet-800 bg-jet-900/80 px-2 py-0.5 text-[0.7rem] font-medium text-lavender-200 md:px-2.5 md:py-1 md:text-xs"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-lavender-200 md:mt-5 md:max-w-prose">
                  {project.description}
                </p>

                <div className="mt-5 mx-auto flex w-full max-w-[66.666%] flex-col items-stretch gap-2.5 sm:mx-0 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center md:mt-6 md:gap-3">
                  <Button
                    as="a"
                    href={project.githubUrl ?? '#contacts'}
                    variant="filled"
                    className="w-full sm:w-auto"
                  >
                    {projects.github}
                  </Button>
                  <a
                    href={project.liveUrl ?? '#contacts'}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1 whitespace-nowrap px-1 text-sm font-semibold text-jet-50 transition-colors hover:text-thistle-300"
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
