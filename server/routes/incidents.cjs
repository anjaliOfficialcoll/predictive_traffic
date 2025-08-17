const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticateToken, requireUser, handleValidationErrors } = require('../middleware/auth.cjs');
const { body } = require('express-validator');

const router = express.Router();

// Apply authentication to all incident routes
router.use(authenticateToken);
router.use(requireUser);

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads/incidents');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for photo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'incident-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Mock database for incident reports (replace with real database in production)
let incidentReports = [
  {
    id: 'report-001',
    userId: 'user-1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    type: 'traffic_jam',
    description: 'Heavy traffic jam due to broken down vehicle in the middle lane. Traffic is moving very slowly.',
    photo: '/uploads/incidents/sample-traffic-jam.jpg',
    location: 'Anna Salai near Landmark Mall',
    coordinates: [13.0827, 80.2707],
    hashtags: ['#AnnaSalai', '#Chennai', '#TrafficJam'],
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    verified: true,
    upvotes: 12,
    downvotes: 1,
    status: 'active'
  },
  {
    id: 'report-002',
    userId: 'user-2',
    userName: 'Mike Chen',
    userAvatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    type: 'accident',
    description: 'Minor fender bender at the intersection. Police are on scene, expect delays.',
    photo: '/uploads/incidents/sample-accident.jpg',
    location: 'Mount Road & Cathedral Road Junction',
    coordinates: [13.0569, 80.2497],
    hashtags: ['#MountRoad', '#CathedralRoad', '#Accident'],
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    verified: false,
    upvotes: 8,
    downvotes: 0,
    status: 'investigating'
  }
];

// POST /report - Upload incident report with photo
router.post('/report', upload.single('photo'), [
  body('type')
    .isIn(['traffic_jam', 'accident', 'roadblock', 'hazard', 'construction'])
    .withMessage('Invalid incident type'),
  body('description')
    .isLength({ min: 10, max: 500 })
    .withMessage('Description must be between 10 and 500 characters'),
  body('location')
    .isLength({ min: 5, max: 200 })
    .withMessage('Location must be between 5 and 200 characters'),
  body('hashtags')
    .optional()
    .isString()
    .withMessage('Hashtags must be a string'),
  body('coordinates')
    .optional()
    .isArray({ min: 2, max: 2 })
    .withMessage('Coordinates must be an array of [latitude, longitude]')
], handleValidationErrors, (req, res) => {
  try {
    const { type, description, location, hashtags, coordinates } = req.body;
    
    // Process hashtags
    const processedHashtags = hashtags 
      ? hashtags.split(' ')
          .filter(tag => tag.startsWith('#'))
          .map(tag => tag.toLowerCase())
      : [];

    // Parse coordinates if provided as string
    let parsedCoordinates = coordinates;
    if (typeof coordinates === 'string') {
      try {
        parsedCoordinates = JSON.parse(coordinates);
      } catch (e) {
        parsedCoordinates = [13.0827, 80.2707]; // Default Chennai coordinates
      }
    }

    // Create new incident report
    const newReport = {
      id: `report-${Date.now()}`,
      userId: req.user.id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      type,
      description,
      photo: req.file ? `/uploads/incidents/${req.file.filename}` : null,
      location,
      coordinates: parsedCoordinates || [13.0827, 80.2707],
      hashtags: processedHashtags,
      timestamp: new Date(),
      verified: false,
      upvotes: 0,
      downvotes: 0,
      status: 'active'
    };

    // Add to mock database
    incidentReports.unshift(newReport);

    res.status(201).json({
      message: 'Incident report submitted successfully',
      data: newReport
    });

  } catch (error) {
    console.error('Error creating incident report:', error);
    res.status(500).json({
      error: 'Failed to create incident report',
      details: error.message
    });
  }
});

// GET /reports - Fetch all incident reports with filtering
router.get('/reports', (req, res) => {
  try {
    const { 
      location, 
      hashtag, 
      type, 
      status = 'active',
      limit = 50,
      offset = 0,
      timeframe = '24h'
    } = req.query;

    let filteredReports = [...incidentReports];

    // Filter by status
    if (status && status !== 'all') {
      filteredReports = filteredReports.filter(report => report.status === status);
    }

    // Filter by incident type
    if (type) {
      filteredReports = filteredReports.filter(report => report.type === type);
    }

    // Filter by location (case-insensitive partial match)
    if (location) {
      filteredReports = filteredReports.filter(report => 
        report.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filter by hashtag
    if (hashtag) {
      const searchHashtag = hashtag.startsWith('#') ? hashtag.toLowerCase() : `#${hashtag.toLowerCase()}`;
      filteredReports = filteredReports.filter(report => 
        report.hashtags.includes(searchHashtag)
      );
    }

    // Filter by timeframe
    if (timeframe !== 'all') {
      const now = new Date();
      let timeLimit;
      
      switch (timeframe) {
        case '1h':
          timeLimit = new Date(now.getTime() - 60 * 60 * 1000);
          break;
        case '6h':
          timeLimit = new Date(now.getTime() - 6 * 60 * 60 * 1000);
          break;
        case '24h':
          timeLimit = new Date(now.getTime() - 24 * 60 * 60 * 1000);
          break;
        case '7d':
          timeLimit = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        default:
          timeLimit = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      }
      
      filteredReports = filteredReports.filter(report => 
        new Date(report.timestamp) >= timeLimit
      );
    }

    // Sort by timestamp (newest first)
    filteredReports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Apply pagination
    const startIndex = parseInt(offset);
    const endIndex = startIndex + parseInt(limit);
    const paginatedReports = filteredReports.slice(startIndex, endIndex);

    res.json({
      message: 'Incident reports retrieved successfully',
      data: paginatedReports,
      pagination: {
        total: filteredReports.length,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: endIndex < filteredReports.length
      },
      filters: {
        location,
        hashtag,
        type,
        status,
        timeframe
      }
    });

  } catch (error) {
    console.error('Error fetching incident reports:', error);
    res.status(500).json({
      error: 'Failed to fetch incident reports',
      details: error.message
    });
  }
});

// GET /reports/:id - Get specific incident report
router.get('/reports/:id', (req, res) => {
  try {
    const { id } = req.params;
    const report = incidentReports.find(r => r.id === id);

    if (!report) {
      return res.status(404).json({
        error: 'Incident report not found'
      });
    }

    res.json({
      message: 'Incident report retrieved successfully',
      data: report
    });

  } catch (error) {
    console.error('Error fetching incident report:', error);
    res.status(500).json({
      error: 'Failed to fetch incident report',
      details: error.message
    });
  }
});

// PUT /reports/:id/vote - Vote on incident report
router.put('/reports/:id/vote', [
  body('vote')
    .isIn(['up', 'down'])
    .withMessage('Vote must be either "up" or "down"')
], handleValidationErrors, (req, res) => {
  try {
    const { id } = req.params;
    const { vote } = req.body;

    const reportIndex = incidentReports.findIndex(r => r.id === id);
    if (reportIndex === -1) {
      return res.status(404).json({
        error: 'Incident report not found'
      });
    }

    // Update vote count
    if (vote === 'up') {
      incidentReports[reportIndex].upvotes += 1;
    } else {
      incidentReports[reportIndex].downvotes += 1;
    }

    res.json({
      message: 'Vote recorded successfully',
      data: {
        id,
        upvotes: incidentReports[reportIndex].upvotes,
        downvotes: incidentReports[reportIndex].downvotes
      }
    });

  } catch (error) {
    console.error('Error recording vote:', error);
    res.status(500).json({
      error: 'Failed to record vote',
      details: error.message
    });
  }
});

// DELETE /reports/:id - Delete incident report (only by report owner or admin)
router.delete('/reports/:id', (req, res) => {
  try {
    const { id } = req.params;
    const reportIndex = incidentReports.findIndex(r => r.id === id);

    if (reportIndex === -1) {
      return res.status(404).json({
        error: 'Incident report not found'
      });
    }

    const report = incidentReports[reportIndex];

    // Check if user owns the report or is admin
    if (report.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'You can only delete your own reports'
      });
    }

    // Delete photo file if exists
    if (report.photo && !report.photo.startsWith('http')) {
      const photoPath = path.join(__dirname, '..', report.photo);
      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    // Remove from database
    incidentReports.splice(reportIndex, 1);

    res.json({
      message: 'Incident report deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting incident report:', error);
    res.status(500).json({
      error: 'Failed to delete incident report',
      details: error.message
    });
  }
});

// GET /hashtags - Get popular hashtags
router.get('/hashtags', (req, res) => {
  try {
    const { limit = 20 } = req.query;

    // Count hashtag frequency
    const hashtagCount = {};
    incidentReports.forEach(report => {
      report.hashtags.forEach(hashtag => {
        hashtagCount[hashtag] = (hashtagCount[hashtag] || 0) + 1;
      });
    });

    // Sort by frequency and limit results
    const popularHashtags = Object.entries(hashtagCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, parseInt(limit))
      .map(([hashtag, count]) => ({ hashtag, count }));

    res.json({
      message: 'Popular hashtags retrieved successfully',
      data: popularHashtags
    });

  } catch (error) {
    console.error('Error fetching hashtags:', error);
    res.status(500).json({
      error: 'Failed to fetch hashtags',
      details: error.message
    });
  }
});

module.exports = router;