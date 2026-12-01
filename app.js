import express from "express"
import path from "path"
import fileUpload from "express-fileupload";
import connectDb from "./src/config/db.js"
import movieRoutes from "./src/routes/movieRoutes.js"
import userRoutes from "./src/routes/userRoutes.js"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

connectDb()

app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads', express.static(path.resolve(__dirname, "uploads")))

app.use("/api/movies", movieRoutes)
app.use("/api/user", userRoutes)

const PORT = 6000

app.listen(PORT, ()=>{
    console.log("Сервер успешно запущен на порту:" + PORT);
    
})