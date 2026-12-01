const express = require("express");

const app = express();
app.use(express.json());

const posts = [];
const comments = [];
let nextPostId = 1;
let nextCommentId = 1;

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/posts", (req, res) => {
  const post = {
    id: String(nextPostId++),
    content: req.body.content
  };
  posts.push(post);
  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  post.content = req.body.content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  posts.splice(index, 1);
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === req.params.id) {
      comments.splice(i, 1);
    }
  }
  res.status(204).send();
});

app.post("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const comment = {
    id: String(nextCommentId++),
    postId: req.params.id,
    content: req.body.content
  };
  comments.push(comment);
  res.status(201).json(comment);
});

app.get("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(comments.filter((c) => c.postId === req.params.id));
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});