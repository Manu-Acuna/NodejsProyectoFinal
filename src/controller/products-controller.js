import * as productsModel from '../models/products-models.js';

export const  getProducts =  productsModel.getProductos;

export const getProductById = productsModel.getProductoById;

export const createProduct = async (req, res) => {
    const {nombre, precio, stock, categoriaId} = req.body ?? {};

    if(!nombre || !precio || !stock || !categoriaId) {
        return res.status(422).json({error: "Faltan datos del producto"});
    }
    const newProduct = await productsModel.crearProducto({nombre, precio, stock, categoriaId});
    res.status(201).json(newProduct);
    console.log("Producto creado:", newProduct);
};

export const deleteProduct = async (req, res) => {
    const {id} = req.params;
    const deleted = await productsModel.eliminarProducto(id);

    deleted ? res.json({message: "Producto eliminado"}) : res.status(404).json({error: "Producto no encontrado"});
}