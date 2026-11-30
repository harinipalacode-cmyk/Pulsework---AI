
const validateFuelOrder = (req, res, next) => {
    const { customerName, phone, fuelType, quantity, address } = req.body

    if (
        typeof customerName !== "string" ||
        typeof phone !== "string" ||
        typeof fuelType !== "string" ||
        typeof quantity !== "number" ||
        typeof address !== "string"
    ) {
        return res.status(400).json({
            message: "Invalid input",
            success: false
        })
    }

    if (
        customerName.trim() === "" ||
        phone.trim() === "" ||
        address.trim() === "" ||
        (fuelType !== "Petrol" && fuelType !== "Diesel") ||
        quantity <= 0
    ) {
        return res.status(400).json({
            message: "Invalid fuel order details",
            success: false
        })
    }

    next()
}

export default validateFuelOrder
