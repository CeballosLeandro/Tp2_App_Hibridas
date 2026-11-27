import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
const AuthContext=createContext(); const CLAVE_SESION='vivi-sesion';
export function AuthProvider({children}) {
 const [usuarios,setUsuarios]=useState([]);const [usuario,setUsuario]=useState(null);
 useEffect(()=>{const id=Number(localStorage.getItem(CLAVE_SESION));if(!id)return;api.usuarios().then(us=>{setUsuarios(us);setUsuario(us.find(u=>u.id===id)||null)}).catch(()=>localStorage.removeItem(CLAVE_SESION))},[]);
 async function iniciarSesion(email,password){try{const u=await api.login({email,password});setUsuarios(prev=>[...prev.filter(x=>x.id!==u.id),u]);setUsuario(u);localStorage.setItem(CLAVE_SESION,u.id);return {exito:true}}catch(e){return {exito:false,mensaje:e.message}}}
 async function registrarUsuario(nombre,email,password){try{const u=await api.registrar({nombre,email,password});setUsuarios(prev=>[...prev,u]);setUsuario(u);localStorage.setItem(CLAVE_SESION,u.id);return {exito:true}}catch(e){return {exito:false,mensaje:e.message}}}
 function cerrarSesion(){localStorage.removeItem(CLAVE_SESION);setUsuario(null)}
 async function actualizarFavoritosUsuario(favoritos){if(!usuario)return;try{const u=await api.favoritos(usuario.id,favoritos);setUsuario(u);setUsuarios(prev=>prev.map(x=>x.id===u.id?u:x))}catch(e){console.error(e)}}
 return <AuthContext.Provider value={{usuarios,usuario,autenticado:Boolean(usuario),esAdmin:usuario?.rol==='admin',iniciarSesion,registrarUsuario,cerrarSesion,actualizarFavoritosUsuario}}>{children}</AuthContext.Provider>
}
export function useAuth(){const x=useContext(AuthContext);if(!x)throw Error('useAuth debe utilizarse dentro de AuthProvider.');return x}
