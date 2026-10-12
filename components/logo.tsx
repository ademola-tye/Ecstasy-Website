import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Ecstasy home"
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5',
        inverted && 'rounded-lg bg-white px-3 py-2',
        className,
      )}
    >
      <Image
        src="/images/ecstasy-mark.png"
        alt=""
        width={600}
        height={650}
        priority
        className="h-9 w-auto mix-blend-multiply"
      />
      <Image
        src="/images/ecstasy-wordmark.png"
        alt="Ecstasy"
        width={1030}
        height={125}
        priority
        className="h-3.5 w-auto mix-blend-multiply"
      />
    </Link>
  )
}
