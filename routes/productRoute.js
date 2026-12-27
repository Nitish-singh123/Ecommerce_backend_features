const router = require("express").Router();

const {createProduct,getProducts,updateProduct,deleteProduct } = require("../controllers/productcontroller");

router.post("/products",createProduct);
router.get("/products", getProducts);
router.put("/products/:id",updateProduct);
router.delete("/products/:id",deleteProduct)

module.exports = router;
