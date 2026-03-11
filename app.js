import routes from './app/routes/routes.js'

import express from 'express'
const app = express()
const port = 3000

app.use(routes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
