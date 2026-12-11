import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { CamelAssistant } from "@/components/chat/camel-assistant";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { PageViewTracker } from "@/components/site/page-view-tracker";
import { CartProvider } from "@/lib/cart/cart-context";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-camel-black focus:px-5 focus:py-3 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <CamelAssistant />
      <PageViewTracker />
    </CartProvider>
  );
}
