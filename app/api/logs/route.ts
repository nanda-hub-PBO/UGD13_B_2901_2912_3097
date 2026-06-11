export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM logs ORDER BY created_at DESC LIMIT 50');
    return NextResponse.json({ items: result.rows });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { vessel_id, type, title, actor, detail } = payload;
    
    const newId = `L${Date.now()}${Math.floor(Math.random() * 1000)}`;
    
    await pool.query(
      `INSERT INTO logs (id, vessel_id, type, title, actor, detail, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())`,
      [newId, vessel_id || null, type || 'info', title, actor || 'System', detail || '']
    );
    
    const result = await pool.query('SELECT * FROM logs WHERE id = $1', [newId]);
    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
