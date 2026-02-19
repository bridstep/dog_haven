const db = require('../db');

// GET all foster parents
exports.getAllFosterParents = async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT * FROM Foster_Parents');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET a single foster parent by ID
exports.getFosterParentById = async (req, res) => {
    const fosterParentId = req.params.id;
    try {
        const [rows] = await db.promise().query(
            'SELECT * FROM Foster_Parents WHERE fosterParentID = ?',
            [fosterParentId]
        );
        if (!rows.length) return res.status(404).json({ error: 'Foster Parent not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CREATE a new foster parent
exports.createFosterParent = async (req, res) => {
    const { name, email, phone } = req.body;
    try {
        const [result] = await db.promise().query(
            'INSERT INTO Foster_Parents (name, email, phone) VALUES (?, ?, ?)',
            [name, email, phone]
        );
        res.status(201).json({ fosterParentID: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// UPDATE a foster parent
exports.updateFosterParent = async (req, res) => {
    const fosterParentId = req.params.id;
    const { firstName, lastName, email, phone } = req.body;
    try {
        const [result] = await db.promise().query(
            'UPDATE Foster_Parents SET firstName=?, lastName=?, email=?, phone=? WHERE fosterParentID=?',
            [firstName, lastName, email, phone, fosterParentId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Foster Parent not found' });
        res.json({ message: 'Foster Parent updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE a foster parent
exports.deleteFosterParent = async (req, res) => {
    const fosterParentId = req.params.id;
    try {
        const [result] = await db.promise().query(
            'DELETE FROM Foster_Parents WHERE fosterParentID=?',
            [fosterParentId]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Foster Parent not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};