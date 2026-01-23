import express from "express";
import {getAllPosts, getPostById, newPost, storePost} from "../controllers/postsController.js";
import validateNewPost from "../middleware/validateNewPost.js";

const postRouter = express.Router();

postRouter.get('/', getAllPosts);
postRouter.get('/new', newPost);
postRouter.get('/:id', getPostById);
postRouter.post('/',validateNewPost, storePost);

export default postRouter;