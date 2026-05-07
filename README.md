# farmStand

A full-stack CRUD application for managing farm produce inventory built with Express.js and MongoDB.

## Features

- Create, Read, Update, and Delete (CRUD) operations
- MongoDB integration with Mongoose ODM
- EJS template engine for dynamic views
- Method-override for HTTP verb tunneling (PUT/DELETE)
- Seed data for testing

## Installation

```bash
npm install
```

## Setup

1. Ensure MongoDB is running locally
2. Seed the database:
   ```bash
   node seeds.js
   ```

## Usage

```bash
node index.js
```

The server will run on the configured port.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS templating

## License

ISC
