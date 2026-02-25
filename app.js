import express from "express";

import itemRoutes from "./routes/itemRoutes.js";

const app = express();
const port = 3000;


app.use(express.json());


app.use("/item", itemRoutes);

app.listen(port, () => {
  console.log(`Server jalan di http://localhost:${port}`);
});
