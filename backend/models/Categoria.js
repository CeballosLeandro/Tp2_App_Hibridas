import mongoose from 'mongoose';
const schema = new mongoose.Schema({ id: { type: Number, unique: true, required: true }, nombre: { type: String, required: true, trim: true } }, { strict: false, versionKey: false });
export default mongoose.model('Categoria', schema);
