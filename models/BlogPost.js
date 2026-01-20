import mongoose from "mongoose";
const Schema = mongoose.Schema;

const BlogPostSchema = new Schema({
    title: String,
    body: String,
    username: String,
    datePosted: {
        type: Date,
        default: Date.now(),
    }
});

const BlogPost = mongoose.model("BlogPost", BlogPostSchema);

export default BlogPost;