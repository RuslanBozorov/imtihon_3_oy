import express from 'express'
import { config } from 'dotenv'
import { connectDB } from './database/config.js'
import indexRouter from './routes/index.js'
import errorHandler from './middleware/errorHandler.js'
import fileUpload from 'express-fileupload'
import cors from 'cors'
config()



import checkToken from './middleware/checkToken.js'

const app = express()
app.use(express.json())
app.use(cors())
app.use(fileUpload())

app.use(indexRouter.otpRouter)
app.use(indexRouter.userRouter)

app.use(checkToken)//tepadagi public pastdagi private

app.use(indexRouter.branchRouter)
app.use(indexRouter.transportRouter)
app.use(indexRouter.permissionRouter)
app.use(indexRouter.adminRoutes)



connectDB()
app.use(errorHandler)
app.listen(process.env.PORT, () => console.log(`Server is Running ${process.env.PORT} port`))