'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { services } from '@/lib/services'
import { mainNav } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!servicesOpen) return
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setServicesOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [servicesOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground',
                  isActive('/services') ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                Services
                <ChevronDown className={cn('size-4 transition-transform', servicesOpen && 'rotate-180')} aria-hidden="true" />
              </button>
              {servicesOpen && (
                <div
                  id="services-menu"
                  className="absolute left-0 top-full mt-2 w-[34rem] rounded-xl border border-border bg-card p-2 shadow-xl shadow-ink/10"
                >
                  <ul className="grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-muted"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <s.icon className="size-4.5" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">{s.name}</span>
                            <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                              {s.short}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/services"
                    className="mt-1 flex items-center justify-between rounded-lg bg-muted px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary"
                  >
                    View all services
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3.5 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground',
                    isActive(item.href) ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-ink sm:inline-flex"
          >
            Book a free audit
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Services</p>
            <ul className="flex flex-col">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-md px-3 py-3 font-medium hover:bg-muted">
                    <s.icon className="size-4 text-primary" aria-hidden="true" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-2 flex flex-col border-t border-border pt-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-md px-3 py-3 font-medium hover:bg-muted">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-3 flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground"
            >
              Book a free audit
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
