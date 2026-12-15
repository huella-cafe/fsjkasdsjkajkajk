const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

let db = {
  services: [
    { id: 'srv-bano', categoria: 'BAÑO Y CEPILLADO', nombre: 'Baño Botánico & Secado Suave', duracion: '60 min', precio: '$18.000', imagen: 'img/bano-canino.jpg' },
    { id: 'srv-corte', categoria: 'ESTILISMO', nombre: 'Corte de Raza & Perfilado', duracion: '90 min', precio: '$24.000', imagen: 'img/corte-canino.jpg' },
    { id: 'srv-patitas', categoria: 'CUIDADOS', nombre: 'Deslanado, Uñas & Oídos', duracion: '45 min', precio: '$14.500', imagen: 'img/cuidado-patitas.jpg' },
    { id: 'srv-combo', categoria: 'COMBO COMPLETO', nombre: 'Spa Canino + Merienda en Café', duracion: '105 min', precio: '$31.000', imagen: 'img/combo-cafe.jpg' }
  ],
  visits: [],
  gallery: []
};

app.get('/api/health', (req, res) => {
  res.json({ ok: true, proyecto: 'Huella & Café - Peluquería y Cafetería Pet Friendly' });
});

app.get('/api/services', (req, res) => res.json(db.services));
app.get('/api/visits', (req, res) => res.json(db.visits));

app.post('/api/visits', (req, res) => {
  const { tutor, perro, servicio, mesaCafe } = req.body;
  if (!tutor || !perro || !servicio) {
    return res.status(400).json({ error: 'Completá tutor, nombre del perro y servicio.' });
  }
  const nueva = {
    id: Date.now(),
    tutor,
    perro,
    servicio,
    mesaCafe: mesaCafe || 'Patio Pet Friendly',
    estado: 'Turno agendado y sincronizado con cafetería'
  };
  db.visits.push(nueva);
  res.status(201).json(nueva);
});

app.get('/api/gallery', (req, res) => res.json(db.gallery));
app.post('/api/gallery', (req, res) => {
  const item = { id: Date.now(), ...req.body };
  db.gallery.unshift(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`Servidor Huella & Café activo en http://localhost:${PORT}`);
});