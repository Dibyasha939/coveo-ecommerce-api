const express = require('express');
const path = require('path');

const app = express();

const products = require('./products.json');


// --------------------------------------------------
// Middleware
// --------------------------------------------------

app.use(express.json());


// --------------------------------------------------
// Serve Coveo training website
// --------------------------------------------------

app.use(express.static(path.join(__dirname, 'public')));


// --------------------------------------------------
// Serve OpenAPI specification
// --------------------------------------------------

app.get('/openapi.json', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'openapi.json')
    );

});


// --------------------------------------------------
// Product APIs
// --------------------------------------------------


// Get all products

app.get('/products', (req, res) => {

    res.json(products);

});


// Get total product count

app.get('/products/count', (req, res) => {

    res.json({
        totalProducts: products.length
    });

});


// Get products by category

app.get('/products/category/:category', (req, res) => {

    const category =
        req.params.category.toLowerCase();

    const result =
        products.filter(
            p => p.category.toLowerCase() === category
        );

    res.json(result);

});


// Get product by ID

app.get('/products/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const product =
        products.find(
            p => p.id === id
        );

    if (product) {

        res.json(product);

    } else {

        res.status(404).json({
            message: 'Product not found'
        });

    }

});


// --------------------------------------------------
// Start server
// --------------------------------------------------

const port = process.env.PORT || 3000;

app.listen(port, () => {

    console.log(`Server running on port ${port}`);

});