import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { contact } from '@/lib/site'

export function WhatsAppButton() {
  const primary = contact.whatsapp[0]
  return (
    <a
      href={`${primary.href}?text=${encodeURIComponent('Hi Ecstasy Growth, I would like to talk about my ecommerce business.')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1f9d55] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-ink/20 transition-transform hover:-translate-y-0.5"
    >
      <WhatsAppIcon className="size-5" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
      <span className="sr-only sm:hidden">Chat with Ecstasy Growth on WhatsApp</span>
    </a>
  )
}
