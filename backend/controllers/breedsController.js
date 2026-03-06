const db = require('../db');

exports.getAll = async (req, res) => {
    try {
        const [rows] = await db.promise().query('SELECT * FROM Breeds');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.create = async (req, res) => {
    try {
        const { breedName, description } = req.body;
        const [result] = await db.promise().query(
            'INSERT INTO Breeds (breedName, description) VALUES (?, ?)',
            [breedName, description]
        );
        res.status(201).json({ breedID: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const [result] = await db.promise().query(
            'UPDATE Breeds SET breedName = ?, description = ? WHERE breedID = ?',
            [req.body.breedName, req.body.description, req.params.id]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
        res.json({ message: 'Updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.remove = async (req, res) => {
    try {
        const [result] = await db.promise().query(
            'DELETE FROM Breeds WHERE breedID=?',
            [req.params.id]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};