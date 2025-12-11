import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productsRouter from "./routes/products.js";
import recUserData from "./routes/recommendation/userData.js";
import recFilter from "./routes/recommendation/filter.js";
import recFinal from "./routes/recommendation/final.js";

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("DB Connected"))
  .catch((e) => console.error(e));

app.use("/api/products", productsRouter);
app.use("/api/recommendation/user", recUserData);
app.use("/api/recommendation/filter", recFilter);
app.use("/api/recommendation/final", recFinal);

app.listen(5000, () => console.log("Server running @ 5000"));

