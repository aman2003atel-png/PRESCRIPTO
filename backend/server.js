import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudnary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'
import bodyParser from 'body-parser'

// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
// for older version of Express 
// app.use(bodyParser.json())

// for new version of express
app.use(express.json())
app.use(cors())

 
// api endpoints
// localhost:4000/api/admin/add-doctor
app.use('/api/admin',adminRouter);
app.use('/api/doctor',doctorRouter)
app.use('/api/user',userRouter)


app.get('/',(req,res)=>{
  res.send('API WORKING Great doing welll')
})

app.listen(port,()=> console.log("Server Started",port))