import { TaskStatus, TaskPriority } from '@prisma/client';

export class Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  completedAt?: Date;
  projectId: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export class TaskAssignee {
  id: string;
  taskId: string;
  userId: string;
  assignedAt: Date;
}

export class Comment {
  id: string;
  content: string;
  taskId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
