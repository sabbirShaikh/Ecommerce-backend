import express from 'express';
import { config } from 'dotenv'
import cors from 'cors'
import dbConnection from './db/dbConnection.js';
import userRouter from './routes/userRoute.js';
import adminRouter from './routes/adminRouter.js';
import imgUploadRouter from './routes/imgUploadRoutes.js';
import productRouter from './routes/productRouter.js';
import categoryRouter from './routes/categoryRouter.js';
import subCataRouter from './routes/subCategoryRouter.js';
config()
dbConnection()

const app = express();
app.use(express.json());
app.use(cors())

app.use('/api/user', userRouter)
app.use('/api/admin', adminRouter)
app.use('/api/images', imgUploadRouter)
app.use('/api/products', productRouter)
app.use('/api/category', categoryRouter)
app.use('/api/subcategory', subCataRouter)

const PORT = process.env.SERVER_PORT;
app.listen(PORT, () => {
  console.log(`Server is running at: http://localhost:${PORT}`)
})