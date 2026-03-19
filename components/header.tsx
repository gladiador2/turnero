import Image from "next/image"
import { Ship } from "lucide-react"

export function Header() {
  return (
    <header className="bg-card border-b-4 border-primary">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo-original.webp"
              alt="Puerto Seguro Fluvial - Te damos respaldo"
              width={180}
              height={90}
              className="h-16 w-auto sm:h-20"
              priority
            />
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <Ship className="h-5 w-5 text-primary" />
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">Panel de Turnos</p>
              <p className="text-xs text-muted-foreground">Ordenes de Servicio</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
