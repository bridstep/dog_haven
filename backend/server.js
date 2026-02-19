// require('dotenv').config();

// const express = require('express');
// const mysql = require('mysql2');
// const cors = require('cors');
// const path = require('path');

// const PORT = process.env.PORT;

// const app = express();
// app.use(cors());
// app.use(express.json());

// const db = mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME
// });

// db.connect(err => {
//     if (err) {
//         console.error('Error connecting to MySQL:', err);
//         throw err;
//     }
//     console.log('Connected to MySQL');
// });

// // ===== API ROUTES =====

// // GET all dogs  and breeds
// app.get('/dogs', async (req, res) => {
//   try {
//     const [rows] = await db.promise().query(`
//       SELECT d.dogID, d.name, d.birthDate, d.adoptionStatus, d.fosterParentID,
//              GROUP_CONCAT(b.breedName SEPARATOR ', ') AS breeds
//       FROM Dogs d
//       LEFT JOIN Dog_Breeds db ON d.dogID = db.dogID
//       LEFT JOIN Breeds b ON db.breedID = b.breedID
//       GROUP BY d.dogID
//     `);
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// app.get('/adopters', async (req, res) => {
//   db.query('SELECT * FROM Adopters', (err, results) => {
//         if (err) return res.status(500).json(err);
//         res.json(results);
//     });
// });

// app.get('/adoptions', async (req, res) => {
//   db.query('SELECT * FROM Adoptions', (err, results) => {
//         if (err) return res.status(500).json(err);
//         res.json(results);
//     });
// });

// app.get('/breeds', async (req, res) => {
//   db.query('SELECT * FROM Breeds', (err, results) => {
//         if (err) return res.status(500).json(err);
//         res.json(results);
//     });
// });

// app.get('/foster_parents', async (req, res) => {
//   db.query('SELECT * FROM Foster_Parents', (err, results) => {
//         if (err) return res.status(500).json(err);
//         res.json(results);
//     });
// });

// // POST new dog
// app.post('/dogs', (req, res) => {
//     const { name, fosterParentID, adoptionStatus, birthDate } = req.body;
//     db.query(
//         'INSERT INTO Dogs (name, fosterParentID, adoptionStatus, birthDate) VALUES (?, ?, ?, ?)',
//         [name, fosterParentID || null, adoptionStatus, birthDate],
//         (err, results) => {
//             if (err) return res.status(500).json(err);
//             res.status(201).json({ dogID: results.insertId });
//         }
//     );
// });

// // DELETE dog by ID
// app.delete('/dogs/:id', (req, res) => {
//     const { id } = req.params;
//     db.query('DELETE FROM Dog_Breeds WHERE dogID = ?', [id], (err) => {
//         if (err) return res.status(500).json(err);
//         db.query('DELETE FROM Dogs WHERE dogID = ?', [id], (err2, results) => {
//             if (err2) return res.status(500).json(err2);
//             if (results.affectedRows === 0) return res.status(404).json({ error: 'Dog not found' });
//             res.status(204).send();
//         });
//     });
// });

// // ===== SERVE REACT FRONTEND (only in production) =====

// if (process.env.NODE_ENV === 'production') {
//     // Serve static React build
//     app.use(express.static(path.join(__dirname, '../frontend/dist')));

//     // Catch-all for React Router - must be LAST
//     app.use((req, res) => {
//         res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
//     });
// }

// // Start server
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const dogsRoutes = require('./routes/dogs');
const breedsRoutes = require('./routes/breeds');
const adoptersRoutes = require('./routes/adopters');
const adoptionsRoutes = require('./routes/adoptions');
const fosterParentsRoutes = require('./routes/fosterParents');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/dogs', dogsRoutes);
app.use('/breeds', breedsRoutes);
app.use('/adopters', adoptersRoutes);
app.use('/adoptions', adoptionsRoutes);
app.use('/foster_parents', fosterParentsRoutes);

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    app.use((req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
    });
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});