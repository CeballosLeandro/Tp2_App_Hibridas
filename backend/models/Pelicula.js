import mongoose from 'mongoose';
const schema = new mongoose.Schema({ id: { type: Number, unique: true, required: true }, titulo: { type: String, required: true, trim: true }, anio: { type: Number, required: true }, tipo: { type: String, enum: ['pelicula','serie'], required: true }, categoriaIds: [Number] }, { strict: false, versionKey: false });
export default mongoose.model('Pelicula', schema);
