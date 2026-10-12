import { MessageCircle } from 'lucide-react'
import { contact } from '@/lib/site'

export function WhatsAppButton() {
  const primary = contact.whatsapp[0]
  return (
    <a
      href={`${primary.href}?text=${encodeURIComponent('Hi Ecstasy, I would like a free store audit.')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1f9d55] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-ink/20 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
      <span className="sr-only sm:hidden">Chat with Ecstasy on WhatsApp</span>
    </a>
  )
}
