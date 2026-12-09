
const express = require('express');
const router = express.Router();
const db = require('../db');

// READ + FILTER
router.get('/', (req, res) => {

    const { category } = req.query;

    let sql = 'SELECT * FROM inventory';
    let values = [];

    if (category && category !== 'All') {
        sql += ' WHERE category = ?';
        values.push(category);
    }

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(result);
    });
});


// CREATE - INSERT PRODUCT
router.post('/', (req, res) => {

    const {
        product_id,
        product_name,
        category,
        quantity,
        price
    } = req.body;

    if (!product_id || !product_name || !category ||
        quantity == null || price == null ||
        Number(quantity) < 0 || Number(price) < 0 ||
        !Number.isFinite(Number(quantity)) ||
        !Number.isFinite(Number(price))) {

        return res.status(400).json({
            message: 'Please provide valid product details'
        });
    }

    const sql = `
        INSERT INTO inventory
        (product_id, product_name, category, quantity, price)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        product_id,
        product_name,
        category,
        Number(quantity),
        Number(price)
    ], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.status(201).json({
            message: 'Product inserted successfully!',
            productId: product_id
        });
    });
});


// UPDATE PRODUCT
router.put('/:id', (req, res) => {

    const { id } = req.params;

    const {
        product_name,
        category,
        quantity,
        price
    } = req.body;

    if (!product_name || !category ||
        quantity == null || price == null ||
        Number(quantity) < 0 || Number(price) < 0 ||
        !Number.isFinite(Number(quantity)) ||
        !Number.isFinite(Number(price))) {

        return res.status(400).json({
            message: 'Please provide valid product details'
        });
    }

    const sql = `
        UPDATE inventory
        SET product_name = ?,
            category = ?,
            quantity = ?,
            price = ?
        WHERE product_id = ?
    `;

    db.query(sql, [
        product_name,
        category,
        Number(quantity),
        Number(price),
        id
    ], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found or no changes made'
            });
        }

        res.json({
            message: 'Product updated successfully!'
        });
    });
});


// DELETE PRODUCT
router.delete('/:id', (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM inventory
        WHERE product_id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.json({
            message: 'Product deleted successfully!'
        });
    });
});

module.exports = router;
