import  { Router } from "express";
import {createPost, deletePost, getPosts, updatePost} from "../controllers/post.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";

const router = Router();

router.route('/create').post(verifyJWT, createPost);
router.route('/getPosts').get(getPosts);
router.route('/update/:id').patch(verifyJWT, updatePost);
router.route('/delete/:id').delete(verifyJWT, deletePost);

export default router;
