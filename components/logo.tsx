import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2', className)} aria-label="Ecstasy home">
      <span
        aria-hidden="true"
        className="relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"
      >
        <span className="font-serif text-xl italic leading-none">e</span>
        <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-accent ring-2 ring-background" />
      </span>
      <span
        className={cn(
          'text-lg font-semibold tracking-tight',
          inverted ? 'text-background' : 'text-foreground',
        )}
      >
        Ecstasy
      </span>
    </a>
  )
}
