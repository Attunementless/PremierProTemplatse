import { Response, NextFunction, Request } from 'express';

export interface AuthenticatedRequest extends Request {
  userId?: string;
  email?: string;
}

export const authMiddleware = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  const token = authHeader.slice(7);

  // For demo: simple token validation
  // In production: verify JWT
  if (!token || token.length < 10) {
    res.status(401).json({ error: 'Invalid token' });
    return;
  }

  // Demo: Extract userId from token (in production, decode JWT)
  req.userId = 'demo-user-' + token.slice(0, 6);
  req.email = 'user@example.com';

  next();
};

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
};
