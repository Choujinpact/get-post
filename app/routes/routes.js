import { Router } from 'express'
import productsController from './product/product.controller.js'

const api = Router().use(productsController)

export default Router().use('/api', api)
