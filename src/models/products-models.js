import { writeFile } from "fs/promises";
import {readFile} from "fs/promises";

const dataURL = new URL("../../data/catalog.json", import.meta.url);

// console.log(dataURL);

const readCatalog = async () => {
    const catalogJSON = await readFile(dataURL, "utf-8");
    const catalog = JSON.parse(catalogJSON);
    return catalog;
};

const writeCatalog = async (catalog) => {
    const catalogJSON = JSON.stringify(catalog, null, 2);
    await writeFile(dataURL, catalogJSON, "utf-8");
};

export const getProductos = async (req, res) => {
    // const categoriaId = req.query.categoriaId;
    const {productos} = await readCatalog(); //
    const {categoriaId} = req.query || {}; // leer
    if(!categoriaId){
        return res.json(productos);
    } else {
        const productosFiltrados = productos.filter(p => p.categoriaId === parseInt(categoriaId));
        res.json(productosFiltrados);
    }
};

export const getProductoById = async (req, res) => {
    const {id} = req.params;
    const {productos} = await readCatalog();
    const producto = productos.find(p => p.id === parseInt(id));
    producto ? res.json(producto) : res.status(404).json({error: "Producto no encontrado"});
};

export const crearProducto = async ({nombre, precio, stock, categoriaId}) => {

    const catalog = await readCatalog();

    const ids = catalog.productos.map((p) => Number(p.id));
    const nextId = Math.max(0, ...ids) + 1;

    const nuevoProducto = {
        id: nextId,
        nombre,
        precio,
        stock,
        categoriaId 
    };
    
    catalog.productos.push(nuevoProducto);
    await writeCatalog(catalog);
    return nuevoProducto;
};

export const eliminarProducto = async (id) => {
    
    const catalog = await readCatalog();
    const index = catalog.productos.findIndex(p => p.id === parseInt(id));
    if(index !== -1) {
        catalog.productos.splice(index, 1);
        await writeCatalog(catalog);
        return true;
    }
    return false; 
};

export const actualizarProducto = async (id, {nombre, precio, stock, categoriaId}) => {
    const catalog = await readCatalog();
    const index = catalog.productos.findIndex(p => p.id === parseInt(id));
    if(index !== -1) {
        const productoActualizado = {
            id: parseInt(id),
            nombre,
            precio,
            stock,
            categoriaId
        };
        catalog.productos[index] = productoActualizado;
        await writeCatalog(catalog);
        return productoActualizado;
    }
    return null;
}

export const actualizarStock = async () => {

}

export const modificarPrecio = async(id, nuevoPrecio) => {
    const catalog = await readCatalog();
    const index = catalog.productos.findIndex(p => p.id === parseInt(id));
    if(index !== -1) {
        catalog.productos[index].precio = nuevoPrecio;
        await writeCatalog(catalog);
        return catalog.productos[index];
    }
    return null;
}