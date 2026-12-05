// Prefixa caminhos de public/ com a base configurada no Vite (import.meta.env.BASE_URL).
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`
