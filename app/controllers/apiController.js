const Category = require("../models/category");
const Product = require("../models/product");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

class ApiController {
  async CreateCategory(req, res) {
    try {
         const { categoryName } = req.body;
        let categoryImageUrl = undefined;

        // If image uploaded
        if (req.file) {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "category" },
          async (error, result) => {
            if (error) {
              return res.status(500).json({ message: "Image upload failed" });
            }

            categoryImageUrl = result.secure_url;

            const categoryData = new Category({
              categoryName,
              categoryImage: categoryImageUrl,
            });

            const data = await categoryData.save();

            return res.status(200).json({
            success: true,
            message: "Category created successfully",
            data: data,
       });
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      } else {
        const categoryData = new Category({
          categoryName,
        });
        const data = await categoryData.save();
        return res.status(200).json({
         success: true,
         message: "Category created successfully",
         data: data,
       });
      }
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async getCategory(req, res) {
    try {
      const data = await Category.find();
      return res.status(200).json({
        success: true,
        message: "category list",
        total: data.length,
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getSingleCategory(req, res) {
    try {
      console.log("Requested ID:", req.params.id);
      const data = await Category.findById(req.params.id);

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Get Category",
        data: data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async updateCategory(req, res) {
    try {
      const { categoryName } = req.body;
      const updateData = {};
      if (categoryName) updateData.categoryName = categoryName;

      // If new image uploaded
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "category" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            },
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });

        updateData.categoryImage = result.secure_url;
      }

      const updatedCategory = await Category.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true },
      );
      return res.status(200).json({
          success: true,
          message: "updated successfully",
        });

    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async softDeleteCategory(req, res) {
    try {
      const { id } = req.params;

      const category = await Category.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );

      return res.status(200).json({
          success: true,
          message: "deleted successfully",
        });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async createProduct(req, res) {
    try {
     
         const { productName, description, price, inStock, categoryId } = req.body;
        let productImageUrl = undefined;

        // If image uploaded
        if (req.file) {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "products" },
          async (error, result) => {
            if (error) {
              return res.status(500).json({ message: "Image upload failed" });
            }

            productImageUrl = result.secure_url;

            const productData = new Product({
              productName,
              description,
              price,
              inStock,
              productImage: productImageUrl,
              categoryId
            });

            const data = await productData.save();

            return res.status(200).json({
            success: true,
            message: "Product created successfully",
            data: data,
       });
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      } else {
        const productData = new Product({
          productName,
              description,
              price,
              inStock,
              categoryId,
        });
        const data = await productData.save();
        return res.status(200).json({
         success: true,
         message: "Product created successfully",
         data: data,
       });
      }
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async getProduct(req, res) {
    try {
      const data = await Product.find();
      return res.status(200).json({
        success: true,
        message: "product list",
        total: data.length,
        data: data,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getSingleProduct(req, res) {
    try {
      console.log("Requested ID:", req.params.id);
      const data = await Product.findById(req.params.id);

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Get Product",
        data: data,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async updateProduct(req, res) {
    try {
      const { productName, description, price, inStock, categoryId } = req.body;
      const updateData = {};
      if (productName) updateData.productName = productName;
      if (description) updateData.description = description;
      if (price) updateData.price = price;
      if (inStock) updateData.inStock = inStock;
      if (categoryId) updateData.categoryId = categoryId;

      // If new image uploaded
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "products" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            },
          );
          streamifier.createReadStream(req.file.buffer).pipe(stream);
        });

        updateData.productImage = result.secure_url;
      }

      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true },
      );
      return res.status(200).json({
          success: true,
          message: "updated successfully",
          data:updatedProduct,
        });

    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async softDeleteProduct(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );

      return res.status(200).json({
          success: true,
          message: "deleted successfully",
        });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
  async createProductWithCategory(req, res) {
    try {
      const lookupQuery = [
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "category",
          },
        },
        {
          $project: {
            productName: 1,
            price: 1,
            inStock: 1,
            description: 1,
            "category.categoryName": 1,
          },
        },
        {
          $unwind: "$category",
        },
      ];
      const product = await Product.aggregate(lookupQuery);

      return res.status(200).json({
        message: "Product created successfully",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ApiController();
