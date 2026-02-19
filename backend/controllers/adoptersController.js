const db = require('../db');

// GET all adopters
exports.getAllAdopters = async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT * FROM Adopters');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET a single adopter by ID
exports.getAdopterById = async (req, res) => {
    const adopterId = req.params.id;
    try {
        const [rows] = await db.promise().query(
            'SELECT * FROM Adopters WHERE adopterID = ?',
            [adopterId]
        );
        if (!rows.length) return res.status(404).json({ error: 'Adopter not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CREATE a new adopter
exports.createAdopter = async (req, res) => {
    const { firstName, lastName, email, phone } = req.body; // adjust fields as per your table
    try {
        const [result] = await db.promise().query(
            'INSERT INTO Adopters (firstName, lastName, email, phone) VALUES (?, ?, ?, ?)',
            [firstName, lastName, email, phone]
        );
        res.status(201).json({ adopterID: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE an existing adopter
exports.updateAdopter = async (req, res) => {
    const adopterId = req.params.id;
    const { firstName, lastName, email, phone } = req.body;
    try {
        const [result] = await db.promise().query(
            'UPDATE Adopters SET firstName=?, lastName=?, email=?, phone=? WHERE adopterID=?',
            [firstName, lastName, email, phone, adopterId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Adopter not found' });
        res.json({ message: 'Adopter updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE an adopter
exports.deleteAdopter = async (req, res) => {
    const adopterId = req.params.id;
    try {
        const [result] = await db.promise().query(
            'DELETE FROM Adopters WHERE adopterID=?',
            [adopterId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Adopter not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};