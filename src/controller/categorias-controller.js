import * as categoriasModel from '../models/categorias-models.js';

export const getCategorias = (req, res) => {
    res.json(categoriasModel.getCategorias());
}