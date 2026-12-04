"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sqlClient = void 0;
const pg_1 = require("pg");
const isDev = process.env.npm_lifecycle_event === "start:dev";
exports.sqlClient = new pg_1.Pool({
    host: isDev ? "localhost" : process.env.DB_HOST,
    port: isDev ? 5432 : Number(process.env.DB_PORT),
    database: isDev ? "postgres" : process.env.DB_DATABASE,
    user: isDev ? "postgres" : process.env.DB_USERNAME,
    password: isDev ? "123456" : process.env.DB_PASSWORD,
    max: 30,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
    ssl: {
        rejectUnauthorized: false,
    },
});
//# sourceMappingURL=slq.js.map