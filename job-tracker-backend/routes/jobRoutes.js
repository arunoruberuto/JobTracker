const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

router.post('/add', jobController.addJob);
router.get('/all', jobController.getMyJobs);

router.put('/:id', jobController.updateJob);    
router.delete('/:id', jobController.deleteJob);

module.exports = router;