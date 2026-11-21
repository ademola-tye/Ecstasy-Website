export function LegalBody({ sections }: { sections: { heading: string; body: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-10">
        {sections.map((s) => (
          <div key={s.heading}>
            <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
