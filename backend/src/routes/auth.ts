import { Router } from 'express';
import { storage } from '../data/mock.js';

const router = Router();

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// POST /api/auth/login
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body as LoginRequest;

    if (!email || !password) {
      res.status(400).json({
        success: false,
        error: 'Email and password are required',
      });
      return;
    }

    // Demo: simple validation
    const user = storage.getUserByEmail(email);

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
      });
      return;
    }

    // Generate session/token
    const session = storage.createSession(user.id);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        token: session.token,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Login failed',
    });
  }
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  try {
    const { email, password, name } = req.body as RegisterRequest;

    if (!email || !password || !name) {
      res.status(400).json({
        success: false,
        error: 'Email, password, and name are required',
      });
      return;
    }

    // Check if user exists
    if (storage.getUserByEmail(email)) {
      res.status(409).json({
        success: false,
        error: 'User already exists',
      });
      return;
    }

    // Create user
    const user = storage.createUser(email, name, password);
    const session = storage.createSession(user.id);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        token: session.token,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Registration failed',
    });
  }
});

export default router;
