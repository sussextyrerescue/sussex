"use client"

import { useTheme } from "next-themes"
import { HugeiconsIcon } from "@hugeicons/react"
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/**
 * Toggles between bright daylight and dark tarmac theme modes.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  function toggleTheme() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon-sm"
            onClick={toggleTheme}
            aria-label="Toggle colour theme"
          />
        }
      >
        <HugeiconsIcon
          icon={Moon02Icon}
          strokeWidth={2}
          className="dark:hidden"
        />
        <HugeiconsIcon
          icon={Sun03Icon}
          strokeWidth={2}
          className="hidden dark:block"
        />
      </TooltipTrigger>
      <TooltipContent>Switch theme (shortcut: D)</TooltipContent>
    </Tooltip>
  )
}
