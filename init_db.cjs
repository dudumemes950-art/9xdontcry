const { Client } = require('pg');

const connectionString = process.argv[2];

const client = new Client({
  connectionString,
});

async function run() {
  try {
    await client.connect();
    console.log("Connected directly to DB");

    // Let's create a simpler table that stores generic configs as JSON
    const query = `
      CREATE TABLE IF NOT EXISTS site_config (
        id integer PRIMARY KEY DEFAULT 1,
        data jsonb NOT NULL
      );
      
      -- Insert default if empty
      INSERT INTO site_config (id, data) VALUES (1, '{}') ON CONFLICT (id) DO NOTHING;
    `;
    
    await client.query(query);
    console.log("Table created successfully");

    // Also we need to make sure anonymous users can read/write it for easy development unless we want to disable RLS
    await client.query(`
      ALTER TABLE site_config DISABLE ROW LEVEL SECURITY;
    `);
    console.log("RLS disabled for site_config so we can easily edit it from frontend");

  } catch(e) {
    console.error("DB setup error", e);
  } finally {
    await client.end();
  }
}

run();
