import { Router } from 'express';
import { storage } from '../data/mock.js';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/user/saved
router.get('/saved', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
      return;
    }

    const savedTemplates = storage.getSavedTemplates(userId);

    res.json({
      success: true,
      data: savedTemplates,
      count: savedTemplates.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch saved templates',
    });
  }
});

// POST /api/user/save
router.post('/save', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId;
    const { templateId } = req.body;

    if (!userId) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
      return;
    }

    if (!templateId) {
      res.status(400).json({
        success: false,
        error: 'Template ID is required',
      });
      return;
    }

    const success = storage.saveTemplate(userId, templateId);

    if (!success) {
      res.status(400).json({
        success: false,
        error: 'Failed to save template',
      });
      return;
    }

    res.json({
      success: true,
      message: 'Template saved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to save template',
    });
  }
});

// POST /api/user/unsave
router.post('/unsave', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.userId;
    const { templateId } = req.body;

    if (!userId) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
      });
      return;
    }

    if (!templateId) {
      res.status(400).json({
        success: false,
        error: 'Template ID is required',
      });
      return;
    }

    const success = storage.unsaveTemplate(userId, templateId);

    if (!success) {
      res.status(400).json({
        success: false,
        error: 'Failed to unsave template',
      });
      return;
    }

    res.json({
      success: true,
      message: 'Template removed from saved',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to unsave template',
    });
  }
});

export default router;
