const prisma = require('../utils/prisma');

// 取得會員列表（含分頁）
const getMembers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [members, total] = await Promise.all([
      prisma.member.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.member.count()
    ]);

    res.json({
      members,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get members error:', error);
    res.status(500).json({ error: 'Failed to fetch members' });
  }
};

// 搜尋會員
const searchMembers = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const members = await prisma.member.findMany({
      where: {
        OR: [
          { name: { contains: q } },
          { email: { contains: q } },
          { phone: { contains: q } },
          { notes: { contains: q } }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ members });
  } catch (error) {
    console.error('Search members error:', error);
    res.status(500).json({ error: 'Failed to search members' });
  }
};

// 取得單一會員
const getMember = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await prisma.member.findUnique({
      where: { id: parseInt(id) }
    });

    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }

    res.json({ member });
  } catch (error) {
    console.error('Get member error:', error);
    res.status(500).json({ error: 'Failed to fetch member' });
  }
};

// 新增會員
const createMember = async (req, res) => {
  try {
    const { phone, name, birthday, notes, email } = req.body;

    if (!phone || !name || !email) {
      return res.status(400).json({ error: 'Phone, name, and email are required' });
    }

    const member = await prisma.member.create({
      data: {
        phone,
        name,
        birthday: birthday ? new Date(birthday) : null,
        notes,
        email
      }
    });

    res.status(201).json({ message: 'Member created successfully', member });
  } catch (error) {
    console.error('Create member error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to create member' });
  }
};

// 更新會員
const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const { phone, name, birthday, notes, email } = req.body;

    const member = await prisma.member.update({
      where: { id: parseInt(id) },
      data: {
        phone,
        name,
        birthday: birthday ? new Date(birthday) : null,
        notes,
        email
      }
    });

    res.json({ message: 'Member updated successfully', member });
  } catch (error) {
    console.error('Update member error:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Member not found' });
    }
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Failed to update member' });
  }
};

// 刪除會員
const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.member.delete({
      where: { id: parseInt(id) }
    });

    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Delete member error:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.status(500).json({ error: 'Failed to delete member' });
  }
};

module.exports = {
  getMembers,
  searchMembers,
  getMember,
  createMember,
  updateMember,
  deleteMember
};
