const express=require('express')
const { requireSignin, isAdmin } = require('../middleware/authMiddleware')
const router=express.Router()
const fromidable=require('express-formidable')
const { createProductController, getAllProductsController, getSingleProduct, getProductPhotoController, deleteProductController,updateProductController,filterProductController,searchProductController} = require('../controllers/productController')

router.post('/create_product',requireSignin,isAdmin,fromidable(),createProductController)
router.get('/all_products',getAllProductsController)
router.get('/single_product/:slug',getSingleProduct)
router.get("/product_photo/:_id",getProductPhotoController)
router.delete("/delete_product/:_id",requireSignin,isAdmin,deleteProductController)
router.put("/update-product/:pid",requireSignin,isAdmin,fromidable(),updateProductController)
router.post("/filter-product",filterProductController)
router.get("/search-product/:key",searchProductController)

module.exports=router