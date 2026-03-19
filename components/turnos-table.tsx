import { Package, MapPin, User, Building2, Wrench, MessageSquare, ShieldCheck } from "lucide-react"
import { TURNOS_MAX_TABLE_RECORDS } from "@/lib/turnos-config"

interface TurnoData {
  turno_num: number
  contenedor_numero: string
  bloque: string
  operativa: string
  observaciones: string
  solicitante: string
  consignatario: string
}

export function TurnosTable({ turnos }: { turnos: TurnoData[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase sm:px-6">
                Turno
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase sm:px-6">
                <span className="flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5" />
                  Contenedor
                </span>
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase sm:table-cell sm:px-6">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  Bloque
                </span>
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase md:table-cell sm:px-6">
                <span className="flex items-center gap-1.5">
                  <Wrench className="h-3.5 w-3.5" />
                  Operativa
                </span>
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase lg:table-cell sm:px-6">
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  Solicitante
                </span>
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase lg:table-cell sm:px-6">
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  Consignatario
                </span>
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase xl:table-cell sm:px-6">
                <span className="flex items-center gap-1.5">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Observaciones
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {turnos.slice(0, TURNOS_MAX_TABLE_RECORDS).map((turno, index) => {
              const isPriority = turno.turno_num === 0
              return (
                <tr
                  key={`${turno.turno_num}-${turno.contenedor_numero}`}
                  className={`transition-colors hover:bg-muted/50 ${
                    isPriority
                      ? "bg-amber-50 dark:bg-amber-950/20"
                      : index === 0 || (index === 1 && turnos[0]?.turno_num === 0)
                        ? "bg-primary/5"
                        : ""
                  }`}
                >
                  <td className="px-4 py-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      {isPriority ? (
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 font-mono text-sm font-bold text-card">
                          <ShieldCheck className="h-4 w-4" />
                        </span>
                      ) : (
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-bold ${
                            index === 0 || (index === 1 && turnos[0]?.turno_num === 0)
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {String(turno.turno_num).padStart(2, "0")}
                        </span>
                      )}
                      {isPriority && (
                        <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700 sm:inline-block dark:bg-amber-900/30 dark:text-amber-400">
                          Inst. del Estado
                        </span>
                      )}
                      {!isPriority &&
                        (index === 0 || (index === 1 && turnos[0]?.turno_num === 0)) && (
                          <span className="hidden rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary sm:inline-block">
                            Siguiente
                          </span>
                        )}
                    </div>
                  </td>
                  <td className="px-4 py-4 sm:px-6">
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {turno.contenedor_numero}
                    </span>
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-foreground sm:table-cell sm:px-6">
                    {turno.bloque}
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-foreground md:table-cell sm:px-6">
                    {turno.operativa}
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-foreground lg:table-cell sm:px-6">
                    {turno.solicitante}
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-foreground lg:table-cell sm:px-6">
                    {turno.consignatario}
                  </td>
                  <td className="hidden px-4 py-4 text-sm text-muted-foreground xl:table-cell sm:px-6">
                    {turno.observaciones}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
