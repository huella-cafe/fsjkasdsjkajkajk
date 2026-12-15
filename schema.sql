CREATE DATABASE IF NOT EXISTS huella_y_cafe;
USE huella_y_cafe;

-- 1. Servicios de peluquería canina
CREATE TABLE grooming_services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria VARCHAR(60) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  duracion_min INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  imagen_url VARCHAR(255)
);

-- 2. Productos de cafetería y menú apto para perros
CREATE TABLE cafe_products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  apto_perros BOOLEAN DEFAULT FALSE,
  precio DECIMAL(10,2) NOT NULL,
  imagen_url VARCHAR(255)
);

-- 3. Ficha canina (salud, temperamento y cuidados)
CREATE TABLE dog_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  perro_nombre VARCHAR(100) NOT NULL,
  raza_tamano VARCHAR(80) NOT NULL,
  temperamento VARCHAR(120),
  alergias_cuidados TEXT,
  tutor_nombre VARCHAR(100) NOT NULL
);

-- 4. Galería y bitácora de peluquería
CREATE TABLE grooming_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  perro_nombre VARCHAR(100) NOT NULL,
  servicio_realizado VARCHAR(120) NOT NULL,
  nota_cuidado TEXT NOT NULL,
  foto_url VARCHAR(255),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Turnos sincronizados con cafetería
CREATE TABLE synced_visits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tutor_nombre VARCHAR(100) NOT NULL,
  perro_nombre VARCHAR(100) NOT NULL,
  service_id INT NOT NULL,
  mesa_cafe VARCHAR(30),
  estado_turno VARCHAR(40) DEFAULT 'En peluquería / Esperando en café',
  FOREIGN KEY (service_id) REFERENCES grooming_services(id)
);

-- 6. Combos y facturación
CREATE TABLE combos_billing (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_nombre VARCHAR(100) NOT NULL,
  tipo_combo VARCHAR(80) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  pagado BOOLEAN DEFAULT TRUE
);

-- 7. Finanzas conjuntas del espacio
CREATE TABLE space_finance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  concepto VARCHAR(140) NOT NULL,
  unidad ENUM('Peluqueria', 'Cafeteria', 'Compartido') NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  fecha DATE NOT NULL
);

INSERT INTO grooming_services (categoria, nombre, duracion_min, precio, imagen_url) VALUES
('BAÑO Y CEPILLADO', 'Baño Botánico & Secado Suave', 60, 18000.00, 'img/bano-canino.jpg'),
('ESTILISMO', 'Corte de Raza & Perfilado', 90, 24000.00, 'img/corte-canino.jpg'),
('CUIDADOS', 'Deslanado, Uñas & Oídos', 45, 14500.00, 'img/cuidado-patitas.jpg'),
('COMBO COMPLETO', 'Spa Canino + Merienda en Café', 105, 31000.00, 'img/combo-cafe.jpg');