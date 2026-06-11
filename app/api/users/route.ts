export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT id, name, email, role, status, created_at FROM users ORDER BY id');
    return NextResponse.json({ items: result.rows });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { id, name, email, role, status, password } = payload;
    
    // Default password to 'kelompok3' if not provided for now
    const userPassword = password || 'kelompok3';
    
    await pool.query(
      `INSERT INTO users (id, name, email, role, status, password, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [id, name, email, role || 'Operator', status || 'Active', userPassword]
    );
    
    const result = await pool.query('SELECT id, name, email, role, status FROM users WHERE id = $1', [id]);
    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const payload = await request.json();
    const { id, name, email, role, status } = payload;
    
    await pool.query(
      `UPDATE users SET name = $2, email = $3, role = $4, status = $5
       WHERE id = $1`,
      [id, name, email, role, status]
    );
    
    const result = await pool.query('SELECT id, name, email, role, status FROM users WHERE id = $1', [id]);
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
    
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
