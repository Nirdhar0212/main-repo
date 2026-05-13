require('dotenv').config()
const express    = require('express')
const cors       = require('cors')
const connectDB  = require('./config/db')

const authRoutes    = require('./routes/auth')
const productRoutes = require('./routes/products')
const contactRoutes = require('./routes/contact')

const app  = express()
const PORT = process.env.PORT || 5000

// Connect to MongoDB (Newbd)
connectDB()

app.use(cors())
app.use(express.json())

app.use('/api/auth',     authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/contact',  contactRoutes)

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
