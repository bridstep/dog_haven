const db = require('../db');

exports.getAllDogs = async (req, res) => {
    try {
        const [rows] = await db.promise().query(`
            SELECT d.dogID, d.name, d.birthDate, d.adoptionStatus, d.fosterParentID,
                   GROUP_CONCAT(b.breedName SEPARATOR ', ') AS breeds
            FROM Dogs d
            LEFT JOIN Dog_Breeds dbb ON d.dogID = dbb.dogID
            LEFT JOIN Breeds b ON dbb.breedID = b.breedID
            GROUP BY d.dogID
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getDogById = async (req, res) => {
    try {
        const [rows] = await db.promise().query(
            'SELECT * FROM Dogs WHERE dogID = ?',
            [req.params.id]
        );
        if (!rows.length) return res.status(404).json({ error: 'Dog not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createDog = async (req, res) => {
    const { name, fosterParentID, adoptionStatus, birthDate, breeds } = req.body;

    try {
        // Call the stored procedure
        const [rows] = await db.promise().query(
            'CALL dh_CreateDog(?, ?, ?, ?)',
            [name, fosterParentID || null, adoptionStatus, birthDate]
        );

        // rows[0] contains the SELECT LAST_INSERT_ID()
        const dogID = rows[0][0].newDogID;

        // Insert dog breeds
        for (const breedID of breeds) {
            await db.promise().query(
                'INSERT INTO Dog_Breeds (dogID, breedID) VALUES (?, ?)',
                [dogID, breedID]
            );
        }

        res.status(201).json({ dogID });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

exports.updateDog = async (req, res) => {
    const { name, fosterParentID, adoptionStatus, birthDate } = req.body;
    try {
        const [result] = await db.promise().query(
            'UPDATE Dogs SET name=?, fosterParentID=?, adoptionStatus=?, birthDate=? WHERE dogID=?',
            [name, fosterParentID || null, adoptionStatus, birthDate, req.params.id]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Dog not found' });
        res.json({ message: 'Dog updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteDog = async (req, res) => {
    try {
        await db.promise().query('DELETE FROM Dog_Breeds WHERE dogID = ?', [req.params.id]);
        const [result] = await db.promise().query(
            'DELETE FROM Dogs WHERE dogID = ?',
            [req.params.id]
        );
        if (!result.affectedRows) return res.status(404).json({ error: 'Dog not found' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};