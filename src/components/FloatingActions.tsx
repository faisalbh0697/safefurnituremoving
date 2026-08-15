import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingActions() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] end-[max(0.75rem,env(safe-area-inset-right))] z-50 flex flex-col gap-2.5">
      <a
        href={SITE.phoneHref}
        aria-label="Phone"
        className="grid h-12 w-12 place-items-center rounded-full bg-black text-white shadow-lg transition hover:scale-105 sm:h-14 sm:w-14"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
        </svg>
      </a>
      <a
        href={SITE.whatsappHref}
        aria-label="WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
        className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon size={22} />
      </a>
    </div>
  );
}
