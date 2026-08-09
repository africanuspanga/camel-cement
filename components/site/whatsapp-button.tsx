import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Floating WhatsApp shortcut, sitting just above the Camel Build Assistant
 * launcher. The PNG is a WhatsApp-green tile with transparent corners, so it
 * is rendered with no container background — a coloured backing would show
 * through behind the rounded corners.
 */
export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello, I am coming from the Camel Cement website."
  );
  const href = `https://wa.me/${site.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Camel Cement on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-[124px] right-[22px] z-[60] block transition-transform duration-[140ms] ease-out hover:scale-[1.06] active:scale-[0.95] md:bottom-[152px] md:right-8 print:hidden"
    >
      <Image
        src="/whatsapp.png"
        alt=""
        width={112}
        height={112}
        className="size-12 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.28)] md:size-14"
      />
    </a>
  );
}
