import { jest } from "@jest/globals";
import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

jest.setTimeout(30000);
// Connect to test database
beforeAll(async () => {
    await connectTestDB();
});

// Clear database before each test
beforeEach(async () => {
    await clearTestDB();
});

// Disconnect after testing
afterAll(async () => {
    await closeTestDB();
});

describe("Fuel Order API Testing", () => {

    // Test case 1 - GET all fuel orders
    test("GET fuel orders", async () => {

        const response = await request(app)
            .get("/api/FuelOrder");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });

    // Test case 2 - POST fuel order
    test("POST fuel order", async () => {

        const newFuelOrder = {
            customerName: "Subbu",
            phone: "9876543210",
            fuelType: "Petrol",
            quantity: 10,
            address: "Pollachi"
        };

        const response = await request(app)
            .post("/api/FuelOrder")
            .send(newFuelOrder);

        expect(response.statusCode).toBe(201);

        expect(response.body.message).toBe(
            "Fuel order created successfully"
        );

        expect(response.body.order.customerName).toBe("Subbu");

    });

    // Test case 3 - PUT fuel order
    test("PUT fuel order", async () => {

        const newFuelOrder = {
            customerName: "Subbu",
            phone: "9876543210",
            fuelType: "Petrol",
            quantity: 10,
            address: "Pollachi"
        };

        // First create a fuel order
        const response = await request(app)
            .post("/api/FuelOrder")
            .send(newFuelOrder);

        const fuelOrderId = response.body.order._id;

        // Update the fuel order
        const updatedFuelOrder = {
            customerName: "Subbu",
            phone: "9876543210",
            fuelType: "Diesel",
            quantity: 20,
            address: "Coimbatore"
        };

        const result = await request(app)
            .put(`/api/FuelOrder/${fuelOrderId}`)
            .send(updatedFuelOrder);

        expect(result.statusCode).toBe(200);

        expect(result.body.message).toBe(
            "Fuel order updated successfully"
        );

        expect(result.body.order.fuelType).toBe("Diesel");

    });

    // Test case 4 - DELETE fuel order
    test("DELETE fuel order", async () => {

        const newFuelOrder = {
            customerName: "Subbu",
            phone: "9876543210",
            fuelType: "Petrol",
            quantity: 10,
            address: "Pollachi"
        };

        // First create a fuel order
        const response = await request(app)
            .post("/api/FuelOrder")
            .send(newFuelOrder);

        const fuelOrderId = response.body.order._id;

        // Delete the fuel order
        const result = await request(app)
            .delete(`/api/FuelOrder/${fuelOrderId}`);

        expect(result.statusCode).toBe(200);

        expect(result.body.message).toBe(
            "Fuel order deleted successfully"
        );

    });

    // Test case 5 - GET one fuel order
    test("GET one fuel order", async () => {

        const newFuelOrder = {
            customerName: "Subbu",
            phone: "9876543210",
            fuelType: "Petrol",
            quantity: 10,
            address: "Pollachi"
        };

        // Create a fuel order
        const response = await request(app)
            .post("/api/FuelOrder")
            .send(newFuelOrder);

        const fuelOrderId = response.body.order._id;

        // Fetch that fuel order
        const result = await request(app)
            .get(`/api/FuelOrder/${fuelOrderId}`);

        expect(result.statusCode).toBe(200);

        expect(result.body.customerName).toBe("Subbu");

    });

});
