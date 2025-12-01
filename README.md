# Book Management API

Quick notes for register/login usage.

Base URL: `http://localhost:3000`

Register (create an author)
- Endpoint: `POST /auth/register`
- Headers: `Content-Type: application/json`
- Body example:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```
- Success response:
```json
{
  "message": "Author registered successfully",
  "userId": "<mongo-id>"
}
```

Login
- Endpoint: `POST /auth/login`
- Body example:
```json
{
  "email": "jane@example.com",
  "password": "secret123"
}
```
- Success response:
```json
{
  "access_token": "<jwt>",
  "author": { "id": "<id>", "name": "Jane Doe", "email": "jane@example.com" }
}
```

Health check
- Endpoint: `GET /` returns `{ "status": "ok", "message": "API is running" }`

Troubleshooting
- 400: Validation errors — check the response body for which field failed (name, email, password length).
- 404: Make sure the server is running and the route is correct.
- 409: Email already in use.
- Ensure MongoDB is running at `mongodb://localhost:27017/booksdb` or set `MONGO_URI`.

Start server (development):
```powershell
npm run start:dev
```
