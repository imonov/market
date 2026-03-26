import { Pool } from "pg";

export const pool = new Pool({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "1234",
    database: "market",
    onConnect: () => {
        console.log("ulandi");
    },
});
