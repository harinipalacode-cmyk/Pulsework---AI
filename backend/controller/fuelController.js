
import FuelOrder from "../model/FuelOrder.js"

// Get all fuel orders
export const getFuelOrders = async (req, res) => {
  const orders = await FuelOrder.find()
  res.status(200).json(orders)
}

// Add new fuel order
export const addFuelOrder = async (req, res) => {
  const order = await FuelOrder.create(req.body)
  res.status(201).json(order)
}

// Get one fuel order
export const getFuelOrder = async (req, res) => {
  const order = await FuelOrder.findById(req.params.id)

  if (!order) {
    return res.status(404).json({
      message: "Fuel order not found"
    })
  }

  res.status(200).json(order)
}

// Update fuel order
export const updateFuelOrder = async (req, res) => {
  const order = await FuelOrder.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )

  if (!order) {
    return res.status(404).json({
      message: "Fuel order not found"
    })
  }

  res.status(200).json(order)
}

// Delete fuel order
export const deleteFuelOrder = async (req, res) => {
  const order = await FuelOrder.findByIdAndDelete(req.params.id)

  if (!order) {
    return res.status(404).json({
      message: "Fuel order not found"
    })
  }

  res.status(200).json({
    message: "Fuel order deleted successfully",
    order
  })
}
