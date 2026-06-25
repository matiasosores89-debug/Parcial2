const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getProductos = async (req, res) => {
  try {
    const productos = await prisma.producto.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(productos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};

exports.getProductoById = async (req, res) => {
  const { id } = req.params;
  try {
    const producto = await prisma.producto.findUnique({
      where: { id: parseInt(id) }
    });

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

exports.createProducto = async (req, res) => {
  try {
    const producto = await prisma.producto.create({
      data: req.body
    });
    res.status(201).json(producto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

exports.updateProducto = async (req, res) => {
  const { id } = req.params;
  try {
    const productoExistente = await prisma.producto.findUnique({
      where: { id: parseInt(id) }
    });

    if (!productoExistente) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const producto = await prisma.producto.update({
      where: { id: parseInt(id) },
      data: req.body
    });

    res.json(producto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};

exports.deleteProducto = async (req, res) => {
  const { id } = req.params;
  try {
    const productoExistente = await prisma.producto.findUnique({
      where: { id: parseInt(id) }
    });

    if (!productoExistente) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await prisma.producto.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};