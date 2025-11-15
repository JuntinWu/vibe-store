const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  getMembers,
  searchMembers,
  getMember,
  createMember,
  updateMember,
  deleteMember
} = require('../controllers/memberController');

// 所有會員路由都需要認證
router.use(authMiddleware);

router.get('/', getMembers);
router.get('/search', searchMembers);
router.get('/:id', getMember);
router.post('/', createMember);
router.put('/:id', updateMember);
router.delete('/:id', deleteMember);

module.exports = router;
