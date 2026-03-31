const express=require('express');
const ejsController = require('../controllers/ejsController');
const upload = require('../config/multer');
const router=express.Router();


//customer
router.get("/", ejsController.homePage);
router.get("/product/:id", ejsController.productDetail);

//admin
router.get("/admin", ejsController.adminDashboard);

// Category Management
router.get("/admin/categories",ejsController.categoryList);
router.get("/admin/categories/add", ejsController.categoryAddForm);
router.post("/admin/categories/add",upload.single("categoryImage"), ejsController.categoryCreate);
router.get("/admin/categories/edit/:id", ejsController.categoryEditForm);
router.post("/admin/categories/edit/:id",upload.single("categoryImage"), ejsController.categoryUpdate);
router.get("/admin/categories/delete/:id", ejsController.categoryDelete);

//Product Management
router.get("/admin/products",ejsController.productList);
router.get("/admin/products/add", ejsController.ProductAddForm);
router.post("/admin/products/add",upload.single("productImage"),ejsController.productCreate);
router.get("/admin/products/edit/:id", ejsController.productEditForm);
router.post("/admin/products/edit/:id",upload.single("productImage"), ejsController.productUpdate);
router.get("/admin/products/delete/:id", ejsController.productDelete);


module.exports=router