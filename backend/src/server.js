const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const db = require('./db/models')
const clientRoute = require('./routes/clientRoute')

dotenv.config()
const app = express()
const PORT = process.env.PORT || 1414

app.use(express.json())
app.use(cors())

app.use('/client', clientRoute)

db.sequelize.sync({
    alter: true
}).then(
    app.listen(PORT, () => console.log(`Server started on http://localhost${PORT}`))
)

