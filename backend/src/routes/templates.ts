import { Router } from 'express';
import { storage } from '../data/mock.js';

const router = Router();

// GET /api/templates
router.get('/', (req, res) => {
  try {
    const templates = storage.getAllTemplates();
    res.json({
      success: true,
      data: templates,
      count: templates.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch templates',
    });
  }
});

// GET /api/templates/:id
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const template = storage.getTemplateById(id);

    if (!template) {
      res.status(404).json({
        success: false,
        error: 'Template not found',
      });
      return;
    }

    res.json({
      success: true,
      data: template,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch template',
    });
  }
});

export default router;
