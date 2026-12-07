import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, WhatsappIcon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

/**
 * Fixed mobile-only bottom emergency bar for stranded roadside drivers.
 */
export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <Button
          size="lg"
          className="w-full font-mono font-semibold"
          render={<a href={siteConfig.phoneHref} />}
          nativeButton={false}
        >
          <HugeiconsIcon icon={Call02Icon} data-icon="inline-start" />
          Call Now
        </Button>
        <Button
          size="lg"
          className="w-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 font-semibold"
          render={
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          nativeButton={false}
        >
          <HugeiconsIcon icon={WhatsappIcon} data-icon="inline-start" />
          WhatsApp
        </Button>
      </div>
    </div>
  )
}
