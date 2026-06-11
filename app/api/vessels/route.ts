export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT v.*, r.code as route_code, r.name as route_name 
      FROM vessels v 
      LEFT JOIN routes r ON v.route_id = r.id 
      ORDER BY v.id
    `);
    
    // Map data back to match the old constants.ts shape so UI won't break
    const items = result.rows.map(row => ({
      ...row,
      route: row.route_name || row.route_id
    }));
    
    return NextResponse.json({ items });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x, y } = payload;
    
    const captainNameMatch = captain?.match(/^(?:Capt\.?\s*)?([a-zA-Z\s]+)$/i);
    const captainName = captainNameMatch ? captainNameMatch[1].trim().toLowerCase() : captain?.trim().toLowerCase();
    const vesselName = name?.trim().toLowerCase();
    
    if (captainName && vesselName && captainName === vesselName) {
      return NextResponse.json({ message: 'Nama kapal tidak boleh sama dengan nama kapten.' }, { status: 400 });
    }
    
    await pool.query(
      `INSERT INTO vessels (id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x, y, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())`,
      [id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x || 0, y || 0]
    );
    
    const result = await pool.query('SELECT * FROM vessels WHERE id = $1', [id]);
    return NextResponse.json({ success: true, item: result.rows[0] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const payload = await request.json();
    const { id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x, y } = payload;
    
    const captainNameMatch = captain?.match(/^(?:Capt\.?\s*)?([a-zA-Z\s]+)$/i);
    const captainName = captainNameMatch ? captainNameMatch[1].trim().toLowerCase() : captain?.trim().toLowerCase();
    const vesselName = name?.trim().toLowerCase();
    
    if (captainName && vesselName && captainName === vesselName) {
      return NextResponse.json({ message: 'Nama kapal tidak boleh sama dengan nama kapten.' }, { status: 400 });
    }
    
    await pool.query(
      `UPDATE vessels SET 
        name = $2, status = $3, route_id = $4, eta = $5, type = $6, 
        captain = $7, location = $8, speed = $9, lat = $10, lng = $11, 
        x = $12, y = $13, updated_at = NOW()
       WHERE id = $1`,
      [id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x || 0, y || 0]
    );
    
    const result = await pool.query('SELECT * FROM vessels WHERE id = $1', [id]);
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
    
    await pool.query('DELETE FROM vessels WHERE id = $1', [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
