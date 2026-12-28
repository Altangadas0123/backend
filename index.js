import { randomUUID } from "crypto";
import { writeFileSync, readFileSync } from "fs";
import express from "express";

const app = express();
const port = 8000;

const path = "./inventory.json";

app.use(express.json());

app.get("/api/items", (req, res) => {
  const data = JSON.parse(readFileSync(path));

  res.status(200).json(data);
});

app.get("/api/items/:id", (req, res) => {
  const itemId = req.params.id;

  const items = JSON.parse(readFileSync(path));

  const foundItem = items.find((item) => item.id === itemId);

  res.status(200).json({ data: foundItem });
});

app.post("/api/items", (req, res) => {
  const { name, quantity } = req.body;

  const items = JSON.parse(readFileSync(path));

  const newItem = {
    id: randomUUID(),
    name,
    quantity,
  };

  items.push(newItem);

  writeFileSync(path, JSON.stringify(items));

  res.status(201).json(newItem);
});

app.delete("/api/items/:id", (req, res) => {
  const itemId = req.params.id;

  const items = JSON.parse(readFileSync(path));

  const remainingItems = items.filter((item) => item.id !== itemId);

  writeFileSync(path, JSON.stringify(remainingItems));

  res.status(204).end();
});

app.patch("/api/items/:id", (req, res) => {
  const itemId = req.params.id;
  const { quantity } = req.body;

  const items = JSON.parse(readFileSync(path));

  const foundItem = items.find((item) => item.id === itemId);

  foundItem.quantity = quantity;

  writeFileSync(path, JSON.stringify(items));

  res.status(200).json({ message: "Updated" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
