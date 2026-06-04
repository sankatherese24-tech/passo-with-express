const express = require('express');
const router = express.Router();
const {
    getAllFares,
    getFareById,
    searchFares,
    createFare,
    updateFare,
    deleteFare
} = require('../data/fares');
const { validateFare } = require('../middleware/validation');

//Get /api/fares - Get all or search
router.get('/', (req, res) => {
    const results  = searchFares(req.query);
    res.json({
        count: results.length,
        data: results
    });
});

//Get /api/fares/:id - Get specific fare
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const fare = getFareById(id);
   
    if (fare) {
        res.json(fare);
    } else {
        res.status(404).json({
            error: 'Not Found',
            message: `Fare with ID ${id} not found`
        });
    }
});

//Post /api/fares - Create new fare
router.post('/', validateFare, (req, res) => {
    const newFare = createFare(req.body);
    res.status(201).json(newFare);
});

//Put /api/fares/:id - Update fare
router.put('/:id', validateFare, (req, res) => {
    const id = parseInt(req.params.id);
    const updatedFare = updateFare(id, req.body);

    if (updatedFare) {
        res.json(updatedFare);
    } else {
        res.status(404).json({
            error: 'Not Found',
            message: `Fare with ID ${id} not found`
        });
    }
});

//Delete /api/fares/:id - Delete fare
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const deleted = deleteFare(id);

    if (deleted) {
        res.status(204).send();
    } else {
        res.status(404).json({
            error: 'Not Found',
            message: `Fare with ID ${id} not found`
        });
    }   
});

module.exports = router;
