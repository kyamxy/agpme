import { PrismaClient, Role, TaskStatus, TaskPriority } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Supprimer les données existantes (dans l'ordre des dépendances)
  await prisma.notification.deleteMany({});
  await prisma.comment.deleteMany({});
  await prisma.taskAssignee.deleteMany({});
  await prisma.task.deleteMany({});
  await prisma.projectMember.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.companyUser.deleteMany({});
  await prisma.company.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('🗑️  Données existantes supprimées');

  // Hash password
  const hashedPassword = await bcrypt.hash('password123', 10);

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES UTILISATEURS
  // ═══════════════════════════════════════════════════════════════
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
    },
  });

  const manager = await prisma.user.create({
    data: {
      email: 'manager@example.com',
      password: hashedPassword,
      firstName: 'Manager',
      lastName: 'Smith',
      isActive: true,
    },
  });

  const developer1 = await prisma.user.create({
    data: {
      email: 'dev1@example.com',
      password: hashedPassword,
      firstName: 'Alice',
      lastName: 'Johnson',
      isActive: true,
    },
  });

  const developer2 = await prisma.user.create({
    data: {
      email: 'dev2@example.com',
      password: hashedPassword,
      firstName: 'Bob',
      lastName: 'Williams',
      isActive: true,
    },
  });

  const designer = await prisma.user.create({
    data: {
      email: 'designer@example.com',
      password: hashedPassword,
      firstName: 'Claire',
      lastName: 'Brown',
      isActive: true,
    },
  });

  console.log('✅ Utilisateurs créés');

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES ENTREPRISES
  // ═══════════════════════════════════════════════════════════════

  const company1 = await prisma.company.create({
    data: {
      name: 'Acme Corporation',
      description: 'Leading technology solutions provider',
      isActive: true,
    },
  });

  const company2 = await prisma.company.create({
    data: {
      name: 'TechStart Inc.',
      description: 'Innovative startup building the future',
      isActive: true,
    },
  });

  console.log('✅ Entreprises créées');

  // ═══════════════════════════════════════════════════════════════
  // ASSOCIATION USERS ↔ COMPANIES
  // ═══════════════════════════════════════════════════════════════

  // Company 1 (Acme Corp)
  await prisma.companyUser.createMany({
    data: [
      { userId: admin.id, companyId: company1.id, role: Role.COMPANY_ADMIN },
      { userId: manager.id, companyId: company1.id, role: Role.MANAGER },
      { userId: developer1.id, companyId: company1.id, role: Role.MEMBER },
      { userId: developer2.id, companyId: company1.id, role: Role.MEMBER },
      { userId: designer.id, companyId: company1.id, role: Role.MEMBER },
    ],
  });

  // Company 2 (TechStart)
  await prisma.companyUser.createMany({
    data: [
      { userId: admin.id, companyId: company2.id, role: Role.COMPANY_ADMIN },
      { userId: developer1.id, companyId: company2.id, role: Role.MEMBER },
    ],
  });

  console.log('✅ Utilisateurs assignés aux entreprises');

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES PROJETS
  // ═══════════════════════════════════════════════════════════════

  const project1 = await prisma.project.create({
    data: {
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX',
      companyId: company1.id,
      createdBy: admin.id,
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
      status: 'active',
      color: '#3B82F6',
    },
  });

  const project2 = await prisma.project.create({
    data: {
      name: 'Mobile App Development',
      description: 'Native mobile app for iOS and Android',
      companyId: company1.id,
      createdBy: manager.id,
      startDate: new Date(),
      endDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000), // 120 days
      status: 'active',
      color: '#10B981',
    },
  });

  const project3 = await prisma.project.create({
    data: {
      name: 'API Integration',
      description: 'Integrate third-party APIs for payments and analytics',
      companyId: company1.id,
      createdBy: manager.id,
      startDate: new Date(),
      endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
      status: 'active',
      color: '#F59E0B',
    },
  });

  console.log('✅ Projets créés');

  // ═══════════════════════════════════════════════════════════════
  // ASSIGNATION DES MEMBRES AUX PROJETS
  // ═══════════════════════════════════════════════════════════════

  // Project 1
  await prisma.projectMember.createMany({
    data: [
      { projectId: project1.id, userId: manager.id, role: 'manager' },
      { projectId: project1.id, userId: designer.id, role: 'member' },
      { projectId: project1.id, userId: developer1.id, role: 'member' },
    ],
  });

  // Project 2
  await prisma.projectMember.createMany({
    data: [
      { projectId: project2.id, userId: manager.id, role: 'manager' },
      { projectId: project2.id, userId: developer1.id, role: 'member' },
      { projectId: project2.id, userId: developer2.id, role: 'member' },
    ],
  });

  // Project 3
  await prisma.projectMember.createMany({
    data: [
      { projectId: project3.id, userId: manager.id, role: 'manager' },
      { projectId: project3.id, userId: developer2.id, role: 'member' },
    ],
  });

  console.log('✅ Membres assignés aux projets');

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES TÂCHES
  // ═══════════════════════════════════════════════════════════════

  // Tasks for Project 1 (Website Redesign)
  const task1 = await prisma.task.create({
    data: {
      title: 'Design homepage mockup',
      description: 'Create modern homepage design in Figma with responsive layouts',
      projectId: project1.id,
      createdBy: manager.id,
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const task2 = await prisma.task.create({
    data: {
      title: 'Implement navigation component',
      description: 'Build reusable navigation component with React',
      projectId: project1.id,
      createdBy: manager.id,
      status: TaskStatus.TODO,
      priority: TaskPriority.MEDIUM,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
  });

  const task3 = await prisma.task.create({
    data: {
      title: 'Setup CI/CD pipeline',
      description: 'Configure GitHub Actions for automated testing and deployment',
      projectId: project1.id,
      createdBy: manager.id,
      status: TaskStatus.DONE,
      priority: TaskPriority.HIGH,
      dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
  });

  // Tasks for Project 2 (Mobile App)
  const task4 = await prisma.task.create({
    data: {
      title: 'Setup React Native project',
      description: 'Initialize React Native project with TypeScript',
      projectId: project2.id,
      createdBy: manager.id,
      status: TaskStatus.DONE,
      priority: TaskPriority.HIGH,
      dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    },
  });

  const task5 = await prisma.task.create({
    data: {
      title: 'Implement authentication flow',
      description: 'Build login, register, and password reset screens',
      projectId: project2.id,
      createdBy: manager.id,
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    },
  });

  const task6 = await prisma.task.create({
    data: {
      title: 'Design app icons and splash screen',
      description: 'Create app icons for iOS and Android, design splash screen',
      projectId: project2.id,
      createdBy: manager.id,
      status: TaskStatus.IN_REVIEW,
      priority: TaskPriority.MEDIUM,
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    },
  });

  // Tasks for Project 3 (API Integration)
  const task7 = await prisma.task.create({
    data: {
      title: 'Integrate Stripe payment API',
      description: 'Setup Stripe SDK and implement payment processing',
      projectId: project3.id,
      createdBy: manager.id,
      status: TaskStatus.TODO,
      priority: TaskPriority.URGENT,
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    },
  });

  const task8 = await prisma.task.create({
    data: {
      title: 'Setup Google Analytics',
      description: 'Configure GA4 tracking for user events',
      projectId: project3.id,
      createdBy: manager.id,
      status: TaskStatus.TODO,
      priority: TaskPriority.LOW,
      dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    },
  });

  console.log('✅ Tâches créées');

  // ═══════════════════════════════════════════════════════════════
  // ASSIGNATION DES TÂCHES AUX UTILISATEURS
  // ═══════════════════════════════════════════════════════════════

  await prisma.taskAssignee.createMany({
    data: [
      { taskId: task1.id, userId: designer.id },
      { taskId: task2.id, userId: developer1.id },
      { taskId: task3.id, userId: developer1.id },
      { taskId: task4.id, userId: developer1.id },
      { taskId: task5.id, userId: developer1.id },
      { taskId: task5.id, userId: developer2.id }, // Task avec 2 assignés
      { taskId: task6.id, userId: designer.id },
      { taskId: task7.id, userId: developer2.id },
      { taskId: task8.id, userId: developer2.id },
    ],
  });

  console.log('✅ Tâches assignées aux utilisateurs');

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES COMMENTAIRES
  // ═══════════════════════════════════════════════════════════════

  await prisma.comment.createMany({
    data: [
      {
        content: 'Great work on the mockup! Looks very modern.',
        taskId: task1.id,
        userId: manager.id,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        content: 'Thanks! Should I also create mobile versions?',
        taskId: task1.id,
        userId: designer.id,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        content: 'Need help with the navigation component?',
        taskId: task2.id,
        userId: developer2.id,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        content: 'Pipeline is working perfectly!',
        taskId: task3.id,
        userId: developer1.id,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
  });

  console.log('✅ Commentaires créés');

  // ═══════════════════════════════════════════════════════════════
  // CRÉATION DES NOTIFICATIONS
  // ═══════════════════════════════════════════════════════════════

  await prisma.notification.createMany({
    data: [
      {
        type: 'TASK_ASSIGNED',
        title: 'New task assigned',
        message: 'You have been assigned to "Design homepage mockup"',
        userId: designer.id,
        isRead: false,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'TASK_ASSIGNED',
        title: 'New task assigned',
        message: 'You have been assigned to "Implement navigation component"',
        userId: developer1.id,
        isRead: true,
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'PROJECT_ASSIGNED',
        title: 'Added to project',
        message: 'You have been added to "Website Redesign" project',
        userId: designer.id,
        isRead: true,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'TASK_DEADLINE',
        title: 'Task deadline approaching',
        message: 'Task "Design homepage mockup" is due in 2 days',
        userId: designer.id,
        isRead: false,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'TASK_COMPLETED',
        title: 'Task completed',
        message: 'Task "Setup CI/CD pipeline" has been completed',
        userId: manager.id,
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'COMMENT_ADDED',
        title: 'New comment',
        message: 'Manager Smith commented on your task',
        userId: designer.id,
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
  });

  console.log('✅ Notifications créées');

  // ═══════════════════════════════════════════════════════════════
  // RÉSUMÉ
  // ═══════════════════════════════════════════════════════════════

  const userCount = await prisma.user.count();
  const companyCount = await prisma.company.count();
  const projectCount = await prisma.project.count();
  const taskCount = await prisma.task.count();

  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                  ✅ Seeding Completed!                     ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
  
  console.log('📊 Base de données peuplée avec:');
  console.log(`   👥 ${userCount} utilisateurs`);
  console.log(`   🏢 ${companyCount} entreprises`);
  console.log(`   📁 ${projectCount} projets`);
  console.log(`   ✓  ${taskCount} tâches\n`);

  console.log('👤 Comptes de test:');
  console.log('┌─────────────────────────────────────────────────────────┐');
  console.log('│ Email                    │ Password    │ Role          │');
  console.log('├─────────────────────────────────────────────────────────┤');
  console.log('│ admin@example.com        │ password123 │ Admin         │');
  console.log('│ manager@example.com      │ password123 │ Manager       │');
  console.log('│ dev1@example.com         │ password123 │ Developer     │');
  console.log('│ dev2@example.com         │ password123 │ Developer     │');
  console.log('│ designer@example.com     │ password123 │ Designer      │');
  console.log('└─────────────────────────────────────────────────────────┘\n');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
