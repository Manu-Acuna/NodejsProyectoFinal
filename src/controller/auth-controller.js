import {crear, buscarPorEmail} from "../models/auth-models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const register = async (req, res) => {
    const {email, password} = req.body || {};
    
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password || password.length < 6) {
        return res.status(400).json({message: "Email y password son requeridos y password debe tener al menos 6 caracteres."});
    }

    const usuarioExiste = await buscarPorEmail(email);

    if (usuarioExiste) {
        return res.status(409).json({message: "El email ya esta registrado."});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createUser = await crear({email, password: hashedPassword});

    res.status(201).send({id: createUser.id, email: createUser.email});
}

export const login = async (req, res) => {
    const {email, password} = req.body || {};

    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).send("Email o password incorrectos.");
    }

    const usuario = await buscarPorEmail(email);

    if (!usuario || typeof password !== "string" || !password) {
        return res.status(400).send("Email o contrasena incorrectos");
    }

    const passwordValido = await bcrypt.compare(password, usuario.password);

    if (!passwordValido) {
        return res.status(400).send("Email o contrasena incorrectos");
    }

    const token = jwt.sign({id: usuario.id, email: usuario.email}, process.env.JWT_SECRET, {expiresIn: "1h"});

    res.send({token});
}