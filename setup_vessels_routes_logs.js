const { Pool } = require('pg');

let connectionString = process.env.POSTGRES_URL || "postgresql://neondb_owner:npg_I7OuB8rxKmbZ@ep-orange-forest-a44tkobt-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

if (connectionString && connectionString.includes('?')) {
  connectionString = connectionString.split('?')[0];
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

const defaultRoutes = [
  { id: 'R001', code: 'SG-JP', name: 'Singapore - Tokyo', duration: 48 },
  { id: 'R002', code: 'EU-AS', name: 'Rotterdam - Rotterdam Port', duration: 71 }, // Mock destination
  { id: 'R003', code: 'AS-ME', name: 'Mumbai - Dubai', duration: 35 },
  { id: 'R004', code: 'EU-IS', name: 'Oslo - Reykjavik', duration: 12 },
  { id: 'R005', code: 'AU-AS', name: 'Sydney Drydock - Sydney', duration: 52 },
  { id: 'R006', code: 'EU-EU', name: 'Athens - Valletta', duration: 24 }
];

const defaultVessels = [
  {
    id: 'V001', name: 'Pacific Explorer', status: 'En Route', route_id: 'R001',
    eta: '2h 15m', type: 'Container Ship', captain: 'Capt. John Smith',
    location: 'Pacific Ocean', speed: '18.5 kn', lat: '35.6762', lng: '139.6503', x: 54, y: 22
  },
  {
    id: 'V002', name: 'Atlantic Star', status: 'In Port', route_id: 'R002',
    eta: 'Docked', type: 'Bulk Carrier', captain: 'Capt. Maria Santos',
    location: 'Rotterdam Port', speed: '0 kn', lat: '51.9244', lng: '4.4777', x: 47, y: 36
  },
  {
    id: 'V003', name: 'Indian Ocean', status: 'En Route', route_id: 'R003',
    eta: '5h 42m', type: 'Oil Tanker', captain: 'Capt. Ahmed Hassan',
    location: 'Arabian Sea', speed: '21.2 kn', lat: '25.2048', lng: '55.2708', x: 54, y: 31
  },
  {
    id: 'V004', name: 'Arctic Voyager', status: 'Delayed', route_id: 'R004',
    eta: '12h 30m', type: 'Container Ship', captain: 'Capt. Lars Olsen',
    location: 'North Atlantic', speed: '8.3 kn', lat: '64.1466', lng: '-21.9426', x: 24, y: 63
  },
  {
    id: 'V005', name: 'Southern Cross', status: 'Maintenance', route_id: 'R005',
    eta: '48h', type: 'Bulk Carrier', captain: 'Capt. James Wilson',
    location: 'Sydney Drydock', speed: '0 kn', lat: '-33.8688', lng: '151.2093', x: 74, y: 70
  },
  {
    id: 'V006', name: 'Mediterranean', status: 'En Route', route_id: 'R006',
    eta: '3h 55m', type: 'Container Ship', captain: 'Capt. Sofia Romano',
    location: 'Mediterranean Sea', speed: '19.8 kn', lat: '35.8989', lng: '14.5146', x: 50, y: 33
  }
];

async function setup() {
  const client = await pool.connect();
  try {
    console.log('Dropping existing tables...');
    await client.query(`DROP TABLE IF EXISTS logs CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS vessels CASCADE;`);
    await client.query(`DROP TABLE IF EXISTS routes CASCADE;`);

    console.log('Creating routes table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS routes (
        id VARCHAR(20) PRIMARY KEY,
        code VARCHAR(50) NOT NULL,
        name VARCHAR(255) NOT NULL,
        duration NUMERIC,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Creating vessels table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS vessels (
        id VARCHAR(20) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        status VARCHAR(50),
        route_id VARCHAR(20) REFERENCES routes(id) ON DELETE SET NULL,
        eta VARCHAR(50),
        type VARCHAR(100),
        captain VARCHAR(255),
        location VARCHAR(255),
        speed VARCHAR(50),
        lat VARCHAR(50),
        lng VARCHAR(50),
        x INT,
        y INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Creating logs table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS logs (
        id VARCHAR(50) PRIMARY KEY,
        vessel_id VARCHAR(20) REFERENCES vessels(id) ON DELETE CASCADE,
        type VARCHAR(50),
        title VARCHAR(255) NOT NULL,
        actor VARCHAR(255),
        detail TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    // Check if activity_logs exist to keep backward compatibility or we just use it
    await client.query(`
      CREATE TABLE IF NOT EXISTS activity_logs (
        id VARCHAR(50) PRIMARY KEY,
        type VARCHAR(50),
        title VARCHAR(255) NOT NULL,
        actor VARCHAR(255),
        detail TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Inserting default routes...');
    for (const route of defaultRoutes) {
      await client.query(`
        INSERT INTO routes (id, code, name, duration) 
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (id) DO NOTHING;
      `, [route.id, route.code, route.name, route.duration]);
    }

    console.log('Inserting default vessels...');
    for (const vessel of defaultVessels) {
      await client.query(`
        INSERT INTO vessels (id, name, status, route_id, eta, type, captain, location, speed, lat, lng, x, y) 
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
        ON CONFLICT (id) DO NOTHING;
      `, [vessel.id, vessel.name, vessel.status, vessel.route_id, vessel.eta, vessel.type, vessel.captain, vessel.location, vessel.speed, vessel.lat, vessel.lng, vessel.x, vessel.y]);
    }

    console.log('Tables created and populated successfully!');
  } catch (error) {
    console.error('Error creating tables:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

setup();
