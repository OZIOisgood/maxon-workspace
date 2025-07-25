export const jwtConstants = {
  secret: process.env["ZAP_API_AUTH_JWT_SECRET"] || '',
  expiresIn: '7d',
};
