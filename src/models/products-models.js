// import {readCatalog, writeCatalog} from "./catalog.js";
import {collection, addDoc, getDocs, getDoc, doc, deleteDoc, updateDoc} from "firebase/firestore";
import {db} from "../config/firebase.js";

const productsCollection = collection(db, "productos");

export const obtener = async ({categoriaId}) => {

    const productsSnapshot = await getDocs(productsCollection);
    const productos = productsSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
    
    if(categoriaId) {
        return productos.filter(p => p.categoriaId === parseInt(categoriaId));
    }
    
    return productos;
}

export const obtenerPorId = async (id) => {

    const docRef = doc(productsCollection, id);
    const docSnapshot = await getDoc(docRef); 
    
    if(!docSnapshot.exists()) {
        return null;
    }

    return {id: docSnapshot.id, ...docSnapshot.data()};
};

export const crear = async ({nombre, precio, stock, categoriaId}) => {

    const productRef = await addDoc(productsCollection, {
        nombre,
        precio,
        stock,
        categoriaId
    });

    return {id: productRef.id, nombre, precio, stock, categoriaId};

};

export const eliminar = async (id) => {
    
    const docRef = doc(productsCollection, id);
    const docSnapshot = await getDoc(docRef);

    if(!docSnapshot.exists()) {
        return null;
    }

    await deleteDoc(docRef);

    return {id: docSnapshot.id, ...docSnapshot.data()};
};

export const actualizar = async (id, {nombre, precio, stock, categoriaId}) => {
    const docRef = doc(productsCollection, id);
    const docSnapshot = await getDoc(docRef);

    if(!docSnapshot.exists()) {
        return null;
    }

    await updateDoc(docRef, {nombre, precio, stock, categoriaId});

    return {id: docSnapshot.id, nombre, precio, stock, categoriaId};
}

export const actualizarStock = async () => {

}

export const modificarPrecio = async (id, nuevoPrecio) => {
    const catalog = await readCatalog();
    const index = catalog.productos.findIndex(p => p.id === parseInt(id));
    if(index !== -1) {
        catalog.productos[index].precio = nuevoPrecio;
        await writeCatalog(catalog);
        return catalog.productos[index];
    }
    return null;
}