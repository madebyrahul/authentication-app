import express from "express"
import "dotenv/config"
import connectDB from "./database/db.js"
import userRoute from "./routes/userRoute.js"
import cors from "cors"
import path from "path"

const app = express()

const _dirname = path.resolve()

//Middlewares
app.use(express.json())
app.use(cors({
    origin: "https://authentication-app-pavx.onrender.com",
    credentials: true,
}))

const PORT = process.env.PORT || 3000 

app.use('/user', userRoute)

app.use(express.static(path.join(_dirname, "/frontend/dist")))
app.get("/*splat", (_, res) => {
  res.sendFile(path.resolve(_dirname, "frontend", "dist", "index.html"));
});

app.listen(PORT ,()=>{
    connectDB()
    console.log(`server is listening at port ${PORT}`)
})