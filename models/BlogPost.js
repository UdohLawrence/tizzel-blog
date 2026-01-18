import mongoose from "mongoose";
const Schema = mongoose.Schema;

const BlogPostSchema = new Schema({
    title: String,
    body: String,
});

const BlogPost = mongoose.model("BlogPost", BlogPostSchema);

export default BlogPost;