import type { ProjectItem } from '../i18n/types'

const labels: Record<ProjectItem['visual'], string> = {
  exam: 'OCR → Exam',
  agent: 'Agent Loop',
  moderation: 'Frame · Audio',
  rag: 'Retrieve · Answer',
  interior: 'Text → Room',
  vision: 'CNN Classify',
}

export function ProjectVisual({
  visual,
  title,
}: {
  visual: ProjectItem['visual']
  title: string
}) {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-jet-800 bg-jet-900"
      role="img"
      aria-label={title}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(149_132_174_/_0.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgb(149_132_174_/_0.1),transparent_40%)]" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgb(255_255_255_/_0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.08)_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="absolute inset-6 flex flex-col justify-between font-display">
        <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-lavender-300">
          <span className="size-1.5 rounded-full bg-thistle-400" />
          {visual}
        </div>

        <div className="space-y-3">
          <div className="h-2 w-2/3 rounded-full bg-jet-700" />
          <div className="h-2 w-1/2 rounded-full bg-jet-800" />
          <div className="flex gap-2 pt-2">
            <span className="rounded border border-thistle-400/40 bg-thistle-400/10 px-2 py-1 text-xs text-thistle-300">
              {labels[visual]}
            </span>
          </div>
        </div>

        <pre className="overflow-hidden rounded-md border border-jet-800/80 bg-jet-950/70 p-3 font-mono text-[0.65rem] leading-relaxed text-lavender-300">
          <code>
            {visual === 'exam' &&
              `parse_toc(book)\nchunk_sections()\ngenerate_exam(level)`}
            {visual === 'agent' &&
              `retrieve(codebase)\nexplain(node)\nscaffold(task)`}
            {visual === 'moderation' &&
              `frames = sample(video)\nflags = detect(ar, en)\nreturn severity`}
            {visual === 'rag' &&
              `q = embed(query)\nhits = qdrant.search(q)\nreply = gemini(hits)`}
            {visual === 'interior' &&
              `prompt → layout\nrecolor(materials)\nexport_scene()`}
            {visual === 'vision' &&
              `img → preprocess\nlogits = cnn(img)\nclass = argmax()`}
          </code>
        </pre>
      </div>
    </div>
  )
}
