import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site-config"

interface BrandMarkProps {
  className?: string
  inverted?: boolean
}

/**
 * Official Sussex Rapid Tyre Rescue brand logo lockup.
 */
export function BrandMark({ className, inverted = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — Home`}
      className={cn(
        "group inline-flex shrink-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring",
        inverted
          ? "bg-white px-2.5 py-1.5 shadow-sm"
          : "dark:bg-white dark:px-2.5 dark:py-1 dark:shadow-sm",
        className
      )}
    >
      <Image
        src="/images/logo.jpg"
        alt={siteConfig.name}
        width={1024}
        height={357}
        priority
        className={cn(
          "h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:h-12",
          !inverted && "mix-blend-multiply dark:mix-blend-normal"
        )}
      />
    </Link>
  )
}
