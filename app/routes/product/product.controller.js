import { Router } from 'express'

const router = Router()

router.get('/products', async (req, res, next) => {
  res.send('Hello World!')
})

export default router
