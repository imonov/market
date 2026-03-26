import express from "express";
import cors from "cors";
import { apiRouter } from "./routers/index.js";

const app = express();
const PORT = 4400;
app.use(express.json());
app.use(cors());

app.use("/api", apiRouter);

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(PORT, () => {
    console.log(`Server running http://127.0.0.1:${PORT}`);
});
