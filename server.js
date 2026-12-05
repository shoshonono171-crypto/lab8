const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008, available: true },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999, available: true },
  { id: 3, title: "Introduction to Algorithms", author: "Thomas H. Cormen", year: 2009, available: false },
];


app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(book);
});


app.post("/books", (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "title and author are required" });
  }

  const nextId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

  const newBook = {
    id: nextId,
    title: title,
    author: author,
    year: year,
    available: true,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});


app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.json({ message: "Book deleted", book: deletedBook });
});

const posts = [];


app.get("/posts", (req, res) => {
  res.json(posts);
});


app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "title and content are required" });
  }

  const nextId = posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1;
  const post = { id: nextId, title: title, content: content };

  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "title and content are required" });
  }

  post.title = title;
  post.content = content;
  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.json({ message: "Post deleted", post: deletedPost });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});