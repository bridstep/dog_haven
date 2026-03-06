const mysql = require('mysql2');

function createConnection() {
    const connection = mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        multipleStatements: true
    });

    connection.connect(err => {
        if (err) {
            console.error('MySQL connection failed, retrying in 5s...', err);
            setTimeout(createConnection, 5000);
        } else {
            console.log('Connected to MySQL');
        }
    });

    connection.on('error', err => {
        console.error('MySQL error:', err);

        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.log('Reconnecting to MySQL...');
            createConnection();
        } else {
            throw err;
        }
    });

    return connection;
}

const db = createConnection();

module.exports = db;
