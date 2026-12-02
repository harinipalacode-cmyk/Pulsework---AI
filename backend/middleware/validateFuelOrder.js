
function validateFuelOrder(req, res, next) {
    const { customerName, phone, fuelType, quantity, address } = req.body;
    const fuelQuantity = Number(quantity);

    if (
        typeof customerName !== "string" ||
        typeof phone !== "string" ||
        typeof fuelType !== "string" ||
        quantity === undefined ||
        quantity === "" ||
        typeof address !== "string"
    ) {
        return res.status(400).json({
            message: "invalid input"
        });
    }

    if (
        customerName.trim() === "" ||
        phone.trim() === "" ||
        fuelType.trim() === "" ||
        address.trim() === "" ||
        (fuelType !== "Petrol" && fuelType !== "Diesel") ||
        !Number.isFinite(fuelQuantity) ||
        fuelQuantity <= 0
    ) {
        return res.status(400).json({
            message: "invalid input"
        });
    }

    req.body.quantity = fuelQuantity;
    next();
}

export default validateFuelOrder;
