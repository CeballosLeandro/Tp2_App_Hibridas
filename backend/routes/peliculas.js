import { Router } from 'express'; import Pelicula from '../models/Pelicula.js';
const router = Router();
const fail = (res, error) => res.status(error.name === 'ValidationError' ? 400 : 500).json({ mensaje: error.message });
router.get('/', async (_req,res) => { try { res.json(await Pelicula.find().sort({id:1}).lean()); } catch(e){fail(res,e);} });
router.get('/:id', async (req,res) => { try { const item=await Pelicula.findOne({id:Number(req.params.id)}).lean(); item?res.json(item):res.status(404).json({mensaje:'Contenido no encontrado'}); } catch(e){fail(res,e);} });
router.post('/', async (req,res) => { try { const id=(await Pelicula.findOne().sort({id:-1}).lean())?.id || 0; res.status(201).json(await Pelicula.create({...req.body,id:id+1})); } catch(e){fail(res,e);} });
router.put('/:id', async (req,res) => { try { const item=await Pelicula.findOneAndUpdate({id:Number(req.params.id)},req.body,{new:true,runValidators:true}).lean(); item?res.json(item):res.status(404).json({mensaje:'Contenido no encontrado'}); } catch(e){fail(res,e);} });
router.delete('/:id', async (req,res) => { try { const item=await Pelicula.findOneAndDelete({id:Number(req.params.id)}); item?res.json({mensaje:'Contenido eliminado'}):res.status(404).json({mensaje:'Contenido no encontrado'}); } catch(e){fail(res,e);} });
export default router;
