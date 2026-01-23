const validateNewPost = (req, res, next) => {
    if (req.files == null || req.body.title == null || req.body.body == null) {
        return res.status(400).redirect('/post/new');
    } else {
        next();
    }
}
export default validateNewPost;