const { Client } = require('pg');

const client = new Client({
  connectionString: 'postgresql://neondb_owner:npg_I7OuB8rxKmbZ@ep-orange-forest-a44tkobt-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  ssl: {
    rejectUnauthorized: false
  }
});

async function setup() {
  try {
    await client.connect();
    console.log('Connected to database.');

    // Create users table
    await client.query('DROP TABLE IF EXISTS users CASCADE');
    await client.query(`
      CREATE TABLE users (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        status VARCHAR(50) NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Created users table.');

    // Insert default accounts so the user can login
    await client.query(`
      INSERT INTO users (id, name, email, role, status, password)
      VALUES 
        ('U001', 'Admin Tessera', 'admintessera', 'Admin', 'Active', 'kelompok3'),
        ('U002', 'User Tessera', 'usertessera', 'Operator', 'Active', 'kelompok3')
      ON CONFLICT (id) DO NOTHING
    `);
    console.log('Inserted default auth users.');

    // Create notifications table
    await client.query('DROP TABLE IF EXISTS notifications CASCADE');
    await client.query(`
      CREATE TABLE notifications (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        vessel VARCHAR(255),
        message TEXT NOT NULL,
        tone VARCHAR(50) NOT NULL,
        badge VARCHAR(50) NOT NULL,
        is_read BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Created notifications table.');

    // Insert initial notifications
    await client.query(`
      INSERT INTO notifications (id, title, vessel, message, tone, badge, is_read, created_at)
      VALUES 
        ('n1', 'Severe Storm Warning', 'Arctic Voyager', 'Category 4 storm approaching vessel route. Recommend course adjustment.', 'critical', 'Critical', false, NOW() - INTERVAL '21 minutes'),
        ('n2', 'Engine Temperature High', 'Southern Cross', 'Main engine temperature exceeding normal operating range.', 'warning', 'Warning', false, NOW() - INTERVAL '15 minutes'),
        ('n3', 'Signal Strength Low', 'Indian Ocean', 'Satellite communication signal intermittent. Switching to backup.', 'info', 'Info', true, NOW() - INTERVAL '1 hour')
      ON CONFLICT (id) DO NOTHING
    `);
    console.log('Inserted default notifications.');

  } catch (error) {
    console.error('Setup failed:', error);
  } finally {
    await client.end();
    console.log('Database connection closed.');
  }
}

setup();
