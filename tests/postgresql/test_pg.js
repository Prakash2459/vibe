import pkg from 'pg';
const { Client } = pkg;

const connectionString = "postgresql://admin:secret123@localhost:5433/mydb";

async function testConnection() {
  const client = new Client({
    connectionString,
  });

  try {
    await client.connect();
    console.log("✅ Connection successful!");

    const res = await client.query("SELECT version();");
    console.log("PostgreSQL version:", res.rows[0].version);
  } catch (err) {
    console.error("❌ Connection failed:");
    console.error(err.message);
  } finally {
    await client.end();
    console.log("🔒 Connection closed.");
  }
}

testConnection();
