# alpha-api-auth

This library contains the authentication module for the Alpha API.

## Features

- JWT-based authentication
- User registration and login
- Password hashing with bcrypt
- Global authentication guard
- Public route decorator for unprotected endpoints

## Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `GET /api/auth/profile` - Get current user profile (protected)

## Usage

The authentication module is automatically loaded and configured with a global auth guard. All routes are protected by default unless marked with the `@Public()` decorator.

To access the current user in a protected route:

```typescript
@Get('some-protected-route')
async someRoute(@Request() req) {
  const userId = req.user.sub;
  // Use userId here
}
```
