# Veloris - PERN E-Commerce (Assignment 03)

## Prerequisites
Node.js 18+, PostgreSQL 14+ (running), npm.

## 1. Database
Create an empty database (tables are created automatically by Sequelize):

    psql -U postgres -c "CREATE DATABASE shopdb;"

## 2. Backend
    cd server
    cp .env.example .env      # then put YOUR postgres password in DB_PASSWORD
    npm install
    npm run seed              # creates tables + 4 categories, 19 products, demo user
    npm run dev               # http://localhost:5000

## 3. Frontend
    cd client
    npm install
    npm run dev               # http://localhost:5173

Demo login: **demo@shop.com / demo123** (or register a new user on the Login page).
Mock payment: any 16-digit card number works; a card ending in 0000 is declined.
