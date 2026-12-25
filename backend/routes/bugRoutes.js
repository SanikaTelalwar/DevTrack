const express = require('express');
const router = express.Router();

const {
  createBug,
  getBugs,
  getBugById,
  updateBug,
  deleteBug,
} = require('../controllers/bugController');

router.route('/').post(createBug).get(getBugs);
router.route('/:id').get(getBugById).put(updateBug).delete(deleteBug);

module.exports = router;
