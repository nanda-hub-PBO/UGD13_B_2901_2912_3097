export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50')
    return NextResponse.json({ items: result.rows })
  } catch (error: any) {
    try {
      const result2 = await pool.query('SELECT * FROM logs ORDER BY created_at DESC LIMIT 50')
      return NextResponse.json({ items: result2.rows })
    } catch (e2: any) {
      return NextResponse.json({ error: error.message, fallback: e2.message }, { status: 500 })
    }
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const { type, title, actor, detail } = payload
    
    // Generate an ID like A + timestamp + random
    const newId = `A${Date.now()}${Math.floor(Math.random() * 1000)}`
    
    await pool.query(
      `INSERT INTO activity_logs (id, type, title, actor, detail, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())`,
      [newId, type || 'action', title, actor || 'Admin', detail || '']
    )
    
    return NextResponse.json({ success: true, id: newId })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
