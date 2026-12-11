
export default {
    testEnvironment: "node",

    testMatch: ["**/tests/**/*.test.js"],

    transform: {},

    moduleNameMapper: {
        "^sanitize-html$": "<rootDir>/tests/mocks/sanitize-html.js"
    }
};
