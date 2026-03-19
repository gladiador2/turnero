"use client"

import { Header } from "@/components/header"
import { TurnoCard } from "@/components/turno-card"
import { TurnosTable } from "@/components/turnos-table"
import { Anchor, LayoutGrid, List } from "lucide-react"
import Image from "next/image"
import { useCallback, useEffect, useMemo, useState } from "react"

type Turno = {
  turno_num: number
  contenedor_numero: string
  bloque: string
  operativa: string
  observaciones: string
  solicitante: string
  consignatario: string
}

async function fetchTurnos(): Promise<Turno[]> {
  try {
    const response = await fetch("/api/turnos")

    if (!response.ok) {
      return []
    }

    const parsed = (await response.json()) as Turno[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function TurnosPendientesPage() {
  const [turnosData, setTurnosData] = useState<Turno[]>([])

  const loadTurnos = useCallback(async () => {
    const data = await fetchTurnos()
    setTurnosData(data)
  }, [])

  useEffect(() => {
    loadTurnos()
    const intervalId = window.setInterval(loadTurnos, 60_000)
    return () => window.clearInterval(intervalId)
  }, [loadTurnos])

  const sortedTurnos = useMemo(() => {
    const data = [...turnosData]
    //ordena el array de turnos por turno_num, pero los que tienen turno_num 0 deben ir al inicio sin importar su orden entre ellos
    data.sort((a, b) => {
      if (a.turno_num === 0 && b.turno_num === 0) {
        return 0 // Mantener el orden original entre los turnos con turno_num 0
      }
      if (a.turno_num === 0) {
        return -1 // a va antes que b
      }
      if (b.turno_num === 0) {
        return 1 // b va antes que a
      }
      return a.turno_num - b.turno_num // Ordenar por turno_num de menor a mayor
    })
    return data
  }, [turnosData])

  const now = new Date()
  const formattedDate = now.toLocaleDateString("es-PY", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Determine the "next" non-priority turno index
  const firstNonPriorityIndex = sortedTurnos.findIndex((t) => t.turno_num !== 0)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Title section */}
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Anchor className="h-5 w-5 text-primary" />
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                En vivo
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl">
              Ordenes de Servicio &mdash; Turnos Pendientes
            </h1>
            <p className="mt-1 text-sm capitalize text-muted-foreground">{formattedDate}</p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 shadow-sm">
            <span className="text-sm font-medium text-muted-foreground">Total en cola:</span>
            <span className="font-mono text-lg font-bold text-foreground">{sortedTurnos.length}</span>
          </div>
        </div>

        {/* Priority legend */}
        {/*
        {sortedTurnos.some((t) => t.turno_num === 0) && (
          <div className="mb-5 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 dark:border-amber-700 dark:bg-amber-950/30">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-500 text-xs font-bold text-card">
              0
            </span>
            <p className="text-sm text-amber-800 dark:text-amber-300">
              Los turnos con numero <strong>0</strong> corresponden a instituciones del Estado y tienen
              prioridad sobre los demas.
            </p>
          </div>
        )}
        */}

        {/* Section heading */}
        <div className="mb-4 flex items-center gap-2">
          <LayoutGrid className="h-4 w-4 text-muted-foreground sm:hidden" />
          <List className="hidden h-4 w-4 text-muted-foreground sm:block" />
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Cola de turnos
          </h2>
        </div>

        {/* Card grid - visible on mobile */}
        <div className="grid grid-cols-1 gap-4 sm:hidden">
          {sortedTurnos.map((turno, index) => (
            <TurnoCard
              key={`${turno.turno_num}-${turno.contenedor_numero}`}
              turno={turno}
              isNext={turno.turno_num !== 0 && index === firstNonPriorityIndex}
            />
          ))}
        </div>

        {/* Table - visible on sm+ */}
        <div className="hidden sm:block">
          <TurnosTable turnos={sortedTurnos} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Puerto Seguro Fluvial &mdash; Te damos respaldo
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Powered by</span>
              <Image
                src="/images/logocba.jpg"
                alt="CBA"
                width={24}
                height={24}
                className="h-6 w-auto"
                priority
              />
              <span className="font-semibold text-foreground">CBA SA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
