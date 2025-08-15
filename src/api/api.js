const BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/+$/,'')
async function get(path){
  if(!BASE) return []
  const res = await fetch(`${BASE}${path}`, { headers: { 'Accept':'application/json' } })
  if(!res.ok) throw new Error(`HTTP ${res.status} on ${path}`)
  return res.json()
}
export const api = {
  getProjects: () => get('/api/projects').catch(() => []),
  getSkills:   () => get('/api/skills').catch(() => []),
}
