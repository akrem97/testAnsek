import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import mongoSanitize from 'express-mongo-sanitize'

const xss = require('xss-clean')
import cookieParser from 'cookie-parser'
import path from 'path'

import { notFound, errorHandler } from '../middlewares/errorHandler'
import { swaggerUi, specs } from '../Config/swaggerConfig'

import authRoutes from '../Routers/authRoutes'
import newsRoutes from '../Routers/newsRoutes'
import categoryRoutes from '../Routers/categoryRoutes'
import subcategoryRoutes from '../Routers/subcategoryRoutes'
import episodeRoutes from '../Routers/episodeRoutes'
import contactRoutes from '../Routers/contactRoutes'
import userRoutes from '../Routers/userRoutes'
import dashboardRoutes from '../Routers/dashboardRoutes'
import settingsRoutes from '../Routers/settingsRoutes'

const app = express()

const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS ?? 'http://localhost:5173,http://127.0.0.1:5173'
).split(',')

const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true)
    callback(new Error('Not allowed by CORS'))
  },
  credentials: true,
}

// Handle preflight before helmet touches the response
app.options('*', cors(corsOptions))
app.use(cors(corsOptions))
app.use(helmet({ crossOriginResourcePolicy: false }))
app.use(helmet.referrerPolicy({ policy: 'no-referrer-when-downgrade' }))
app.use(mongoSanitize())
app.use(xss())

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan('dev'))

if (process.env.NODE_ENV !== 'development') {
  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })
  app.use(limiter)
}

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs))

app.use('/api/auth', authRoutes)
app.use('/api/news', newsRoutes)
app.use('/api/categories', categoryRoutes)
app.use('/api/subcategories', subcategoryRoutes)
app.use('/api/episodes', episodeRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/users', userRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/settings', settingsRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
