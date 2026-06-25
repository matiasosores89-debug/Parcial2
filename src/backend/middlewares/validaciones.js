const validarProducto = (req, res, next) => {
  const { nombre, categoria, talle, color, precio, stock } = req.body;

  // Validar campos obligatorios
  if (!nombre || !nombre.trim()) {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }
  if (!categoria || !categoria.trim()) {
    return res.status(400).json({ error: 'La categoría es obligatoria' });
  }
  if (!talle || !talle.trim()) {
    return res.status(400).json({ error: 'El talle es obligatorio' });
  }
  if (!color || !color.trim()) {
    return res.status(400).json({ error: 'El color es obligatorio' });
  }
  if (precio === undefined || precio === null || isNaN(parseFloat(precio)) || parseFloat(precio) <= 0) {
    return res.status(400).json({ error: 'El precio debe ser un número mayor a 0' });
  }
  if (stock === undefined || stock === null || isNaN(parseInt(stock)) || parseInt(stock) < 0) {
    return res.status(400).json({ error: 'El stock debe ser un número entero mayor o igual a 0' });
  }

  // Limpiar espacios
  req.body.nombre = nombre.trim();
  req.body.categoria = categoria.trim();
  req.body.talle = talle.trim();
  req.body.color = color.trim();
  req.body.precio = parseFloat(precio);
  req.body.stock = parseInt(stock);

  next();
};

module.exports = { validarProducto };