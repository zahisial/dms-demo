export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
  department: string;
  avatar?: string;
}

export interface Document {
  id: string;
  title: string;
  type: string;
  fileType: string;
  fileSize: string;
  department: string;
  uploadedBy: string;
  uploadedAt: Date;
  lastModified: Date;
  accessType: 'public' | 'department' | 'restricted';
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'revision' | 'acknowledged';
  approvedBy?: string;
  approvedAt?: Date;
  publishStatus?: 'draft' | 'published';
  publishedBy?: string;
  publishedAt?: Date;
  tags: string[];
  description?: string;
  url: string;
  thumbnail?: string;
  expiryDate?: Date;
  requiresAcceptance?: boolean;
  notifyAllAfterApproval?: boolean;
  securityLevel?: 'Public' | 'Restricted' | 'Confidential' | 'Top Secret' | 'Highly Confidential';
  assignedTo?: string;
  assignedDate?: Date;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  isDeleted?: boolean;
  deletedAt?: Date;
  deletedBy?: string;
  rejectionReason?: string;
  rejectedBy?: string;
  rejectedAt?: Date;
  approver?: {
    id: string;
    name: string;
    title: string;
    email: string;
    avatar?: string;
    approved?: boolean;
  };
}

export interface ISO9000Section {
  id: string;
  title: string;
  color: string;
  icon: React.ComponentType<any>;
  documents: Document[];
}