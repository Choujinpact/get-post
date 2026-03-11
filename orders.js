const express = require('express')
const app = express()
const port = 3000
app.get('/api/orders', (req, res) => {
  res.send('Hello World!')
})
app.get('/api/orders/:ordersId', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
