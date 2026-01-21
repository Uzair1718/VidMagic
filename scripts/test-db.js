const { Pool } = require('pg');

async function testConnection() {
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
    });

    try {
        console.log('Testing database connection...');
        const result = await pool.query('SELECT NOW()');
        console.log('✅ Database connection successful!');
        console.log('Server time:', result.rows[0].now);
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        process.exit(1);
    } finally {
        await pool.end();
    }
}

testConnection();
