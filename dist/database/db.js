"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
exports.testDatabaseConnection = testDatabaseConnection;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error("Missing DATABASE_URL in .env");
}
exports.db = new pg_1.Pool({
    connectionString: databaseUrl
});
async function testDatabaseConnection() {
    const result = await exports.db.query("SELECT NOW()");
    console.log("Database connected at:", result.rows[0].now);
}
