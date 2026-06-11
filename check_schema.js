const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_I7OuB8rxKmbZ@ep-orange-forest-a44tkobt-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require',
  ssl: { rejectUnauthorized: false }
});

pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'cargo'")
  .then(res => {
    console.log(res.rows.map(r => r.column_name).join(', '));
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
