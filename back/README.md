# Fantasy Soccer Backend

GraphQL API for a fantasy soccer app. Supports user auth, team management, and a player transfer market.

## Tech Stack
- Node.js + TypeScript
- Express + Apollo Server (GraphQL)
- PostgreSQL + Prisma ORM

## Requirements
- Node.js 18+ (or 20+ recommended)
- PostgreSQL database

## Setup
1) Install dependencies

```
npm install
```

2) Create `.env` from `.env.example`

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB_NAME
JWT_SECRET=your_secret
PORT=4000
```

3) Generate Prisma client and apply migrations

```
npx prisma generate
npx prisma migrate dev
npx prisma studio(Virtual DB on http://localhost:5555)
```

## Run
- Development

```
npm run dev
```

- Build

```
npm run build
```

- Start production build

```
npm run start
```

## GraphQL Endpoint
- URL: `http://localhost:4000/fantasy`
- Auth header for protected operations:

```
Authorization: Bearer <token>
```

## Example Operations
### Register

```graphql
mutation Register($email: String!, $password: String!) {
  register(email: $email, password: $password) {
    ok
    token
    userId
    message
  }
}
```

```json
{ "email": "demo@site.com", "password": "pass1234" }
```

### Login

```graphql
mutation Login($email: String!, $password: String!) {
  login(email: $email, password: $password) {
    ok
    token
    userId
    message
  }
}
```

```json
{ "email": "demo@site.com", "password": "pass1234" }
```

###  Team

```graphql
query getTeam {
  getTeam {
    id
    name
    country
    budget
    value
    players {
      id
      firstName
      lastName
      position
      marketValue
    }
  }
}
```

### Transfer Market

```graphql
query TransferMarket($filter: MarketFilterInput) {
  transferMarket(filter: $filter) {
    id
    askingPrice
    priceWithFee
    player {
      id
      firstName
      lastName
      country
      position
      marketValue
    }
    sellerTeam {
      id
      name
      country
    }
  }
}
```

```json
{
  "filter": {
    "country": "Spain",
    "teamName": "Real",
    "playerName": "Alex",
    "minValueWithFee": 100000,
    "maxValueWithFee": 500000
  }
}
```

### Update Player

```graphql
mutation UpdatePlayer($id: ID!, $firstName: String, $lastName: String, $country: String) {
  updatePlayer(id: $id, firstName: $firstName, lastName: $lastName, country: $country) {
    ok
    message
  }
}
```

```json
{ "id": "PLAYER_ID_HERE", "firstName": "Leo", "lastName": "Martinez" }
```

### List Player for Transfer

```graphql
mutation ListPlayerForTransfer($playerId: ID!, $askingPrice: Int!) {
  listPlayerForTransfer(playerId: $playerId, askingPrice: $askingPrice) {
    ok
    message
  }
}
```

```json
{ "playerId": "PLAYER_ID_HERE", "askingPrice": 250000 }
```

### Buy Player

```graphql
mutation BuyPlayer($transferId: ID!) {
  buyPlayer(transferId: $transferId) {
    ok
    message
  }
}
```

```json
{ "transferId": "TRANSFER_ID_HERE" }
```
