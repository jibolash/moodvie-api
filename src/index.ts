import * as dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { moodvieRouter } from "./moodvie/router";

const PORT: number = 3000;

const app = express();

app.use(
  cors({
    origin: process.env.MOODVIE_CLIENT_URL,
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.use(express.json());

app.get("/api", (req, res) => {
  res.send("Moodvie API");
});

app.use("/api/movies", moodvieRouter);

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
