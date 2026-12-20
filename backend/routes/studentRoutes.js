const express = require('express');
const router = express.Router();
const db = require('../database');

// Add Student
router.post('/add', (req, res) => {
    const { name, email, class: studentClass, stream } = req.body;

    if (!name || !email || !studentClass || !stream) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    try {
        const stmt = db.prepare(
            'INSERT INTO students (name, email, class, stream) VALUES (?, ?, ?, ?)'
        );

        const result = stmt.run(name, email, studentClass, stream);

        res.status(201).json({
            message: 'Student added successfully',
            id: result.lastInsertRowid
        });
    } catch (error) {
        res.status(400).json({
            message: 'Email already exists or invalid data'
        });
    }
});

// Get All Students
router.get('/', (req, res) => {
    try {
        const students = db.prepare(
            'SELECT * FROM students'
        ).all();

        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching students'
        });
    }
});

// Update Student
router.put('/update/:id', (req, res) => {
    const { name, email, class: studentClass, stream } = req.body;
    const { id } = req.params;

    try {
        const result = db.prepare(
            'UPDATE students SET name = ?, email = ?, class = ?, stream = ? WHERE id = ?'
        ).run(name, email, studentClass, stream, id);

        if (result.changes === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student updated successfully'
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error updating student'
        });
    }
});

// Delete Student
router.delete('/delete/:id', (req, res) => {
    const { id } = req.params;

    try {
        const result = db.prepare(
            'DELETE FROM students WHERE id = ?'
        ).run(id);

        if (result.changes === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting student'
        });
    }
});

// Search and Filter Students
router.get('/search', (req, res) => {
    const { search, class: studentClass, stream } = req.query;

    let query = 'SELECT * FROM students WHERE 1=1';
    let values = [];

    if (search) {
        query += ' AND (name LIKE ? OR email LIKE ?)';
        values.push('%' + search + '%', '%' + search + '%');
    }

    if (studentClass) {
        query += ' AND class = ?';
        values.push(studentClass);
    }

    if (stream) {
        query += ' AND stream = ?';
        values.push(stream);
    }

    try {
        const students = db.prepare(query).all(...values);
        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: 'Error searching students'
        });
    }
});

module.exports = router;