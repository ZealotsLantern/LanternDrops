import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("Missing DATABASE_URL in .env");
}

export const db = new Pool({
  connectionString: databaseUrl
});

export async function testDatabaseConnection(): Promise<void> {
  const result = await db.query("SELECT NOW()");
  console.log("Database connected at:", result.rows[0].now);
}
