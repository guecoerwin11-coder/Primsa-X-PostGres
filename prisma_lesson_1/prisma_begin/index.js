const express = require('express')
const app = express()
const router = require('./src/routes/routes')


app.use(express.json())
app.use('/data', router)

PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server running on: http://localhost:${PORT}`)
})