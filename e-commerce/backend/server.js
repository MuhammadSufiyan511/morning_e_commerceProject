import express from 'express'
import cors from 'cors'
import connection from './config/dbConfig.js'
import userRoute from './routes/userRoute.js'
import productRoute from './routes/productRoute.js'
import checkoutRoute from './routes/checkoutRoute.js'
import dotenv from 'dotenv'


const app = express()

dotenv.config()


app.use(cors())

app.use(express.json())

//connection
connection();


app.use("/api/shop", productRoute)
app.use("/api/auth", userRoute)
app.use("/api/checkout", checkoutRoute)


app.use((err, req, res, next) => {
    console.log("server error:", err);
    res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    })
})

app.listen(process.env.PORT,()=>{
    console.log("Server is running");
})