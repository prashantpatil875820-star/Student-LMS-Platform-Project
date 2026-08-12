const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Cleaning DB and setting up complete PAD LE BETAA study material catalog...');

  // 1. Reset Settings
  await prisma.settings.upsert({
    where: { id: 'default' },
    update: {
      websiteName: 'PAD LE BETAA',
      tagline: '“Padh Le Betaa! GTU & University Exam Success Portal.”',
      youtubeUrl: 'https://youtube.com/@padlebetaa',
      telegramUrl: 'https://t.me/padlebetaagtu',
      instagramUrl: 'https://instagram.com/padlebetaa',
      contactInfo: 'Email: support@padlebetaa.com | Telegram: @padlebetaagtu',
      upiId: 'padlebetaa@upi',
      paymentQrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=padlebetaa@upi&pn=Pad%20Le%20Betaa%20GTU&cu=INR',
      logoUrl: '/logo.png'
    },
    create: {
      id: 'default',
      websiteName: 'PAD LE BETAA',
      tagline: '“Padh Le Betaa! GTU & University Exam Success Portal.”',
      youtubeUrl: 'https://youtube.com/@padlebetaa',
      telegramUrl: 'https://t.me/padlebetaagtu',
      instagramUrl: 'https://instagram.com/padlebetaa',
      contactInfo: 'Email: support@padlebetaa.com | Telegram: @padlebetaagtu',
      upiId: 'padlebetaa@upi',
      paymentQrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=padlebetaa@upi&pn=Pad%20Le%20Betaa%20GTU&cu=INR',
      logoUrl: '/logo.png'
    }
  });

  // 2. Admin User
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.admin.upsert({
    where: { email: 'admin@padlebetaa.com' },
    update: { passwordHash: adminPasswordHash },
    create: {
      email: 'admin@padlebetaa.com',
      passwordHash: adminPasswordHash
    }
  });

  // 3. Clear existing collections
  await prisma.visitorLog.deleteMany({});
  await prisma.paymentRequest.deleteMany({});
  await prisma.studentUser.deleteMany({});
  await prisma.material.deleteMany({});
  await prisma.news.deleteMany({});
  await prisma.advertisement.deleteMany({});

  // 4. Populate Full Catalog of Handwritten Notes & IMP Question Banks
  await prisma.material.createMany({
    data: [
      {
        title: 'Database Management Systems (DBMS) - Handwritten Notes (Unit 1-5)',
        semester: 4,
        subject: 'DBMS (3140709)',
        unit: 'All Units',
        description: 'Complete GTU syllabus handwritten notes covering ER Diagrams, Relational Algebra, SQL Queries, 3NF Normalization and B+ Trees.',
        type: 'FREE',
        price: 0,
        materialUrl: 'https://drive.google.com/file/d/1demoDBMSNotesGTUFree/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'Computer Networks (CN) - OSI & TCP/IP Short Notes',
        semester: 5,
        subject: 'Computer Networks (3150710)',
        unit: 'Unit 1 & 2',
        description: 'Easy to understand short notes covering OSI 7 layers, TCP/IP vs UDP, Routing algorithms, and Subnetting solved examples.',
        type: 'FREE',
        price: 0,
        materialUrl: 'https://drive.google.com/file/d/1demoCNNotesGTUFree/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'Data Structures & Algorithms (DS) - Complete Code & Diagram Notes',
        semester: 3,
        subject: 'Data Structures (3130702)',
        unit: 'All Units',
        description: 'Detailed handwritten diagrams and C/C++ code implementations for Stack, Queue, Linked List, Trees, and Graph Traversal (DFS/BFS).',
        type: 'FREE',
        price: 0,
        materialUrl: 'https://drive.google.com/file/d/1demoDSNotesFree/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1516116211223-48a122637329?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'Python Programming - Full Practical Lab Manual with Outputs',
        semester: 4,
        subject: 'Python (3140705)',
        unit: 'Practicals 1 to 15',
        description: '100% verified Python lab manual containing programs for Data Types, File Handling, OOPs, Exception Handling, and Pandas.',
        type: 'FREE',
        price: 0,
        materialUrl: 'https://drive.google.com/file/d/1demoPythonManualFree/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'GTU Top 20 MIMP Questions & Solved Answers (DBMS)',
        semester: 4,
        subject: 'DBMS (3140709)',
        unit: 'GTU IMP Question Bank',
        description: 'Curated list of 20 highest weightage GTU exam questions with step-by-step solutions, diagrams, and examiner marking tips.',
        type: 'PAID',
        price: 49,
        materialUrl: 'https://drive.google.com/file/d/1secretPaidGTUIMPDBMS2026/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'Operating Systems (OS) - Master Exam Package & 5 Year Solved PYQ',
        semester: 4,
        subject: 'Operating System (3140702)',
        unit: 'All Units + PYQ',
        description: 'Comprehensive GTU OS notes including Process Synchronization, Banker algorithm, CPU Scheduling numericals, and 5-Year PYQs.',
        type: 'PAID',
        price: 99,
        materialUrl: 'https://drive.google.com/file/d/1secretPaidOSNotesMasterGTU/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      },
      {
        title: 'Web Technology (WT) - Fullstack React & Node.js Exam Guide',
        semester: 6,
        subject: 'Web Technology (3160713)',
        unit: 'Full Course',
        description: 'HTML5, CSS3, JavaScript ES6, Node.js, Express, and MongoDB backend integration code samples and viva questions.',
        type: 'PAID',
        price: 79,
        materialUrl: 'https://drive.google.com/file/d/1secretPaidWTNotesMasterGTU/view?usp=sharing',
        thumbnail: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&auto=format&fit=crop&q=80',
        status: 'ACTIVE'
      }
    ]
  });

  // 5. Create GTU News Announcements
  await prisma.news.createMany({
    data: [
      {
        title: 'GTU Mid-Sem & End-Sem Exam Schedule Announced',
        description: 'Gujarat Technological University (GTU) has published the official exam timetables for B.E. Sem 1 to 8.',
        status: 'PUBLISHED',
        date: new Date()
      },
      {
        title: 'GTU Remedial & Re-checking Online Portal Open',
        description: 'Students who applied for re-checking or remedial exams can check their status on the student portal.',
        status: 'PUBLISHED',
        date: new Date()
      }
    ]
  });

  // 6. Create Banner Ads
  await prisma.advertisement.createMany({
    data: [
      {
        title: 'Join PAD LE BETAA Official Telegram Study Channel',
        imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80',
        redirectUrl: 'https://t.me/padlebetaagtu',
        status: 'ACTIVE'
      },
      {
        title: 'Get 8+ SPI GTU Exam Preparation Masterclass',
        imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
        redirectUrl: 'https://youtube.com/@padlebetaa',
        status: 'ACTIVE'
      }
    ]
  });

  console.log('✅ PAD LE BETAA database successfully seeded with full study material catalog!');
  console.log('🔑 Admin login: admin@padlebetaa.com | Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Error resetting database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
