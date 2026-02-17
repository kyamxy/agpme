// ============================================================================
// AUTH TYPES
// ============================================================================

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
}

// ============================================================================
// COMPANY TYPES
// ============================================================================

export enum Role {
  SUPER_ADMIN = 'SUPER_ADMIN',
  COMPANY_ADMIN = 'COMPANY_ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER',
}

export interface Company {
  id: string
  name: string
  description?: string
  logo?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface CompanyUser {
  id: string
  role: Role
  joinedAt: string
  user: User
  company: Company
}

export interface CreateCompanyDto {
  name: string
  description?: string
  logo?: string
}

export interface UpdateCompanyDto {
  name?: string
  description?: string
  logo?: string
}

// ============================================================================
// PROJECT TYPES
// ============================================================================

export interface Project {
  id: string
  name: string
  description?: string
  startDate?: string
  endDate?: string
  status: string
  color?: string
  companyId: string
  company?: Company
  createdBy: string
  creator?: User
  createdAt: string
  updatedAt: string
}

export interface ProjectMember {
  id: string
  role: string
  joinedAt: string
  project: Project
  user: User
}

export interface CreateProjectDto {
  name: string
  description?: string
  startDate?: string
  endDate?: string
  color?: string
  companyId: string
}

export interface UpdateProjectDto {
  name?: string
  description?: string
  startDate?: string
  endDate?: string
  status?: string
  color?: string
}

// ============================================================================
// TASK TYPES
// ============================================================================

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  IN_REVIEW = 'IN_REVIEW',
  DONE = 'DONE',
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT',
}

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string
  completedAt?: string
  projectId: string
  project?: Project
  createdBy: string
  creator?: User
  assignees?: TaskAssignee[]
  createdAt: string
  updatedAt: string
}

export interface TaskAssignee {
  id: string
  assignedAt: string
  task?: Task
  user: User
}

export interface CreateTaskDto {
  title: string
  description?: string
  priority?: TaskPriority
  status?: string
  dueDate?: string
  projectId: string
}

export interface UpdateTaskDto {
  title?: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string
}

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export enum NotificationType {
  PROJECT_ASSIGNED = 'PROJECT_ASSIGNED',
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_DEADLINE = 'TASK_DEADLINE',
  TASK_COMPLETED = 'TASK_COMPLETED',
  COMMENT_ADDED = 'COMMENT_ADDED',
}

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  createdAt: string
  user?: User
}

// ============================================================================
// DASHBOARD TYPES
// ============================================================================

export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  overdueTasks: number
  completionRate: number
  totalMembers: number
  totalCompanies: number
  tasksByStatus: Record<string, number>
  tasksByPriority: Record<string, number>
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  statusCode: number
  error?: string
}
