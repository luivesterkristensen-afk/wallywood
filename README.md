## Installation
1. Klon projektet ned
2. npm install
3. npx prisma generate


4. oprette .env fil i roden

udfyld med dette:

DATABASE_URL="database sti"

JWT_ACCESS_SECRET="Insert your access secret here"
JWT_REFRESH_SECRET="Insert your refresh secret here"


5. npm run seed
6. npm run dev




## Kører på http://localhost:4000


## Postman:

AUTH
POST   http://localhost:4000/auth/login
POST   http://localhost:4000/auth/refresh
POST   http://localhost:4000/auth/logout
GET    http://localhost:4000/auth/admin
GET    http://localhost:4000/auth/users

USERS
GET    http://localhost:4000/users
GET    http://localhost:4000/users/:id
POST   http://localhost:4000/users
PUT    http://localhost:4000/users/:id
DELETE http://localhost:4000/users/:id

POSTERS
GET    http://localhost:4000/posters
GET    http://localhost:4000/posters/:id
GET    http://localhost:4000/posters/slug/:slug
GET    http://localhost:4000/posters?genre=:slug
POST   http://localhost:4000/posters
PUT    http://localhost:4000/posters/:id
DELETE http://localhost:4000/posters/:id

GENRES
GET    http://localhost:4000/genres
GET    http://localhost:4000/genres/:id
POST   http://localhost:4000/genres
PUT    http://localhost:4000/genres/:id
DELETE http://localhost:4000/genres/:id