const express = require('express');

const app = express();

app.use(express.json());

// GET
app.get('/users', (req, res) => {
    res.json([{ id: 1, name: 'Sam' }]);
});

// GET by ID
app.get('/users/:yerumai', (req, res) => {
    res.json({
        id: req.params.yerumai,
        name: 'John'
    });  
});

// POST
app.post('/users', (req, res) => {
    console.log("this is coming")
    res.status(201).json({body:req.body});
});

// PUT
app.put('/users/:id', (req, res) => {
    res.json({
        id: req.params.id,
        ...req.body
    });
});

// PATCH
app.patch('/users/:id', (req, res) => {
    res.json({
        id: req.params.id,
        updated: req.body
    });
});

// DELETE
app.delete('/users/:id', (req, res) => {
    res.json({
        message: 'Deleted successfully'
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});