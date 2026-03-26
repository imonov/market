import { pool } from "../config/database.config.js";

export const TABLE_SCHEMA = `

    CREATE TABLE categories(
        id SERIAL PRIMARY KEY,
        name VARCHAR(64) NOT NULL,
        category_id INT REFERENCES categories(id),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT null
    );


    CREATE TABLE products (
        id SERIAL PRIMARY KEY,
        title VARCHAR(128) NOT NULL,
        description TEXT NOT NULL,
        count INT DEFAULT 0,
        price INT DEFAULT 0,
        category_id INT REFERENCES categories(id)
    );
`;

async function migrate() {
    try {
        await pool.query(TABLE_SCHEMA);
        console.log("All tables migrated ✅");
    } catch (error) {
        console.log("Migration failed ❌");
        console.log(error);
    }
}

await migrate();
