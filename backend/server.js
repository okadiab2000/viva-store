const express = require("express");
const cors = require("cors");
const products = require("./products.json");

const app = express();

app.use(cors());
app.use(express.json());

// Get all products

app.get("/api/products", (req, res) => {
  const page = Math.max(1, Number(req.query._page) || 1);
  const perPage = Math.max(1, Number(req.query._per_page) || 10);

  const total = products.length;
  const totalPages = Math.ceil(total / perPage);

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;

  const paginatedProducts = products.slice(startIndex, endIndex);

  res.json({
    first: 1,
    prev: page > 1 ? page - 1 : null,
    next: page < totalPages ? page + 1 : null,
    last: totalPages,
    pages: totalPages,
    items: total,
    data: paginatedProducts,
  });
});

// Get a single product by ID
app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    (product) => product.id === Number(req.params.id),
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json(product);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
