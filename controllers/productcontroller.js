const Product = require("../models/productModel");

// Business logic (CRUD Operations)

// Create
const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const newProduct = new Product({ name, price, description, category });
    await newProduct.save();
    res.status(201).json({
      success: true,
      products: newProduct,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// Read
const getProducts = async (req, res) => {
  try {
    const allProducts = await Product.find();

    if (!allProducts || allProducts.length === 0)
      return res.status(404).json({
        success: false,
        message: "Products are Currently unavailable",
        error: "Unable to fetch Products",
      });
    res.status(200).json({
      success: true,
      products: allProducts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// Update
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(id,{name,price,description,category},{new:true});
    
    if(!updateProduct){
        res.json({
            message:"Cannot find product"
        })
    }
    res.status(200).json({
        Product:updatedProduct
    })
  } catch {
    res.status(204).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// delete

const deleteProduct = async(req,res) => {
    try{
        const {id} =req.params;
        const deleteProduct = await Product.findByIdAndDelete(id);

        if(!deleteProduct){
            res.json({
            message:"Product not found, cannot delete"
        })
    }
    res.status(200).json({
        message: "Product Deleted Sucessfully",
        Product: deleteProduct
    })
    }
    catch{
    res.status(204).json({
      success: false,
      message: "Internal server error",
    });
    }
}


module.exports = {createProduct, getProducts,updateProduct,deleteProduct};
