const express=require('express')
const { createCategoryController, getAllCategoriesController, getSingleCategoryController, updateCategoryController, deleteCategoryController } = require('../controllers/categoryController')
const { requireSignin, isAdmin } = require('../middleware/authMiddleware')
const router=express.Router()

router.post('/create_category',requireSignin,isAdmin,createCategoryController)
router.get('/all_categories',getAllCategoriesController)
router.get('/single_category/:slug',getSingleCategoryController)
router.put('/category_update/:id',requireSignin,isAdmin,updateCategoryController)
router.delete('/delete_category/:id',requireSignin,isAdmin,deleteCategoryController)

module.exports=router 