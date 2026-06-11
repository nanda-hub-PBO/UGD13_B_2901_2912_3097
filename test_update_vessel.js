const { Pool } = require('pg');

let connectionString = process.env.POSTGRES_URL || "postgresql://neondb_owner:npg_I7OuB8rxKmbZ@ep-orange-forest-a44tkobt-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";
if (connectionString && connectionString.includes('?')) {
  connectionString = connectionString.split('?')[0];
}

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function run() {
  try {
    await pool.query("UPDATE vessels SET name = 'Pacific Explorer (REAL DB!)' WHERE id = 'V001'");
    console.log("Successfully updated Pacific Explorer name in DB!");
  } catch (e) {
    console.error(e);
  } finally {
    await pool.end();
  }
}

run();
