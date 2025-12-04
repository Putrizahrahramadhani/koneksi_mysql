import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { findByEmail, createUser } from '../models/user.js';

export const register = async (req, res) => {
    const { name, email, password } = req.body;
    const [exit] = await findByEmail(email);
    if (exit.length) return res.status(400).json({ msg: "Email sudah digunakan" });

    const hashed = await bcrypt.hash(password, 10);
    await createUser(name, email, hashed);

    res.json({ msg: "User berhasil didaftarkan" });
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const [users] = await findByEmail(email);
    if (!users.length) return res.status(400).json({ msg: "Email tidak ditemukan" });

    const valid = await bcrypt.compare(password, users[0].password);
    if (!valid) return res.status(400).json({ msg: "Password salah" });

    const token = jwt.sign(
        { id: users[0].id, role: users[0].role },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    res.json({ msg: "Login berhasil", token });
};