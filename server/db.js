import mysql from "mysql2/promise";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const envFile = resolve(import.meta.dirname, ".env");
if (existsSync(envFile)) {
    process.loadEnvFile(envFile);
}

const env = process.env;
let serverPublicKey;
if (env.DB_PUBLIC_KEY) {
    const keyFile = resolve(import.meta.dirname, env.DB_PUBLIC_KEY);
    serverPublicKey = readFileSync(keyFile, "utf8");
}

export const db = mysql.createPool({
    host: env.DB_HOST || "127.0.0.1",
    port: Number(env.DB_PORT || 3306),
    database: env.DB_NAME || "billsplit",
    user: env.DB_USER || "billsplit",
    password: env.DB_PASSWORD,
    serverPublicKey,
    dateStrings: true,
});

export async function transaction(runQueries) {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();
        const result = await runQueries(connection);
        await connection.commit();
        return result;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}
