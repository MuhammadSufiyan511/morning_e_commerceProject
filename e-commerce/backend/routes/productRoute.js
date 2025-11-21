import express from 'express'
import ProductModel from '../models/productModel.js'
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary'

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
})

const router = express()

// Multer (no local storage needed)
const storage = multer.diskStorage({})
const upload = multer({ storage })


// -------------------------------------------------------------------
// GET ALL PRODUCTS
// -------------------------------------------------------------------
router.get('/getAllProducts', async (req, res) => {
    try {
        const products = await ProductModel.find()
        if (!products) {
            return res.status(404).send("No products found")
        }
        res.json(products)
    } catch (err) {
        res.status(500).send("Server Error")
    }
})



// -------------------------------------------------------------------
// ADD PRODUCT (With Image Upload)
// -------------------------------------------------------------------
router.post('/addProduct', upload.single('image'), async (req, res) => {
  try {
    let imageUrl = ""
    let imagePublicId = ""

    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(req.file.path)
      imageUrl = uploadResult.secure_url
      imagePublicId = uploadResult.public_id
    }

    const newProduct = new ProductModel({
      ...req.body,
      imageUrl,
      imagePublicId
    })

    await newProduct.save()

    res.json({
      message: "Product Added",
      newProduct
    })

  } catch (error) {
    console.log(error);
    res.status(401).send("Product not added")
  }
})


// -------------------------------------------------------------------
// UPDATE PRODUCT (Replace Image)
// -------------------------------------------------------------------
router.put('/updateProduct/:id', upload.single("image"), async (req, res) => {
    try {
        const updateData = { 
            title: req.body.title,
            price: req.body.price,
            description: req.body.description,
            inStock: req.body.inStock,
        };

        // If a new image was uploaded, include it
        if (req.file){
            const  uploadCloud = await cloudinary.uploader.upload(req.file.path);
            updateData.imageUrl = uploadCloud.secure_url;
            updateData.imagePublic_id = uploadCloud.public_id
        }

        const product = await ProductModel.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        res.json({
            message: "Product updated successfully",
            updatedProduct: product
        });
    } catch (err) {
        res.status(404).json({ error: "Product not found" });
    }
});

// -------------------------------------------------------------------
// DELETE PRODUCT (Delete Image from Cloudinary)
// -------------------------------------------------------------------
router.delete('/deleteProduct/:id', async (req, res) => {
  try {
    const product = await ProductModel.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: "Product Not Found" })
    }

    // Delete Cloudinary Image
    if (product.imagePublicId) {
      await cloudinary.uploader.destroy(product.imagePublicId)
    }

    // Delete from DB
    await ProductModel.findByIdAndDelete(req.params.id)

    res.json({
      message: "Product Deleted",
      deletedProduct: product
    })

  } catch (error) {
    console.log(error)
    res.status(401).send("Product not Deleted")
  }
})


export default router
