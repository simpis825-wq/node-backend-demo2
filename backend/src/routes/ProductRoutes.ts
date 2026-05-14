
import exp from 'express';
import { getProduct, postProduct } from '../controllers/ProductController';
export const productRoute = exp.Router();

productRoute.get('/product', getProduct)

productRoute.post('/product',postProduct)