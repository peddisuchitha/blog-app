import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import {
    getAllPosts, addPost, updatePost, deletePost, getAllPostsPublic
} from '../controllers/postController.js';

const router = express.Router();

router.get('/', verifyToken, getAllPosts);
router.post('/', verifyToken, addPost);
router.put('/:id', verifyToken, updatePost);
router.delete('/:id', verifyToken, deletePost);

// 🌍 Public route (all posts)
router.get('/all', getAllPostsPublic);

export default router;
