export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { username, password } = payload;
    
    // Check if the user exists with matching password
    // We treat 'email' or 'name' or 'id' as the username for flexibility
    const result = await pool.query(
      `SELECT id, name, email, role, status FROM users 
       WHERE (email = $1 OR name = $1 OR id = $1) AND password = $2`,
      [username, password]
    );
    
    if (result.rows.length > 0) {
      const user = result.rows[0];
      
      if (user.status !== 'Active') {
        return NextResponse.json({ success: false, message: 'akun tidak aktif' }, { status: 403 });
      }

      return NextResponse.json({ 
        success: true, 
        user: {
          username: user.email,
          role: user.role.toLowerCase(), // frontend expects 'admin' or 'operator'
          name: user.name,
          id: user.id
        }
      });
    } else {
      return NextResponse.json({ success: false, message: 'username atau password salah' }, { status: 401 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
