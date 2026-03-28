import { User, Document } from '../types';

export const canEditDocument = (document: Document, currentUser: User): boolean => {
  if (document.isDeleted) return false;
  if (currentUser.role === 'EMPLOYEE') return false;
  if (document.assignedTo && document.assignedTo !== currentUser.id) return false;
  return currentUser.role === 'ADMIN' || currentUser.role === 'MANAGER';
};

export const canDeleteDocument = (document: Document, currentUser: User): boolean => {
  return canEditDocument(document, currentUser); // same rule for now
};

export const canApproveDocument = (document: Document, currentUser: User): boolean => {
  if (document.assignedTo !== currentUser.id) return false;
  if (document.approvalStatus !== 'pending') return false;
  return currentUser.role === 'ADMIN' || currentUser.role === 'MANAGER';
};

export const canReassignDocument = (document: Document, currentUser: User): boolean => {
  return currentUser.role === 'ADMIN' && document.approvalStatus !== 'approved';
};

export const canRestoreDocument = (document: Document, currentUser: User): boolean => {
  return currentUser.role === 'ADMIN' && document.isDeleted === true;
};