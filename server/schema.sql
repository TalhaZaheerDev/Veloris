-- Database schema (PostgreSQL). Sequelize creates these automatically via sync(),
-- this file documents the structure for the assignment.
CREATE DATABASE shopdb;

CREATE TABLE "Users" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "Categories" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "Products" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  "categoryId" INTEGER REFERENCES "Categories"(id) ON DELETE SET NULL ON UPDATE CASCADE,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "CartItems" (
  id SERIAL PRIMARY KEY,
  quantity INTEGER NOT NULL DEFAULT 1,
  "userId" INTEGER REFERENCES "Users"(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "productId" INTEGER REFERENCES "Products"(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "Orders" (
  id SERIAL PRIMARY KEY,
  total DECIMAL(10,2) NOT NULL,
  status VARCHAR(255) DEFAULT 'PAID',
  "paymentRef" VARCHAR(255),
  "userId" INTEGER REFERENCES "Users"(id) ON DELETE SET NULL ON UPDATE CASCADE,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

CREATE TABLE "OrderItems" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  quantity INTEGER NOT NULL,
  "orderId" INTEGER REFERENCES "Orders"(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "createdAt" TIMESTAMPTZ NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL
);

-- Relationships:
--   Category 1 --- * Product        (Products.categoryId)
--   User     1 --- * CartItem       (CartItems.userId)
--   Product  1 --- * CartItem       (CartItems.productId)
--   User     1 --- * Order         (Orders.userId)
--   Order    1 --- * OrderItem     (OrderItems.orderId)
