"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { StarIcon } from "@hugeicons/core-free-icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { customerReviews } from "@/lib/data/reviews"
import { cn } from "@/lib/utils"

/**
 * Automatic left-to-right sliding testimonials carousel supporting unlimited review items.
 */
export function ReviewsSection() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [snapCount, setSnapCount] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)

  React.useEffect(() => {
    if (!api) return

    const syncState = () => {
      setSnapCount(api.scrollSnapList().length)
      setCurrent(api.selectedScrollSnap())
    }

    const frameId = requestAnimationFrame(syncState)
    api.on("select", syncState)
    api.on("reInit", syncState)

    return () => {
      cancelAnimationFrame(frameId)
      api.off("select", syncState)
      api.off("reInit", syncState)
    }
  }, [api])

  React.useEffect(() => {
    if (!api || isPaused) return

    const timer = window.setInterval(() => {
      api.scrollNext()
    }, 4200)

    return () => window.clearInterval(timer)
  }, [api, isPaused])

  return (
    <section id="reviews" className="scroll-mt-24 bg-background py-16 sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className="flex flex-col gap-8"
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              direction: "ltr",
            }}
            className="w-full"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-2">
                <span className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
                  Local Customer Feedback
                </span>
                <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                  Trusted by Drivers Across Worthing &amp; Sussex
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-2xl border bg-card px-4 py-2 shadow-2xs">
                  <div className="flex items-center gap-0.5 text-signal">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <HugeiconsIcon
                        key={i}
                        icon={StarIcon}
                        className="size-4 fill-signal text-signal"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-semibold text-foreground">
                    4.9 / 5 • Verified Customer Reviews
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <CarouselPrevious className="static translate-x-0 translate-y-0" />
                  <CarouselNext className="static translate-x-0 translate-y-0" />
                </div>
              </div>
            </div>

            <CarouselContent className="-ml-4">
              {customerReviews.map((review) => (
                <CarouselItem
                  key={review.id}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="h-full justify-between border-border/80">
                    <CardHeader className="gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: review.rating }).map(
                            (_, idx) => (
                              <HugeiconsIcon
                                key={idx}
                                icon={StarIcon}
                                className="size-3.5 fill-signal text-signal"
                              />
                            )
                          )}
                        </div>
                        <Badge
                          variant="secondary"
                          className="font-mono text-[10px]"
                        >
                          {review.serviceTag}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </CardContent>

                    <CardFooter className="gap-3 border-t pt-4">
                      <Avatar size="default">
                        <AvatarFallback className="bg-primary font-mono text-xs font-bold text-primary-foreground">
                          {review.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-semibold text-foreground">
                          {review.name}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                          {review.location} • {review.vehicle}
                        </span>
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            {snapCount > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                {Array.from({ length: snapCount }).map((_, idx) => {
                  const isActive = current === idx
                  return (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Go to review slide ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => api?.scrollTo(idx)}
                      className={cn(
                        "h-2 shrink-0 rounded-full transition-all duration-200",
                        isActive
                          ? "w-6 bg-primary"
                          : "w-2 bg-border hover:bg-muted-foreground/50"
                      )}
                    />
                  )
                })}
              </div>
            )}
          </Carousel>
        </div>
      </div>
    </section>
  )
}
