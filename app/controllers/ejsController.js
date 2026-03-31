// AdminController.js
const Product = require("../models/product");
const Category = require("../models/category");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");
const { ProductSchemaValidation } = require("../utils/schemaValidation");

class ejsController {
  async homePage(req, res) {
    try {
      const { search, category } = req.query;
      let filter = { isDeleted: false };
      //  Search
      if (search) {
        filter.$or = [
          { productName: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }
      //  Category Filter
      if (category) {
        filter.categoryId = category;
      }

      const products = await Product.find(filter).populate("categoryId");
      const categories = await Category.find({ isDeleted: false });

      res.render("customer/home", { products, categories, search, category });
    } catch (err) {
      res.send(err.message);
    }
  }
  //Product Detail
  async productDetail(req, res) {
    try {
      const product = await Product.findById(req.params.id).populate(
        "categoryId",
      );

      if (!product) {
        return res.send("Product not found");
      }
      res.render("customer/product-detail", { product });
    } catch (err) {
      res.send(err.message);
    }
  }
  async adminDashboard(req, res) {
    try {
      const totalProducts = await Product.countDocuments();
      const totalCategories = await Category.countDocuments();

      res.render("admin/dashboard", {
        totalProducts,
        totalCategories,
      });
    } catch (err) {
      res.send(err.message);
    }
  }
  //Category List
  async categoryList(req, res) {
    const categories = await Category.find({ isDeleted: false });
    res.render("admin/categories/list", { categories });
  }
  //Category Add Form
  categoryAddForm(req, res) {
    res.render("admin/categories/add");
  }
  //Category Create
  async categoryCreate(req, res) {
    try {
      const { categoryName } = req.body;
      if (!categoryName) {
        req.flash("error", "Category name is required");
        return res.redirect("/admin/categories/add");
      }

      let categoryImageUrl = "";

      // If image uploaded
      if (req.file) {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "category" },
          async (error, result) => {
            if (error) {
              req.flash("error", "Image upload failed");
              return res.redirect("/admin/categories/add");
            }

            categoryImageUrl = result.secure_url;

            const categoryData = new Category({
              categoryName,
              categoryImage: categoryImageUrl,
            });

            await categoryData.save();

            req.flash("success", "Category created successfully");
            return res.redirect("/admin/categories");
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      } else {
        const categoryData = new Category({
          categoryName,
        });

        await categoryData.save();

        req.flash("success", "Category created successfully");
        return res.redirect("/admin/categories");
      }
    } catch (err) {
      req.flash("error", err.message);
      return res.redirect("/admin/categories/add");
    }
  }

  //Category Edit Form
  async categoryEditForm(req, res) {
    const category = await Category.findById(req.params.id);
    res.render("admin/categories/edit", { category });
  }
  //Category Update
  async categoryUpdate(req, res) {
    try {
      const { categoryName } = req.body;
      const updateData = {};

      if (categoryName) {
        updateData.categoryName = categoryName;
      }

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

      if (!updatedCategory) {
        req.flash("error", "Category not found");
        return res.redirect("/admin/categories");
      }

      req.flash("success", "Category updated successfully");
      return res.redirect("/admin/categories");
    } catch (err) {
      console.log(err);
      req.flash("error", err.message);
      return res.redirect(`/admin/categories/edit/${req.params.id}`);
    }
  }

  //Category Soft Delete
  async categoryDelete(req, res) {
    await Category.findByIdAndUpdate(req.params.id, {
      isDeleted: true,
    });

    res.redirect("/admin/categories");
  }
  //Product list
  async productList(req, res) {
    const products = await Product.find({ isDeleted: false }).populate(
      "categoryId",
    );
    // console.log(products);
    res.render("admin/products/list", { products });
  }
  //  Show Add Form
  async ProductAddForm(req, res) {
    try {
      const categories = await Category.find({ isDeleted: false });
      res.render("admin/products/add", { categories });
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/admin/products");
    }
  }

  //  Create Product
  async productCreate(req, res) {
    try {
      const { error, value } = ProductSchemaValidation.validate(req.body);

      if (error) {
        req.flash("error", error.details[0].message);
        return res.redirect("/admin/products/add");
      }

      let productImageUrl = "";

      if (req.file) {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "products" },
          async (error, result) => {
            if (error) {
              req.flash("error", "Image upload failed");
              return res.redirect("/admin/products/add");
            }
            productImageUrl = result.secure_url;

            await Product.create({
              ...value,
              productImage: productImageUrl,
            });

            req.flash("success", "Product created successfully");
            return res.redirect("/admin/products");
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      } else {
        await Product.create({
          ...value,
        });

        req.flash("success", "Product created successfully");
        return res.redirect("/admin/products");
      }
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/admin/products/add");
    }
  }

  //  Edit Form
  async productEditForm(req, res) {
    try {
      const product = await Product.findById(req.params.id);
      const categories = await Category.find({ isDeleted: false });

      if (!product) {
        req.flash("error", "Product not found");
        return res.redirect("/admin/products");
      }

      res.render("admin/products/edit", { product, categories });
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/admin/products");
    }
  }

  //  Update Product
  async productUpdate(req, res) {
    try {
      const { error, value } = ProductSchemaValidation.validate(req.body);

      if (error) {
        req.flash("error", error.details[0].message);
        return res.redirect(`/admin/products/edit/${req.params.id}`);
      }

      const updateData = { ...value };

      // Upload new image if exists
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

      await Product.findByIdAndUpdate(req.params.id, updateData);

      req.flash("success", "Product updated successfully");
      res.redirect("/admin/products");
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/admin/products");
    }
  }

  //  Soft Delete
  async productDelete(req, res) {
    try {
      await Product.findByIdAndUpdate(req.params.id, {
        isDeleted: true,
      });

      req.flash("success", "Product deleted successfully");
      res.redirect("/admin/products");
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/admin/products");
    }
  }
}

module.exports = new ejsController();
