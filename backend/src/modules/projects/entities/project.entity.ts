export class Project {
  id: string;
  name: string;
  description?: string;
  companyId: string;
  createdBy: string;
  startDate?: Date;
  endDate?: Date;
  status: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  role: string;
  joinedAt: Date;
}
