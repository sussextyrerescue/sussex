import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { pricingInclusions } from "@/lib/data/services"

/**
 * Transparent UK pricing comparison table showing all-inclusive mobile fitting items.
 */
export function PricingTransparency() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <Card className="border-border/80">
          <CardHeader className="border-b pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                  Zero Hidden Surcharges
                </span>
                <CardTitle className="font-heading text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                  What Is Included in Every Quote
                </CardTitle>
                <CardDescription>
                  No surprise balancing, valve, disposal, or Sussex call-out
                  add-ons when the van arrives.
                </CardDescription>
              </div>
              <Badge className="bg-signal text-signal-foreground font-mono text-xs font-bold uppercase">
                All-Inclusive UK Pricing
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="pt-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-60">Service Item</TableHead>
                  <TableHead className="min-w-44 text-primary font-semibold">
                    Sussex Mobile Tyres
                  </TableHead>
                  <TableHead className="min-w-44">Traditional Garage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingInclusions.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="font-medium whitespace-normal">
                      {row.feature}
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          className="size-4 shrink-0"
                        />
                        {row.sussexMobile}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-normal">
                      {row.traditionalGarage}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
