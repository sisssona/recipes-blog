let posts = [];
let currentId = 1;

const express = require("express");
const app = express();
const port = 3000;

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index", { posts });
})

app.get("/new", (req, res) => {
    res.render("new");
})

app.get("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.send("Post not found");
    }

    res.render("edit", { post });
});

app.get("/search", (req, res) => {
    const query = req.query.q;

    if (!query || query.trim().length < 2) {
        return res.redirect("/");
    }

    const filteredPosts = posts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase())
    );

    res.render("index", { posts: filteredPosts });
});

app.post("/edit/:id", (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    post.title = req.body.title;
    post.content = req.body.content;

    res.redirect("/");
})

app.post("/posts", (req, res) => {
    console.log(req.body);
    const {title, content} = req.body;

    const newPost = {
        id: currentId++,
        title,
        content
    };

    posts.push(newPost);
    res.redirect("/");
})

app.post("/delete/:id", (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);
    res.redirect("/");
})

app.listen(3000, () => {
    console.log(`Server is running on port ${port}`);
})