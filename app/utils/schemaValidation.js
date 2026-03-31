
const Joi = require("joi");

const ProductSchemaValidation = Joi.object({
  productName: Joi.string()
    .min(3)
    .max(50)
    .required()
    .messages({
      "string.empty": "Product name is required",
      "string.min": "Product name must be at least 3 characters",
      "string.max": "Product name must be less than 50 characters",
    }),

  description: Joi.string()
    .min(5)
    .max(500)
    .allow("")
    .messages({
      "string.min": "Description must be at least 5 characters",
      "string.max": "Description must be less than 500 characters",
    }),

  price: Joi.number()
    .positive()
    .required()
    .messages({
      "number.base": "Price must be a number",
      "number.positive": "Price must be greater than 0",
      "any.required": "Price is required",
    }),

  inStock: Joi.boolean()
    .truthy("true")
    .falsy("false")
    .default(true),

  categoryId: Joi.string()
    .required()
    .messages({
      "string.empty": "Category is required",
    }),
});

module.exports = { ProductSchemaValidation };