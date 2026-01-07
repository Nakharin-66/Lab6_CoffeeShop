const express = require('express')
const bodyParser = require('body-parser')
const { sequelize } = require('./models')

const app = express()
app.use(bodyParser.json())

require('./routes')(app)

// sync DB
sequelize.sync()

app.listen(8081, () => {
  console.log('Server running on port 8081')
})
