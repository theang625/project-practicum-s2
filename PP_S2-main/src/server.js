// 1. Change 'require' to 'import'
import mysql from 'mysql2/promise';

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "Dara0966705249",
  database: "SS_P2",
};

async function checkConnection() {
  try {
    // 2. Create the connection
    const connection = await mysql.createConnection(dbConfig);
    
    console.log("✅ Connected to MySQL database successfully!");
    
    // 3. Test a simple query
    const [rows] = await connection.execute('SELECT 1 + 1 AS result');
    console.log("Test Query Result:", rows[0].result); // Should show '2'

    await connection.end(); 
  } catch (err) {
    console.error("❌ Database connection failed:");
    console.error(err.message);
  }
}

checkConnection();
export default dbConfig;