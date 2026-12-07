"use client"

import { HugeiconsIcon } from "@hugeicons/react"
import { WhatsappIcon } from "@hugeicons/core-free-icons"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { siteConfig } from "@/lib/site-config"

/**
 * Floating WhatsApp quick-chat button for instant tyre quotes across all viewports.
 */
export function WhatsAppFloat() {
  return (
    <div className="fixed right-4 bottom-22 z-50 md:right-6 md:bottom-6">
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${siteConfig.whatsappDisplay})`}
              className="group relative flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg ring-4 ring-background transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-ring"
            />
          }
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-whatsapp/40 animate-ping"
          />
          <HugeiconsIcon
            icon={WhatsappIcon}
            strokeWidth={2}
            className="relative size-7"
          />
        </TooltipTrigger>
        <TooltipContent side="left" className="font-mono text-xs font-semibold">
          WhatsApp • {siteConfig.whatsappDisplay}
        </TooltipContent>
      </Tooltip>
    </div>
  )
}
