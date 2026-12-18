import { NextResponse } from 'next/server'

// Website forms (enquiries and mailing list) post here. This hands each message to the pub's own
// Google Apps Script, which emails it to info@gogginspub.com and keeps mailing-list sign-ups in a
// Google Sheet. The script is in forms/google-apps-script.gs. Until its web app address is set,
// this returns 503 and the page falls back to opening the visitor's email app, as before.
const SCRIPT_URL = process.env.FORM_SCRIPT_URL || ''

export const dynamic = 'force-dynamic'

const clip = (v: unknown, n: number) => String(v ?? '').slice(0, n)
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

export async function POST(req: Request) {
  let d: Record<string, unknown>
  try {
    d = await req.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  // Hidden spam-trap field: people never see it, bots fill it in. Pretend it worked.
  if (d.website) return NextResponse.json({ ok: true })

  const email = clip(d.email, 200).trim()
  if (!isEmail(email)) return NextResponse.json({ ok: false, error: 'email' }, { status: 400 })
  if (!SCRIPT_URL) return NextResponse.json({ ok: false, error: 'not-set-up' }, { status: 503 })

  const lines = (Array.isArray(d.lines) ? d.lines : []).slice(0, 20).map((l) => clip(l, 2000))
  const payload = { kind: clip(d.kind, 60), name: clip(d.name, 100), email, lines }
  try {
    const r = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      cache: 'no-store',
    })
    const j = await r.json().catch(() => ({}))
    if (!j || !j.ok) throw new Error('script refused')
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: 'send' }, { status: 502 })
  }
}
