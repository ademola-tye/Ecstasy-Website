import { BarChart3, Heart, Mail, MessageCircle, Send } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const bars = [38, 52, 44, 63, 58, 72, 80]
const emailFlow = ['Welcome', 'Browse', 'Cart reminder', 'Thank you']

export function CampaignPreviews() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="A complete marketing department"
          title={
            <>
              Campaigns, content and data, <span className="text-primary">working together.</span>
            </>
          }
          description="A glimpse of the kind of work we plan and manage. These are illustrative previews, not client results."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <figure className="flex flex-col rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Mail className="size-4 text-primary" aria-hidden="true" />
              Email campaign
            </div>
            <div className="mt-5 flex-1 rounded-xl border border-border bg-background p-4" aria-hidden="true">
              <p className="text-xs text-muted-foreground">Subject</p>
              <p className="mt-0.5 text-sm font-semibold">Your new collection is here</p>
              <div className="mt-4 aspect-[16/7] rounded-lg bg-primary/10" />
              <div className="mt-3 flex flex-col gap-1.5">
                <span className="h-2 w-full rounded bg-muted" />
                <span className="h-2 w-4/5 rounded bg-muted" />
              </div>
              <span className="mt-4 inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                Shop now
              </span>
            </div>
            <figcaption className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Automated flow</p>
              <ol className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                {emailFlow.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="rounded-full bg-muted px-2.5 py-1 font-medium">{step}</span>
                    {i < emailFlow.length - 1 && <Send className="size-3 text-primary" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>

          <figure className="flex flex-col rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Heart className="size-4 text-primary" aria-hidden="true" />
              Social content
            </div>
            <div className="mt-5 grid flex-1 grid-cols-3 gap-2" aria-hidden="true">
              {['bg-primary/80', 'bg-accent', 'bg-primary/20', 'bg-ink', 'bg-primary/40', 'bg-muted'].map((c, i) => (
                <div key={i} className={`relative aspect-[9/14] rounded-lg ${c}`}>
                  {i % 2 === 0 && <span className="absolute bottom-2 left-2 h-1.5 w-8 rounded bg-white/70" />}
                </div>
              ))}
            </div>
            <figcaption className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
              <span>Short-form video calendar</span>
              <span className="flex items-center gap-3">
                <Heart className="size-3.5" aria-hidden="true" />
                <MessageCircle className="size-3.5" aria-hidden="true" />
              </span>
            </figcaption>
          </figure>

          <figure className="flex flex-col rounded-2xl border border-border bg-ink p-6 text-ink-foreground">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <BarChart3 className="size-4 text-accent" aria-hidden="true" />
              Performance dashboard
            </div>
            <div className="mt-5 flex flex-1 items-end gap-2 rounded-xl bg-white/[0.05] p-4" aria-hidden="true">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={i === bars.length - 1 ? 'flex-1 rounded-t bg-accent' : 'flex-1 rounded-t bg-white/25'}
                  style={{ height: `${h * 1.6}px` }}
                />
              ))}
            </div>
            <figcaption className="mt-5 grid grid-cols-3 gap-2 text-xs">
              {['Search', 'Social', 'Ads'].map((l) => (
                <span key={l} className="rounded-md bg-white/[0.06] px-2 py-1.5 text-center text-ink-foreground/80">
                  {l}
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
