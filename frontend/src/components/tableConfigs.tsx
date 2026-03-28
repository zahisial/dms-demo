import React from 'react';
import { Shield } from 'lucide-react';
import { ColumnConfig } from './Documents/UniversalDocumentsTable';
import { Document } from '../types';

// Common columns
export const titleColumn: ColumnConfig = {
  id: 'title',
  label: 'Title',
  sortable: true,
  render: (doc, helpers) => (
    <div className="p-2 -m-2 cursor-pointer" onClick={() => helpers.user?.role ? null : null}>
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline">
          {doc.title}
        </span>
      </div>
      <div className="mt-1 text-xs text-gray-500">{doc.fileSize}</div>
    </div>
  ),
};

export const typeColumn: ColumnConfig = {
  id: 'type',
  label: 'Type',
  sortable: true,
  render: (doc, helpers) => (
    <div className="flex items-center space-x-2">
      {helpers.getFileIcon(doc.fileType)}
      <span className="text-sm">{doc.fileType.toUpperCase()}</span>
    </div>
  ),
};

export const dateColumn: ColumnConfig = {
  id: 'uploadedAt',
  label: 'Date',
  sortable: true,
  render: (doc, helpers) => (
    <span className="text-sm">{helpers.formatDateTime(doc.uploadedAt.toISOString())}</span>
  ),
};

export const statusColumn: ColumnConfig = {
  id: 'status',
  label: 'Status',
  sortable: true,
  render: (doc, helpers) => (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white" style={helpers.getStatusBackgroundColor(doc.approvalStatus)}>
      {helpers.getStatusIcon(doc.approvalStatus)}
      <span className="ml-1 capitalize">{doc.approvalStatus}</span>
    </span>
  ),
};

export const securityColumn: ColumnConfig = {
  id: 'securityLevel',
  label: 'Security',
  sortable: true,
  render: (doc, helpers) => (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white" style={helpers.getSecurityLevelBackgroundColor(doc.securityLevel)}>
      <Shield className="w-3 h-3 mr-1" />
      <span className="capitalize">{doc.securityLevel || 'Public'}</span>
    </span>
  ),
};

export const approverColumn: ColumnConfig = {
  id: 'approver',
  label: 'Approver',
  sortable: false,
  render: (doc) => {
    if (!doc.approver) return <span className="text-sm text-gray-400">No approver</span>;
    return (
      <div className="flex items-center space-x-2">
        <img src={doc.approver.avatar} alt="" className="w-6 h-6 rounded-full" onError={(e) => (e.currentTarget.style.display = 'none')} />
        <div>
          <div className="text-sm font-medium">{doc.approver.name}</div>
          <div className="text-xs text-gray-500">{doc.approver.title}</div>
        </div>
      </div>
    );
  },
};

export const uploadedByColumn: ColumnConfig = {
  id: 'uploadedBy',
  label: 'Uploaded By',
  sortable: true,
  render: (doc) => <span className="text-sm">{doc.uploadedBy}</span>,
};

export const subjectColumn: ColumnConfig = {
  id: 'department',
  label: 'Subject',
  sortable: true,
  render: (doc) => <span className="text-sm">{doc.department}</span>,
};

// DocsDB page
export const docsDBColumns: ColumnConfig[] = [
  titleColumn,
  typeColumn,
  dateColumn,
  statusColumn,
  securityColumn,
  approverColumn,
];

// Pending approvals page
export const pendingApprovalsColumns: ColumnConfig[] = [
  titleColumn,
  subjectColumn,
  dateColumn,
  statusColumn,
  securityColumn,
  {
    id: 'assignedTo',
    label: 'Assigned To',
    sortable: true,
    render: (doc, helpers) => {
      if (!doc.assignedTo) return <span className="text-sm text-gray-400">Unassigned</span>;
      const assigned = helpers.users?.find(u => u.id === doc.assignedTo);
      return assigned ? <span className="text-sm">{assigned.name}</span> : <span className="text-sm text-gray-400">Unknown</span>;
    },
  },
  {
    id: 'daysDelayed',
    label: 'Days Delayed',
    sortable: true,
    render: (doc) => {
      if (!doc.assignedDate) return <span className="text-sm">—</span>;
      const days = Math.floor((Date.now() - new Date(doc.assignedDate).getTime()) / (1000 * 60 * 60 * 24));
      const color = days > 7 ? 'text-red-600' : days > 3 ? 'text-orange-600' : 'text-gray-500';
      return <span className={`text-sm ${color}`}>{days}</span>;
    },
  },
];

// ISO card (without subject column)
export const isoCardDocumentsColumns: ColumnConfig[] = [
  titleColumn,
  dateColumn,
  statusColumn,
  securityColumn,
  uploadedByColumn,
];

// ISO card with subject column (for global views)
export const isoCardDocumentsColumnsWithSubject: ColumnConfig[] = [
  titleColumn,
  subjectColumn,
  dateColumn,
  statusColumn,
  securityColumn,
  uploadedByColumn,
];

// Helper to filter columns based on role
export const filterColumnsByRole = (columns: ColumnConfig[], userRole?: string): ColumnConfig[] => {
  return columns.map(col => {
    if ((col.id === 'securityLevel' || col.id === 'approver') && userRole !== 'ADMIN' && userRole !== 'MANAGER') {
      return { ...col, visible: false };
    }
    return col;
  });
};