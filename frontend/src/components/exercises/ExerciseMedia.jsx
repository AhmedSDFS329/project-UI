const EMBED = /^https:\/\/(www\.)?(youtube\.com|youtube-nocookie\.com)\/embed\/[\w-]+/

/**
 * Media preview for an exercise: an embedded video when the exercise has a
 * YouTube embed link, otherwise an illustration plus a link to find tutorials.
 */
export default function ExerciseMedia({ exercise }) {
  const hasVideo = EMBED.test(exercise.videoUrl || '')
  const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${exercise.name} exercise form`)}`

  if (hasVideo) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-brandCard">
        <div className="aspect-video">
          <iframe
            src={exercise.videoUrl}
            title={`${exercise.name} tutorial video`}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-slate-700 bg-brandCard p-8 text-center">
      <div
        className="mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-slate-800 text-5xl"
        role="img"
        aria-label={`${exercise.name} illustration`}
      >
        {exercise.emoji}
      </div>
      <h2 className="text-xl font-bold">{exercise.name}</h2>
      <p className="mt-2 max-w-md text-sm text-brandMuted">{exercise.description}</p>
      <a
        href={search}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 rounded-lg border border-brandAccent/50 px-4 py-2 text-sm font-semibold text-brandAccent hover:bg-brandAccent hover:text-brandBg focus:outline-none focus:ring-2 focus:ring-brandAccent"
      >
        ▶ Watch tutorial videos (opens YouTube)
      </a>
    </div>
  )
}
