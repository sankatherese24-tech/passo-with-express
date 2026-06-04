const express = require('express');
const fareRoutes = require('./routes/fares');

const app = express();
const PORT = 3000;


// Middleware
app.use(express.json());

//Logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

//Root endpoint
app.get('/', (req, res) => {
    res.json({
        name: 'Passenger Fare API',
        version: '1.0.0',
        description: 'Public Transportation Fare System for The Gambia',
        endpoints: {
            'GET /api/fares': 'Get all fares (supports ?from=X&to=Y&vehicleType=Z)',
            'GET /api/fares/:id': 'Get specific fare',
            'POST /api/fares': 'Create new fare',
            'PUT /api/fares/:id': 'Update fare',
            'DELETE /api/fares/:id': 'Delete fare'
        }   
    });
});

//Mount fare routes
app.use('/api/fares', fareRoutes);

//404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: `Route ${req.method} ${req.url} does not exist`  
    });
});

//Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

//Start server
app.listen(PORT, () => {
    console.log('╔════════════════════════════════════════════════╗');
    console.log('║ PASSO Fare API (Express Version) ║');
    console.log('╚════════════════════════════════════════════════╝');
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log('📝 API Documentation: http://localhost:${PORT}/');
    console.log('Press Ctrl+C to stop\n');
});