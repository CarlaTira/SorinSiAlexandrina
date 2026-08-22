import { event } from '../data/event'

export function Story() {
  return (
    <section id="poveste" className="bg-ivory px-6 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-dark">Despre noi</p>
        <h2 className="metallic-title mt-3 font-serif text-4xl md:text-5xl">{event.story.title}</h2>
        <div className="mx-auto mt-6 h-px w-16 bg-gold" />
        <p className="mt-7 whitespace-pre-line font-serif text-xl italic leading-relaxed text-muted">
          {event.story.quote}
        </p>
        <p className="mt-8 whitespace-pre-line text-base leading-8 text-muted">{event.story.body}</p>
      </div>
    </section>
  )
}
