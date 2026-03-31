const express=require('express');
const ApiController = require('../controllers/apiController');
const upload = require('../config/multer');
const router=express.Router();

//CATEGORY
router.post('/category/create',upload.single("categoryImage"),ApiController.CreateCategory)
router.get('/category',ApiController.getCategory)
router.get('/category/:id',ApiController.getSingleCategory)
router.put('/category/update/:id',upload.single('categoryImage'),ApiController.updateCategory)
router.delete('/category/delete/:id',ApiController.softDeleteCategory)

//PRODUCTS
router.post('/product/create',upload.single("productImage"),ApiController.createProduct)
router.get('/products',ApiController.getProduct)
router.get('/product/:id',ApiController.getSingleProduct)
router.put('/product/update/:id',upload.single('productImage'),ApiController.updateProduct)
router.delete('/product/delete/:id',ApiController.softDeleteProduct)
router.get('/product/with/category',ApiController.createProductWithCategory)



module.exports=router