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
import { UkRoadSignBadge } from "@/components/vectors/uk-road-sign-badge"
import { corridorEtas } from "@/lib/data/areas"

/**
 * Primary Sussex A-road roadside dispatch arrival table.
 */
export function CorridorResponseTable() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="border-border/80">
          <CardHeader className="border-b pb-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              Roadside Patrol Corridors
            </span>
            <CardTitle className="font-heading text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Average Emergency Arrival Along Major Sussex Roads
            </CardTitle>
            <CardDescription>
              Priority dispatch for drivers stranded on dual carriageways,
              bypasses, or commuter routes.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-24">Road</TableHead>
                  <TableHead className="min-w-64">Sussex Corridor</TableHead>
                  <TableHead className="w-36">Avg. Arrival</TableHead>
                  <TableHead className="min-w-60">Patrol Coverage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {corridorEtas.map((row) => (
                  <TableRow key={row.road}>
                    <TableCell>
                      <UkRoadSignBadge road={row.road} />
                    </TableCell>
                    <TableCell className="font-medium whitespace-normal">
                      {row.route}
                    </TableCell>
                    <TableCell className="font-mono font-bold text-primary">
                      {row.avgArrival}
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-normal">
                      {row.coverageNote}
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
