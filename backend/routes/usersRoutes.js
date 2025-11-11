import express from "express";
import pool from "../db.js"; // your pg pool instance
const router = express.Router();

// ✅ Get all users
router.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users_blog_app ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ Delete user (ON DELETE CASCADE ensures their posts are also deleted)
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM users_blog_app WHERE id = $1", [id]);
        res.json({ message: "User and related posts deleted successfully." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ Update user
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    try {
        await pool.query(
            "UPDATE users_blog_app SET name = $1, email = $2 WHERE id = $3",
            [name, email, id]
        );
        res.json({ message: "User updated successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
