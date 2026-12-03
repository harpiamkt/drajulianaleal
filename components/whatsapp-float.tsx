'use client'

import { WHATSAPP_URL } from '@/lib/treatments'

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-gtm="whatsapp-float"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-[background-color,transform] hover:scale-105 hover:bg-[#20BA5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] md:right-8 md:bottom-8"
    >
      <svg viewBox="0 0 32 32" className="size-7" role="img" aria-label="WhatsApp">
        <path fill="currentColor" d="M16.04 2C8.32 2 2.04 8.27 2.04 15.99c0 2.47.65 4.88 1.88 7.01L2 30l7.18-1.88a13.94 13.94 0 0 0 6.86 1.79h.01c7.72 0 14-6.28 14-14S23.77 2 16.04 2Zm.01 25.55h-.01a11.6 11.6 0 0 1-5.9-1.61l-.42-.25-4.26 1.12 1.14-4.15-.27-.43a11.58 11.58 0 0 1-1.78-6.24c0-6.37 5.18-11.55 11.56-11.55 3.09 0 5.99 1.2 8.17 3.39a11.48 11.48 0 0 1 3.38 8.17c0 6.37-5.18 11.55-11.55 11.55Zm6.34-8.65c-.35-.17-2.05-1.01-2.37-1.12-.32-.12-.55-.17-.79.17-.23.35-.9 1.12-1.1 1.35-.2.24-.41.26-.76.09-.35-.18-1.48-.55-2.82-1.74-1.04-.93-1.74-2.07-1.94-2.42-.21-.35-.02-.54.15-.71.15-.15.35-.4.53-.59.17-.2.23-.35.35-.59.12-.23.06-.44-.03-.62-.09-.17-.79-1.9-1.08-2.6-.29-.68-.57-.59-.79-.6h-.67c-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.64c.18.24 2.47 3.77 5.99 5.28.83.36 1.48.57 1.99.73.84.27 1.6.23 2.2.14.67-.1 2.05-.84 2.34-1.64.29-.8.29-1.49.2-1.64-.09-.15-.32-.23-.67-.41Z" />
      </svg>
    </a>
  )
}
