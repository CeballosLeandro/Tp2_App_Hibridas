import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const PeliculasContext=createContext();
export function PeliculasProvider({children}) {
 const [peliculas,setPeliculas]=useState([]), [categorias,setCategorias]=useState([]), [cargando,setCargando]=useState(true), [error,setError]=useState('');
 async function cargar(){ setCargando(true);try{const [p,c]=await Promise.all([api.peliculas(),api.categorias()]);setPeliculas(p);setCategorias(c);setError('')}catch(e){setError(e.message)}finally{setCargando(false)} }
 useEffect(()=>{cargar()},[]);
 async function agregarPelicula(datos){const x=await api.crearPelicula(datos);setPeliculas(prev=>[...prev,x]);return x}
 async function editarPelicula(id,datos){const x=await api.editarPelicula(id,datos);setPeliculas(prev=>prev.map(p=>p.id===id?x:p));return x}
 async function eliminarPelicula(id){await api.eliminarPelicula(id);setPeliculas(prev=>prev.filter(p=>p.id!==id))}
 async function agregarCategoria(datos){const x=await api.crearCategoria(datos);setCategorias(prev=>[...prev,x]);return x}
 async function editarCategoria(id,datos){const x=await api.editarCategoria(id,datos);setCategorias(prev=>prev.map(c=>c.id===id?x:c));return x}
 async function eliminarCategoria(id){await api.eliminarCategoria(id);setCategorias(prev=>prev.filter(c=>c.id!==id));setPeliculas(prev=>prev.map(p=>({...p,categoriaIds:(p.categoriaIds||[]).filter(x=>x!==id)})))}
 return <PeliculasContext.Provider value={{peliculas,categorias,cargando,error,recargar:cargar,agregarPelicula,editarPelicula,eliminarPelicula,agregarCategoria,editarCategoria,eliminarCategoria}}>{children}</PeliculasContext.Provider>
}
export function usePeliculas(){const x=useContext(PeliculasContext);if(!x)throw Error('usePeliculas debe utilizarse dentro de PeliculasProvider');return x}
