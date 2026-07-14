import "dotenv/config";
import express from "express";
import healthRouter from "../src/routes/routes.health"

const app = express();
const PORT = process.env.PORT || 2009;

app.use(express.json());
app.use("/", healthRouter);

app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`);
})



