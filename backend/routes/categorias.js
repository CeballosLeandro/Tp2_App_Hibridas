import { Router } from 'express'; import Categoria from '../models/Categoria.js'; import Pelicula from '../models/Pelicula.js';
const router=Router(); const fail=(res,e)=>res.status(e.name==='ValidationError'?400:500).json({mensaje:e.message});
router.get('/',async(_q,r)=>{try{r.json(await Categoria.find().sort({id:1}).lean())}catch(e){fail(r,e)}});
router.get('/:id',async(q,r)=>{try{const x=await Categoria.findOne({id:Number(q.params.id)}).lean();x?r.json(x):r.status(404).json({mensaje:'Categoría no encontrada'})}catch(e){fail(r,e)}});
router.post('/',async(q,r)=>{try{const id=(await Categoria.findOne().sort({id:-1}).lean())?.id||0;r.status(201).json(await Categoria.create({...q.body,id:id+1}))}catch(e){fail(r,e)}});
router.put('/:id',async(q,r)=>{try{const x=await Categoria.findOneAndUpdate({id:Number(q.params.id)},q.body,{new:true,runValidators:true}).lean();x?r.json(x):r.status(404).json({mensaje:'Categoría no encontrada'})}catch(e){fail(r,e)}});
router.delete('/:id',async(q,r)=>{try{const id=Number(q.params.id);const x=await Categoria.findOneAndDelete({id});if(!x)return r.status(404).json({mensaje:'Categoría no encontrada'});await Pelicula.updateMany({},{$pull:{categoriaIds:id}});r.json({mensaje:'Categoría eliminada'})}catch(e){fail(r,e)}});
export default router;
