const db = require('../db');

// GET all adoptions
exports.getAllAdoptions = async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT * FROM Adoptions');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET a single adoption by ID
exports.getAdoptionById = async (req, res) => {
    const adoptionId = req.params.id;
    try {
        const [rows] = await db.promise().query(
            'SELECT * FROM Adoptions WHERE adoptionID = ?',
            [adoptionId]
        );
        if (!rows.length) return res.status(404).json({ error: 'Adoption not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CREATE a new adoption
exports.createAdoption = async (req, res) => {
    const { dogID, adopterID, adoptionDate } = req.body;
    try {
        const [result] = await db.promise().query(
            'INSERT INTO Adoptions (dogID, adopterID, adoptionDate) VALUES (?, ?, ?)',
            [dogID, adopterID, adoptionDate]
        );
        res.status(201).json({ adoptionID: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE an adoption
exports.updateAdoption = async (req, res) => {
    const adoptionId = req.params.id;
    const { dogID, adopterID, adoptionDate, returnDate } = req.body;
    try {
        const [result] = await db.promise().query(
            'UPDATE Adoptions SET dogID=?, adopterID=?, adoptionDate=?, returnDate=? WHERE adoptionID=?',
            [dogID, adopterID, adoptionDate, returnDate, adoptionId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Adoption not found' });
        res.json({ message: 'Adoption updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE an adoption
exports.deleteAdoption = async (req, res) => {
    const adoptionId = req.params.id;
    try {
        const [result] = await db.promise().query(
            'DELETE FROM Adoptions WHERE adoptionID=?',
            [adoptionId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Adoption not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};