import { NextResponse } from "next/server"
import { TURNOS_API_HASH, TURNOS_API_URL } from "@/lib/turnos-config"

export async function GET() {
  try {
    const response = await fetch(TURNOS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ hash: TURNOS_API_HASH }),
      cache: "no-store",
    })

    if (!response.ok) {
      return NextResponse.json([], { status: 200 })
    }

    const rawText = await response.text()
    const parsed = rawText ? JSON.parse(rawText) : null

    if (Array.isArray(parsed)) {
      return NextResponse.json(parsed, { status: 200 })
    }

    if (parsed && Array.isArray(parsed.d)) {
      return NextResponse.json(parsed.d, { status: 200 })
    }

    if (parsed && Array.isArray(parsed.data)) {
      return NextResponse.json(parsed.data, { status: 200 })
    }

    return NextResponse.json([], { status: 200 })
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
