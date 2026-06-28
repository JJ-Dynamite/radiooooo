import { NextRequest, NextResponse } from 'next/server'
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const era = searchParams.get('era') || '1950s'
  const country = searchParams.get('country') || 'US'
  const res = await fetch(`http://localhost:3001/music?era=${era}&country=${country}`)
  const data = await res.json()
  return NextResponse.json(data)
}
