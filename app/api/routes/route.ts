export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT * FROM routes ORDER BY id');
    return NextResponse.json({ items: result.rows });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { id, code, name, duration } = payload;
    
    await pool.query(
      `INSERT INTO routes (id, code, name, duration, created_at, updated_at)
       VALUES ($1, $2, $3, $4, NOW(), NOW())`,
      [id, code, name, duration]
    );
    
    const result = await pool.query('SELECT * FROM routes WHERE id = $1', [id]);
    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const payload = await request.json();
    const { id, code, name, duration } = payload;
    
    await pool.query(
      `UPDATE routes SET 
        code = $2, name = $3, duration = $4, updated_at = NOW()
       WHERE id = $1`,
      [id, code, name, duration]
    );
    
    const result = await pool.query('SELECT * FROM routes WHERE id = $1', [id]);
    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }
    
    await pool.query('DELETE FROM routes WHERE id = $1', [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
