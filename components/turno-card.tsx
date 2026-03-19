import { Package, MapPin, User, Building2, Wrench, MessageSquare, ShieldCheck } from "lucide-react"

interface TurnoData {
  turno_num: number
  contenedor_numero: string
  bloque: string
  operativa: string
  observaciones: string
  solicitante: string
  consignatario: string
}

export function TurnoCard({
  turno,
  isNext,
}: {
  turno: TurnoData
  isNext: boolean
}) {
  const isPriority = turno.turno_num === 0

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border transition-all hover:shadow-lg ${
        isPriority
          ? "border-amber-400 bg-amber-50 shadow-md ring-2 ring-amber-300/30 dark:border-amber-600 dark:bg-amber-950/20"
          : isNext
            ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20"
            : "border-border bg-card shadow-sm"
      }`}
    >
      {isPriority && (
        <div className="absolute top-0 right-0 rounded-bl-lg bg-amber-500 px-3 py-1">
          <span className="text-xs font-bold text-card">PRIORIDAD</span>
        </div>
      )}
      {!isPriority && isNext && (
        <div className="absolute top-0 right-0 rounded-bl-lg bg-primary px-3 py-1">
          <span className="text-xs font-bold text-primary-foreground">SIGUIENTE</span>
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          {isPriority ? (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500 font-mono text-lg font-bold text-card">
              <ShieldCheck className="h-6 w-6" />
            </div>
          ) : (
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg font-mono text-lg font-bold ${
                isNext
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {String(turno.turno_num).padStart(2, "0")}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              {isPriority ? "Inst. del Estado" : `Turno #${turno.turno_num}`}
            </p>
            <p className="truncate font-mono text-base font-semibold text-foreground sm:text-lg">
              {turno.contenedor_numero}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Bloque</p>
              <p className="truncate text-sm font-medium text-foreground">{turno.bloque}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Operativa</p>
              <p className="truncate text-sm font-medium text-foreground">{turno.operativa}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Solicitante</p>
              <p className="truncate text-sm font-medium text-foreground">{turno.solicitante}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Consignatario</p>
              <p className="truncate text-sm font-medium text-foreground">
                {turno.consignatario}
              </p>
            </div>
          </div>

          {turno.observaciones && turno.observaciones !== "-" && (
            <div className="flex items-start gap-2.5">
              <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Observaciones</p>
                <p className="truncate text-sm font-medium text-foreground">
                  {turno.observaciones}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div
        className={`h-1.5 w-full transition-colors ${
          isPriority
            ? "bg-amber-500"
            : isNext
              ? "bg-primary"
              : "bg-border group-hover:bg-primary/40"
        }`}
      />
    </div>
  )
}
