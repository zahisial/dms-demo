import React from 'react';
import { motion } from 'framer-motion';
import {
  Eye, Edit, FileText, FileSpreadsheet, File, CheckCircle, Clock, AlertCircle,
  ArrowUp, ArrowDown, ArrowUpDown, Download, Share2, Trash2, Bell
} from 'lucide-react';
import { Document, User } from '../../types';

export interface ColumnConfig {
  id: string;
  label: string;
  sortable?: boolean;
  visible?: boolean;
  render?: (document: Document, helpers: RenderHelpers) => React.ReactNode;
}

interface RenderHelpers {
  getFileIcon: (fileType: string) => React.ReactNode;
  getStatusIcon: (status: string) => React.ReactNode;
  getStatusColor: (status: string) => string;
  getStatusBackgroundColor: (status: string) => React.CSSProperties;
  getSecurityLevelColor: (level?: string) => string;
  getSecurityLevelBackgroundColor: (level?: string) => React.CSSProperties;
  formatDateTime: (dateString: string) => string;
  user?: User | null;
  users?: User[];
}

interface UniversalDocumentsTableProps {
  documents: Document[];
  columns: ColumnConfig[];
  user?: User | null;
  users?: User[];
  selectedDocuments?: Set<string>;
  hoveredRow?: string | null;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  showCheckbox?: boolean;
  showActions?: boolean;
  onDocumentSelect?: (documentId: string, selected: boolean) => void;
  onSelectAll?: () => void;
  onDeselectAll?: () => void;
  onSort?: (field: string) => void;
  onDocumentClick?: (document: Document) => void;
  onView?: (document: Document, e: React.MouseEvent) => void;
  onEdit?: (document: Document, e: React.MouseEvent) => void;
  onDownload?: (document: Document, e: React.MouseEvent) => void;
  onShare?: (document: Document, e: React.MouseEvent) => void;
  onDelete?: (document: Document, e: React.MouseEvent) => void;
  onReminder?: (document: Document, e: React.MouseEvent) => void;
  onHoverChange?: (documentId: string | null) => void;
  customActions?: (document: Document) => React.ReactNode;
}

// Helper functions
const getFileIcon = (fileType: string) => {
  switch (fileType?.toLowerCase()) {
    case 'pdf': return <FileText className="w-4 h-4 text-gray-500" />;
    case 'xlsx': case 'xls': return <FileSpreadsheet className="w-4 h-4 text-gray-500" />;
    default: return <File className="w-4 h-4 text-gray-500" />;
  }
};

const getStatusColor = (status: string) => 'text-white dark:text-white';
const getStatusBackgroundColor = (status: string): React.CSSProperties => {
  switch (status) {
    case 'approved': return { backgroundColor: '#4db748', color: 'white' };
    case 'pending': return { backgroundColor: '#b64133', color: 'white' };
    default: return { backgroundColor: '#d22927', color: 'white' };
  }
};
const getStatusIcon = (status: string) => {
  switch (status) {
    case 'approved': return <CheckCircle className="w-3 h-3" />;
    case 'pending': return <Clock className="w-3 h-3" />;
    default: return <AlertCircle className="w-3 h-3" />;
  }
};
const getSecurityLevelColor = (level?: string) => 'text-white';
const getSecurityLevelBackgroundColor = (level?: string): React.CSSProperties => {
  switch (level) {
    case 'Public': return { backgroundColor: '#4db748' };
    case 'Restricted': return { backgroundColor: '#b64133' };
    case 'Confidential': return { backgroundColor: '#d22927' };
    default: return { backgroundColor: '#4db748' };
  }
};
const formatDateTime = (dateString: string) => {
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return 'Invalid Date';
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const seconds = d.getSeconds().toString().padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};

const UniversalDocumentsTable: React.FC<UniversalDocumentsTableProps> = ({
  documents,
  columns,
  user,
  users,
  selectedDocuments = new Set(),
  hoveredRow = null,
  sortBy = '',
  sortOrder = 'asc',
  showCheckbox = false,
  showActions = true,
  onDocumentSelect,
  onSelectAll,
  onDeselectAll,
  onSort,
  onDocumentClick,
  onView,
  onEdit,
  onDownload,
  onShare,
  onDelete,
  onReminder,
  onHoverChange,
  customActions,
}) => {
  const helpers: RenderHelpers = {
    getFileIcon,
    getStatusIcon,
    getStatusColor,
    getStatusBackgroundColor,
    getSecurityLevelColor,
    getSecurityLevelBackgroundColor,
    formatDateTime,
    user,
    users,
  };

  const getSortIcon = (field: string) => {
    if (sortBy === field) return sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
    return <ArrowUpDown className="w-3 h-3 opacity-50" />;
  };

  const visibleColumns = columns.filter(col => col.visible !== false);

  return (
    <div className="rounded-lg glass-panel">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              {showCheckbox && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedDocuments.size === documents.length && documents.length > 0}
                    onChange={(e) => e.target.checked ? onSelectAll?.() : onDeselectAll?.()}
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:ring-primary-200"
                  />
                </th>
              )}
              {visibleColumns.map(col => (
                <th key={col.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {col.sortable !== false && onSort ? (
                    <button onClick={() => onSort(col.id)} className="flex items-center space-x-1 hover:text-gray-700">
                      <span>{col.label}</span>
                      {getSortIcon(col.id)}
                    </button>
                  ) : <span>{col.label}</span>}
                </th>
              ))}
              {showActions && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {documents.map(doc => (
              <motion.tr
                key={doc.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                onMouseEnter={() => onHoverChange?.(doc.id)}
                onMouseLeave={() => onHoverChange?.(null)}
              >
                {showCheckbox && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedDocuments.has(doc.id)}
                      onChange={(e) => onDocumentSelect?.(doc.id, e.target.checked)}
                      className="rounded border-gray-300 text-primary-600 shadow-sm focus:ring-primary-200"
                    />
                  </td>
                )}
                {visibleColumns.map(col => (
                  <td key={col.id} className="px-6 py-4 whitespace-nowrap">
                    {col.render ? col.render(doc, helpers) : null}
                  </td>
                ))}
                {showActions && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    {customActions ? customActions(doc) : (
                      <div className="flex items-center space-x-2">
                        {onView && (
                          <button onClick={(e) => onView(doc, e)} className="text-primary-600 hover:text-primary-900">
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        {onEdit && (user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                          <button onClick={(e) => onEdit(doc, e)} className="text-gray-600 hover:text-gray-900">
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        {onDownload && doc.securityLevel === 'Public' && (
                          <button onClick={(e) => onDownload(doc, e)} className="text-green-600 hover:text-green-900">
                            <Download className="w-4 h-4" />
                          </button>
                        )}
                        {onShare && (user?.role === 'ADMIN' || user?.role === 'MANAGER') && doc.securityLevel === 'Public' && (
                          <button onClick={(e) => onShare(doc, e)} className="text-blue-600 hover:text-blue-900">
                            <Share2 className="w-4 h-4" />
                          </button>
                        )}
                        {onReminder && user?.role === 'ADMIN' && doc.approvalStatus === 'pending' && (
                          <button onClick={(e) => onReminder(doc, e)} className="text-orange-600 hover:text-orange-900">
                            <Bell className="w-4 h-4" />
                          </button>
                        )}
                        {onDelete && user?.role === 'ADMIN' && (
                          <button onClick={(e) => onDelete(doc, e)} className="text-red-600 hover:text-red-900">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UniversalDocumentsTable;