# Ads Manager (Node.js + Express + Prisma + MySQL)

This is a starter Online Ads Management System using Node.js, Express, Prisma and MySQL. It includes Docker support to run both the API and a MySQL database.

## Features

- REST API (MVC)
- Prisma ORM with MySQL
- JWT authentication (register/login)
- Role-based access (ADMIN, ADVERTISER)
- CRUD for Users, Campaigns, Ads, AdPlacements
- Metrics: Clicks and Impressions
- Dockerized (docker-compose)

## Quick start

1. Copy `.env.example` to `.env` and adjust variables if needed.

2. Run docker-compose:

```bash
docker-compose up --build
```

This starts MySQL and the app. The app uses `npm run dev` to start with nodemon inside the container.

3. Run migrations (in another terminal):

```bash
# enter the app container or run locally if you have node installed
npm run migrate
npm run seed
```

4. Default seeded users:

- Admin: admin@example.com / password123
- Advertiser: advertiser@example.com / password123

5. Login to get JWT token:

POST /api/auth/login
{
  "email": "admin@example.com",
  "password": "password123"
}

Response will include `token`. Use this in Authorization header: `Bearer <token>`.

## Useful endpoints

- POST /api/auth/register
- POST /api/auth/login
- GET /api/users/me
- Campaigns: /api/campaigns
- Ads: /api/ads
- Placements: /api/placements
- Metrics: /api/metrics

## NPM scripts

- `npm run dev` - start server with nodemon
- `npm run start` - start server
- `npm run migrate` - run prisma migrate
- `npm run seed` - run seed script

## Notes

- Prisma client used is `@prisma/client`. After changing `schema.prisma`, run `npx prisma generate` or `npm run migrate` which will generate the client.
- This starter focuses on backend patterns and is meant to be extended.
