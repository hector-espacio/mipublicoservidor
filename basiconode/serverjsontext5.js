//const http = require('node:http');
const http = require('http');


const PORT = 3002;
const productos = [
  { id: 1, nombre: 'Teclado', categoria: 'Periféricos', precio: 25000, stock: 18 },
  { id: 2, nombre: 'Mouse', categoria: 'Periféricos', precio: 15000, stock: 34 },
  { id: 3, nombre: 'Monitor 24"', categoria: 'Pantallas', precio: 185000, stock: 9 },
  { id: 4, nombre: 'Monitor 27"', categoria: 'Pantallas', precio: 260000, stock: 5 },
  { id: 5, nombre: 'Auriculares', categoria: 'Audio', precio: 38000, stock: 22 },
  { id: 6, nombre: 'Micrófono USB', categoria: 'Audio', precio: 52000, stock: 12 },
  { id: 7, nombre: 'Parlantes', categoria: 'Audio', precio: 44000, stock: 15 },
  { id: 8, nombre: 'Webcam HD', categoria: 'Video', precio: 34000, stock: 14 },
  { id: 9, nombre: 'Cable HDMI', categoria: 'Cables', precio: 7500, stock: 60 },
  { id: 10, nombre: 'Cable USB-C', categoria: 'Cables', precio: 6800, stock: 75 },
  { id: 11, nombre: 'Hub USB', categoria: 'Conectividad', precio: 22000, stock: 27 },
  { id: 12, nombre: 'Router Wi-Fi', categoria: 'Conectividad', precio: 69000, stock: 11 },
  { id: 13, nombre: 'SSD 480GB', categoria: 'Almacenamiento', precio: 58000, stock: 19 },
  { id: 14, nombre: 'SSD 1TB', categoria: 'Almacenamiento', precio: 96000, stock: 16 },
  { id: 15, nombre: 'Disco Externo 1TB', categoria: 'Almacenamiento', precio: 105000, stock: 8 },
  { id: 16, nombre: 'Pendrive 64GB', categoria: 'Almacenamiento', precio: 14000, stock: 45 },
  { id: 17, nombre: 'Mousepad XL', categoria: 'Accesorios', precio: 12000, stock: 31 },
  { id: 18, nombre: 'Soporte Notebook', categoria: 'Accesorios', precio: 19500, stock: 20 },
  { id: 19, nombre: 'Silla Ergonómica', categoria: 'Mobiliario', precio: 240000, stock: 6 },
  { id: 20, nombre: 'Lámpara Escritorio', categoria: 'Iluminación', precio: 29000, stock: 13 },
];

const renderHtml = (items) => {
  const filas = items
    .map(
      (p) =>
        `<tr><td>${p.id}</td><td>${p.nombre}</td><td><span class="cat">${p.categoria}</span></td><td class="stock">${p.stock}</td><td class="precio">$${p.precio}</td></tr>`
    )
    .join('');
  return `<!doctype html><html lang="es">
  <head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Productos</title>
  <style>
    *,*::before,*::after{box-sizing:border-box}
    body{font-family:system-ui,sans-serif;background:#f4f7fb;color:#1e293b;margin:0;padding:1.25rem}
    .card{width:100%;max-width:720px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:10px;padding:1.25rem;box-shadow:0 4px 14px rgba(15,23,42,.06)}
    h1{margin:0 0 1rem;font-size:1.25rem;color:#0f172a}
    .table-wrap{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}
    table{width:100%;min-width:460px;border-collapse:collapse}
    th,td{padding:.55rem .6rem;border-bottom:1px solid #e2e8f0;text-align:left;font-size:.9rem}
    th{background:#e0f2fe;color:#0369a1;white-space:nowrap}
    .cat{display:inline-block;background:#f1f5f9;color:#334155;padding:.2rem .45rem;border-radius:6px;font-size:.82rem;white-space:nowrap}
    .stock{text-align:right;font-weight:600;color:#1d4ed8;white-space:nowrap}
    .precio{text-align:right;font-weight:600;color:#15803d;white-space:nowrap}
    @media (max-width:480px){
      body{padding:.75rem}
      .card{padding:.9rem}
      th,td{padding:.5rem .45rem;font-size:.84rem}
    }
  </style></head>
  <body><div class="card"><h1>Productos</h1><div class="table-wrap"><table><thead><tr><th>ID</th><th>Nombre</th><th>Categoría</th><th>Stock</th><th>Precio</th></tr></thead><tbody>${filas}</tbody></table></div></div></body></html>`;
};

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/productos') {
    const accept = req.headers.accept || '';

    if (accept.includes('text/html')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(renderHtml(productos));
      return;
    }

    if (accept.includes('text/plain')) {
      const texto =
        productos
          .map((p) => `${p.id} - ${p.nombre} [${p.categoria}] (Stock: ${p.stock}): $${p.precio}`)
          .join('\n') + '\n';
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(texto);
      return;
    }

    if (accept.includes('application/json') || accept.includes('*/*') || accept === '') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(productos));
      return;
    }

    res.writeHead(406, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Solo se acepta text/html, text/plain o application/json' }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
