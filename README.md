# Pleny Restaurant Management API

A REST API for managing restaurants, users, follow relationships, and recommendations – part one of the Pleny technical assessment.

## Features

- Restaurants
  - Create a restaurant (Arabic/English names, unique slug, 1-3 cuisines, geolocation)
  - List all restaurants, filter by cuisine
  - Get restaurant details by ID or slug
  - Find nearby restaurants within 1 km using MongoDB GeoSpatial queries

- Users
  - Create users with full name and favorite cuisines

- Follow system
  - Follow or unfollow a restaurant (unique constraint to avoid duplicates)

- Recommendations using MongoDB Aggregation Pipeline
  - Given a user ID, find other users with at least one matching favorite cuisine
  - Aggregate the restaurants those similar users follow
  - Return both the similar users and the recommended restaurants

- Full API documentation with Swagger UI

## Technology Stack

- NestJS – progressive Node.js framework
- TypeScript – type safety
- MongoDB – NoSQL database
- Mongoose – ODM
- Swagger – API documentation
- Docker – optional for running MongoDB

## Getting Started

### Prerequisites

- Node.js (version 18 or later)
- npm or yarn
- MongoDB (local or Docker)

### Installation

1. Clone the repository
   git clone https://github.com/zuck2001/restaurant-management.git
   cd restaurant-management

2. Install dependencies
   npm install

3. Create a .env file in the root
   MONGO_URI=mongodb://localhost:27017/pleny_assessment
   PORT=3000

4. Start MongoDB (using Docker for convenience)
   docker run --name mongodb -p 27017:27017 -d mongodb/mongodb-community-server:latest

5. Run the application
   npm run start:dev

6. Open Swagger documentation
   http://localhost:3000/api-docs

## API Endpoints

| Method | Endpoint                            | Description                         |
|--------|-------------------------------------|-------------------------------------|
| POST   | /restaurants                        | Create a new restaurant             |
| GET    | /restaurants                        | List restaurants (optional cuisine filter) |
| GET    | /restaurants/:idOrSlug              | Get restaurant details              |
| GET    | /restaurants/nearby?lng=&lat=       | Find restaurants within 1 km        |
| POST   | /users                              | Create a user                       |
| POST   | /follow                             | Follow a restaurant                 |
| DELETE | /follow?userId=&restaurantId=       | Unfollow a restaurant               |
| GET    | /recommendations?userId=            | Get personalised recommendations    |

## Example Request (cURL)

Create a restaurant:
curl -X POST http://localhost:3000/restaurants \
  -H "Content-Type: application/json" \
  -d '{"nameAr":"كنتاكي","nameEn":"KFC","cuisines":["Fried Chicken"],"lng":31.2357,"lat":30.0444}'

## Project Structure (simplified)

src/
├── restaurant/       # restaurant module (schema, service, controller, DTOs)
├── user/             # user module
├── follow/           # follow module
├── recommendation/   # aggregation pipeline service
├── app.module.ts
└── main.ts           # Swagger & validation setup

## Notes

- The application uses NestJS dependency injection and modular architecture.
- Input validation is done with class-validator.
- The recommendations endpoint uses a single MongoDB aggregation pipeline (no client-side joins).

## Author

Prepared for Pleny, Inc. – Software and Data Engineer Technical Assessment (Part 1)
Karam M. Morgan