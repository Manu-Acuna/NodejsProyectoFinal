import * as productsModel from '../models/products-models.js';

export const obtenerProductos = async (req, res) => {
    try {
        const {categoriaId} = req.query || {};
        const productos = await productsModel.obtener({categoriaId});
        res.json(productos);
    } catch (error) {
        res.status(500).json({error: "Error al obtener los productos"});
    }
}        

export const obtenerProductoPorId = async (req, res) => {
    try {
        const {id} = req.params;
        const producto = await productsModel.obtenerPorId(id);
        producto ? res.json(producto) : res.status(404).json({error: "Producto no encontrado"});
    } catch (error) {
        res.status(500).json({error: "Error al obtener el producto"});
    }
}

export const crearProducto = async (req, res) => {
    try {
        const {nombre, precio, stock, categoriaId} = req.body ?? {};
        if(!nombre || !precio || !stock || !categoriaId) {
            return res.status(422).json({error: "Faltan datos del producto"});
        }
        const newProduct = await productsModel.crear({nombre, precio, stock, categoriaId});
        res.status(201).json(newProduct);
        console.log("Producto creado:", newProduct);
    } catch (error) {
        res.status(500).json({error: "Error al crear el producto"});
    }
    
};

export const eliminarProducto = async (req, res) => {
    try {
        const {id} = req.params;
        const deleted = await productsModel.eliminar(id);
        
        if(!deleted) {
            return res.status(404).json({error: "Producto no encontrado"});
        }

        res.send({message: "Producto eliminado correctamente", deleted});

    } catch (error) {
        res.status(500).json({error: "Error al eliminar el producto"});
    }
}

export const actualizarProducto = async (req, res) => {
    try {
        const {id} = req.params;
        const {nombre, precio, stock, categoriaId} = req.body ?? {};

        if(!nombre || !precio || !stock || !categoriaId) {
            return res.status(422).json({error: "Faltan datos del producto"});
        }

        const updatedProduct = await productsModel.actualizar(id, {nombre, precio, stock, categoriaId});
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({error: "Error al actualizar el producto"});
    }
}