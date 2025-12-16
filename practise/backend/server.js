import express from "express";
import { getAllUser } from "./Controller/controllers.js";
const PORT = 3000;
const app = express();
app.use(express.json());
app.get("/", getAllUser);

app.listen(PORT, () => {
  console.log("app running at http://localhost:3000");
});
