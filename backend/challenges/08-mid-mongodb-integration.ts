/**
 * Challenge #08: MongoDB Integration
 * Difficulty: Mid
 * Type: Feature Implementation
 * Estimated Time: 50 minutes
 * Topics: Mongoose, MongoDB, schemas, CRUD operations
 * 
 * Feature Description:
 * Create a Mongoose model for a Product resource and implement CRUD operations.
 * This challenge covers schema definition, model creation, and database operations.
 * 
 * Acceptance Criteria:
 * 1. Define a Mongoose schema for Product with: name, description, price, category, inStock
 * 2. Schema includes timestamps (createdAt, updatedAt)
 * 3. Implement createProduct() function
 * 4. Implement getProductById() function
 * 5. Implement updateProduct() function
 * 6. Implement deleteProduct() function
 * 7. Implement getAllProducts() function with optional filtering
 * 8. All functions handle errors properly
 * 
 * Files to Create:
 * - src/models/Product.ts (Mongoose model)
 * - src/controllers/productController.ts (CRUD operations)
 * 
 * Files to Modify:
 * - src/routes/products.ts (create routes using the controller)
 * - src/server.ts (register the routes)
 * 
 * Example Schema:
 * {
 *   name: "Laptop",
 *   description: "High-performance laptop",
 *   price: 999.99,
 *   category: "Electronics",
 *   inStock: true,
 *   createdAt: "2024-03-13T10:00:00.000Z",
 *   updatedAt: "2024-03-13T10:00:00.000Z"
 * }
 */

import { Schema, model, Document } from 'mongoose';

// TODO: Define the Product interface
interface IProduct extends Document {
  // Add properties here
}

// TODO: Define the Mongoose schema
const ProductSchema = new Schema<IProduct>({
  // Add schema definition here
}, {
  timestamps: true,  // Automatically adds createdAt and updatedAt
});

// TODO: Create the model
export const Product = model<IProduct>('Product', ProductSchema);

// TODO: Implement CRUD operations

export const createProduct = async (productData: Partial<IProduct>) => {
  // Your implementation here
  // 1. Create new Product instance
  // 2. Save to database
  // 3. Return the created product
  // 4. Handle errors
};

export const getProductById = async (id: string) => {
  // Your implementation here
  // 1. Use Product.findById()
  // 2. Handle case where product not found
  // 3. Return the product or null
};

export const updateProduct = async (id: string, updates: Partial<IProduct>) => {
  // Your implementation here
  // 1. Use Product.findByIdAndUpdate()
  // 2. Return the updated product
  // 3. Handle case where product not found
};

export const deleteProduct = async (id: string) => {
  // Your implementation here
  // 1. Use Product.findByIdAndDelete()
  // 2. Return success/failure
  // 3. Handle case where product not found
};

export const getAllProducts = async (filter?: { category?: string; inStock?: boolean }) => {
  // Your implementation here
  // 1. Build query object from filter
  // 2. Use Product.find() with query
  // 3. Return array of products
};

// Usage Example:
// import { createProduct, getProductById } from './models/Product';
// 
// const newProduct = await createProduct({
//   name: 'Laptop',
//   description: 'High-performance laptop',
//   price: 999.99,
//   category: 'Electronics',
//   inStock: true
// });
//
// const product = await getProductById(newProduct._id);

// Test Cases:
// 1. Create a product and verify it's saved to MongoDB
// 2. Retrieve the product by ID
// 3. Update the product price
// 4. Filter products by category
// 5. Delete the product
