const validateFare = (req, res, next) => {
    const {from, to, vehicleType, price} = req.body;

    // Check required fields
    if (!from || !to || !vehicleType || !price) {
        return res.status(400).json({
            error: 'Bad request',
            message: 'Missing required fields: from, to, vehicleType, price'});
    }

    // Validate price
    if (typeof price !== 'number' || price <= 0) {
        return res.status(400).json({
            error: 'Bad request',
            message: 'Price must be a positive number'});
    }

    // Validate from !== to
    if (from.toLowerCase() === to.toLowerCase()) {
    return res.status(400).json({
        error: 'Bad request',
        message: 'From and To locations must be diffrent'});
    }

    // valid vehicle types
    const validVehicleTypes = ['Taxi', 'Bus', 'Gelegele', '7-seater'];
    if (!validVehicleTypes.includes(vehicleType.toLowerCase())) {
        return res.status(400).json({
            error: 'Bad request',
            message: 'Vehicle type must be one of: Taxi, Bus, Gelegele, 7-seater'});
    }

    next(); // Validation passed
    };

module.exports = {validateFare};