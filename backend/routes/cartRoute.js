import express from 'express'
import { addToCart, updateToCart, getToCart } from '../controllers/cartController.js'
import cartUser from '../middleware/cartAuth.js';

const cartRoute = express.Router();

cartRoute.post('/add', cartUser ,addToCart);
cartRoute.post('/update', cartUser ,updateToCart);
cartRoute.post('/get', cartUser ,getToCart);


export default cartRoute;