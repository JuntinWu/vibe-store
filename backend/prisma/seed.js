const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('開始建立初始資料...');

  // 建立管理員帳號
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword
    }
  });

  console.log('✓ 管理員帳號已建立');
  console.log('  帳號: admin');
  console.log('  密碼: admin123');

  // 建立測試會員資料
  const members = [
    {
      name: '王小明',
      phone: '0912345678',
      email: 'wang@example.com',
      birthday: new Date('1990-05-15'),
      notes: '測試會員1'
    },
    {
      name: '李小華',
      phone: '0923456789',
      email: 'lee@example.com',
      birthday: new Date('1985-08-20'),
      notes: '測試會員2'
    },
    {
      name: '陳大文',
      phone: '0934567890',
      email: 'chen@example.com',
      birthday: new Date('1992-03-10'),
      notes: '測試會員3'
    },
    {
      name: '林小美',
      phone: '0945678901',
      email: 'lin@example.com',
      birthday: new Date('1988-11-25'),
      notes: '測試會員4'
    },
    {
      name: '張志強',
      phone: '0956789012',
      email: 'chang@example.com',
      birthday: new Date('1995-07-08'),
      notes: '測試會員5'
    }
  ];

  for (const memberData of members) {
    await prisma.member.upsert({
      where: { email: memberData.email },
      update: {},
      create: memberData
    });
  }

  console.log(`✓ 已建立 ${members.length} 筆測試會員資料`);
}

main()
  .catch((e) => {
    console.error('建立初始資料時發生錯誤:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
