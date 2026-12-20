const express = require('express');
const cors = require('cors');
const db = require('./database');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Student Dashboard Backend is Running!');
});

app.use('/api/students', studentRoutes);

app.listen(5000, () => {
    console.log('Server running on port 5000');
});