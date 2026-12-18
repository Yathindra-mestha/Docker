# Registration Form with Node.js and MongoDB

A small registration form demo. The HTML page sends name, email, and interest to an Express server, which saves the entry in MongoDB.

## Run locally

1. Install Node.js and MongoDB.
2. In this folder, install the server packages:

```bash
npm init -y
npm install express mongodb
```

3. Set a MongoDB connection string in your terminal. Use your own database login:

```powershell
$env:MONGODB_URI="mongodb://<user>:<password>@localhost:27017/?authSource=admin"
node server.js
```

4. Open [http://localhost:3000](http://localhost:3000).

The server reads the database URL from `MONGODB_URI`; do not put passwords in source files.

## Files

- `Index.html`: registration form
- `server.js`: Express routes and MongoDB connection

## Note

This is a learning demo. It does not include user login, input validation, or deployment setup.
