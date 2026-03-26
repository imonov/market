import { pool } from "../config/database.config.js";

export async function getAllCategories(req, res) {
    const { rows: data } = await pool.query(`SELECT * FROM categories;`);
    res.status(200).json({
        status: 200,
        data: data,
    });
}

export async function createCategory(req, res) {
    const { name, category_id } = req.body;

    try {
        await pool.query(
            `INSERT INTO categories (name, category_id) VALUES ($1, $2);`,
            [name, category_id],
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

export async function updateCategory(req, res) {
    const { id } = req.params;
    const { name, category_id } = req.body;

    await pool.query(
        `UPDATE category 
        SET 
            name = COALESCE($1, name), 
            category_id = COALESCE($2, category_id), 
            updated_at = NOW()
        WHERE id=$3;`,
        [name, category_id, id],
    );

    res.status(200).json({
        status: 200,
    });
}

export async function deleteCategory(req, res) {
    const { id } = req.params;

    await pool.query(`DELETE FROM categories WHERE id = $1;`, [id]);

    res.status(200).json({ status: 200 });
}
