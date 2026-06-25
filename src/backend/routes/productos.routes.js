const express = require('express');
const router = express.Router();
const { validarProducto } = require('../middlewares/validaciones');

const {
  getProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto
} = require('../controllers/productos.controller');

// Rutas
router.get('/', getProductos);
router.get('/:id', getProductoById);
router.post('/', validarProducto, createProducto);
router.put('/:id', validarProducto, updateProducto);
router.delete('/:id', deleteProducto);

module.exports = router;