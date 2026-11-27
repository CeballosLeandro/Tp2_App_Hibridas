import mongoose from 'mongoose';
const schema = new mongoose.Schema({ id: { type: Number, unique: true, required: true }, nombre: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, password: { type: String, required: true, select: false }, rol: { type: String, enum: ['admin','usuario'], default: 'usuario' }, favoritos: [Number] }, { versionKey: false });
export default mongoose.model('Usuario', schema);
