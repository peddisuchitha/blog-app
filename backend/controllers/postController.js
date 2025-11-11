import pool from '../db.js';

export const getAllPosts = async (req, res) => {
    try {
        //const result = await pool.query('SELECT * FROM posts_blog_app WHERE user_id=$1 ORDER BY id DESC', [req.userId]);
        const result = await pool.query(`
        SELECT 
            p.id AS post_id,
            p.title,
            p.content,
            u.id AS user_id,
            u.name AS user_name,
            u.email AS user_email
        FROM posts_blog_app p
        JOIN users_blog_app u ON p.user_id = u.id
        WHERE p.user_id = $1
        ORDER BY p.id DESC
        `, [req.userId]);
        /* const result = await pool.query(`
        SELECT 
            p.id AS post_id,
            p.title,
            p.content,
            u.id AS user_id,
            u.name AS user_name,
            u.email AS user_email
        FROM posts_blog_app p
        JOIN users_blog_app u ON p.user_id = u.id
        ORDER BY p.id DESC
        `); */

        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const addPost = async (req, res) => {
    const { title, content, userId } = req.body; // read userId from request body
    console.log(title, content, userId);
    try {
        const result = await pool.query(
            'INSERT INTO posts_blog_app (user_id, title, content) VALUES ($1, $2, $3) RETURNING *',
            [userId, title, content] // use the userId sent from frontend
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err); // log detailed error to console
        res.status(500).json({ error: err.message });
    }
};


export const updatePost = async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    try {
        const result = await pool.query(
            'UPDATE posts_blog_app SET title=$1, content=$2 WHERE id=$3 AND user_id=$4 RETURNING *',
            [title, content, id, req.userId]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const deletePost = async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM posts_blog_app WHERE id=$1 AND user_id=$2', [id, req.userId]);
        res.json({ message: 'Post deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getAllPostsPublic = async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT 
        p.id AS post_id,
        p.title,
        p.content,
        u.id AS user_id,
        u.name AS user_name,
        u.email AS user_email
      FROM posts_blog_app p
      JOIN users_blog_app u ON p.user_id = u.id
      ORDER BY p.id DESC
    `);

        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
