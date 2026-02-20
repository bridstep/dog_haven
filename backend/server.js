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