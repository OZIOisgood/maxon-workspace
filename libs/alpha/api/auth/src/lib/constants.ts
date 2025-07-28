export const jwtConstants = {
  secret: process.env["ALPHA_API_AUTH_JWT_SECRET"] || '',
  expiresIn: '7d',
};
