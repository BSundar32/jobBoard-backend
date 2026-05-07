const express = require('express');
const router = express.Router();
const { applyToJob, getMyApplications, getJobApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.use(protect);

router.post('/job/:jobId', upload.single('resume'), applyToJob);
router.get('/my', getMyApplications);
router.get('/job/:jobId', getJobApplications);
router.put('/:id/status', updateApplicationStatus);

module.exports = router;
