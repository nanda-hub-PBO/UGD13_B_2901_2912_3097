const { Pool } = require('pg');
const pool = new Pool({ connectionString: 'postgresql://neondb_owner:npg_I7OuB8rxKmbZ@ep-orange-forest-a44tkobt-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require' });
Promise.all([
  pool.query("UPDATE vessels SET x = 30, y = 80 WHERE id = 'V008'"),
  pool.query("UPDATE vessels SET x = 80, y = 40 WHERE id = 'V009'")
]).then(() => {
  console.log('Updated');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
