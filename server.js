import express from "express"
import mongoose from "mongoose"
import "dotenv/config";

const app = express()
const port = 3000
app.use(express.json())



mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error);
    });

// schema

const products = new mongoose.Schema({
    name: String,
    price: Number,
    quantity: Number,
    category: String,
    supplierId: Number

})
// schema

const Suppliers = new mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    address: String
})

// model
const productModel = mongoose.model("product", products)
const SuppliersModel = mongoose.model("supplier", Suppliers)

app.post('/createsuppliers', async (req, res) => {
    const suppliersOne = await SuppliersModel.create(req.body)
    res.json(suppliersOne)
})

app.post('/createproduct', async (req, res) => {
    const productsOne = await productModel.create(req.body)
    res.json(productsOne)
})

// get

app.get('/readSuppliers', async (req, res) => {
    const suppliersOne = await SuppliersModel.find()
    res.json(suppliersOne)
})
app.get('/readProduct', async (req, res) => {
    const productOne = await productModel.find()
    res.json(productOne)
})
// get by id

app.get('/readSuppliers/:id', async (req, res) => {
    let id = req.params.id
    const suppliersOne = await SuppliersModel.findById(id)
    res.json(suppliersOne)
})

app.get('/readProduct/:id', async (req, res) => {
    let id = req.params.id
    const productOne = await productModel.findById(id)
    res.json(productOne)
})

app.put('/updateProduct/:id', async (req, res) => {

    const productOne = await productModel.findByIdAndUpdate(
        req.params.id,
        req.body
    )
    res.json(productOne)
})


app.put('/updatesuppliers/:id', async (req, res) => {

    const suppliersOne = await SuppliersModel.findByIdAndUpdate(
        req.params.id,
        req.body
    )
    res.json(suppliersOne)
})

app.delete('/deletesuppliers/:id', async (req, res) => {

    const suppliersOne = await SuppliersModel.findByIdAndDelete(
        req.params.id,
    
    )
    res.json(suppliersOne)
})
app.delete('/deleteProduct/:id', async (req, res) => {
    const productOne = await productModel.findByIdAndDelete(
        req.params.id
      
    )
    res.json(productOne)
})







app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})