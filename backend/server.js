require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const db = require('./db');

const dogsRoutes = require('./routes/dogs');
const breedsRoutes = require('./routes/breeds');
const adoptersRoutes = require('./routes/adopters');
const adoptionsRoutes = require('./routes/adoptions');
const fosterParentsRoutes = require('./routes/fosterParents');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
}

app.use('/api/dogs', dogsRoutes);
app.use('/api/breeds', breedsRoutes);
app.use('/api/adopters', adoptersRoutes);
app.use('/api/adoptions', adoptionsRoutes);
app.use('/api/foster_parents', fosterParentsRoutes);

app.post('/api/reset', async (req, res) => {
    try {
        await db.promise().query('CALL ResetDogHavenDatabase()');
        res.json({ message: 'Database reset successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Reset failed' });
    }
});

if (process.env.NODE_ENV === 'production') {
    app.use((req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
    });
}

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});