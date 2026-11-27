const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');
export async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  const data = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.mensaje || `Error HTTP ${response.status}`);
  return data;
}
export const api = {
  peliculas: () => request('/peliculas'),
  crearPelicula: data => request('/peliculas', { method:'POST', body:JSON.stringify(data) }),
  editarPelicula: (id,data) => request(`/peliculas/${id}`, {method:'PUT',body:JSON.stringify(data)}),
  eliminarPelicula: id => request(`/peliculas/${id}`, {method:'DELETE'}),
  categorias: () => request('/categorias'),
  crearCategoria: data => request('/categorias',{method:'POST',body:JSON.stringify(data)}),
  editarCategoria: (id,data) => request(`/categorias/${id}`,{method:'PUT',body:JSON.stringify(data)}),
  eliminarCategoria: id => request(`/categorias/${id}`,{method:'DELETE'}),
  usuarios: () => request('/usuarios'),
  login: data => request('/usuarios/login',{method:'POST',body:JSON.stringify(data)}),
  registrar: data => request('/usuarios/registro',{method:'POST',body:JSON.stringify(data)}),
  favoritos: (id, favoritos) => request(`/usuarios/${id}/favoritos`,{method:'PUT',body:JSON.stringify({favoritos})})
};
