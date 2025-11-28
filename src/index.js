import express from 'express'
import indexRoutes from './routes/index.routes.js'
import cors from "cors";

const app = express()

app.use(cors())
app.use(express.json());

app.use('/api', indexRoutes)

app.listen(3000, "0.0.0.0")