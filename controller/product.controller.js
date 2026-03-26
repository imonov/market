import { pool } from "../config/database.config.js";

export async function getAllProducts(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM products;`);
    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createProduct(req, res) {
    const { title, description, count, price, category_id } = req.body;

    try {
        await pool.query(
            `INSERT INTO products (title, description, count, price, category_id) 
            VALUES ($1, $2, $3, $4, $5);`,
            [title, description, count, price, category_id],
        );
        res.status(201).json({
            status: 201,
        });
    } catch (error) {
        res.status(400).json({
            status: 400,
            error: error,
        });
    }
}

export async function updateProduct(req, res) {
    const { id } = req.params;
    const { title, description, count, price, category_id } = req.body;

    await pool.query(
        `UPDATE category 
        SET title = COALESCE($1, title), description = COALESCE($2, description),
        count = COALESCE($1, count),category_id = COALESCE($1, category_id),
        WHERE id=$3;`,
        [title, description, count, price, category_id, id],
    );

    res.status(200).json({
        status: 200,
    });
}

export async function deleteProduct(req, res) {
    const { id } = req.params;

    await pool.query(`DELETE FROM products WHERE id = $1;`, [id]);

    res.status(200).json({ status: 200 });
}
