import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Download, Share, Edit, Trash2, FileText, Tag, Clock, CheckCircle, AlertCircle, Info, Activity, GitBranch, ChevronRight, ChevronLeft,  UserCheck,
} from 'lucide-react';
import { Document, User } from '../../types';
import RejectionModal from '../UI/RejectionModal';
import DeleteConfirmationModal from '../UI/DeleteConfirmationModal';
import DocumentEditModal from './DocumentEditModal';

interface DocumentDetailProps {
  document: Document;
  user?: User | null;
  onBack: () => void;
  onEdit?: (document: Document) => void;
  onDelete?: (document: Document) => void;
  onDownload?: (document: Document) => void;
  onShare?: (document: Document) => void;
  onApprove?: (document: Document) => void;
  onReject?: (document: Document, reason: string) => void;
}

export default function DocumentDetail({
  document,
  user,
  onBack,
  onEdit,
  onDelete,
  onDownload,
  onShare,
  onApprove,
  onReject,
}: DocumentDetailProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'activity' | 'version'>('info');
  const [isInfoPanelVisible, setIsInfoPanelVisible] = useState(true);
  const [acknowledged, setAcknowledged] = useState(false);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth()+1).toString().padStart(2, '0')}/${d.getFullYear()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'approved': return { bg: '#4db748', icon: <CheckCircle className="w-3 h-3" /> };
      case 'pending': return { bg: '#b64133', icon: <Clock className="w-3 h-3" /> };
      default: return { bg: '#d22927', icon: <AlertCircle className="w-3 h-3" /> };
    }
  };

  const tabs = user?.role === 'EMPLOYEE' ? [{ id: 'info', label: 'Info', icon: Info }] : [
    { id: 'info', label: 'Info', icon: Info },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'version', label: 'Version', icon: GitBranch },
  ];

  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-900">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        className="flex flex-col flex-1"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <button onClick={onBack} className="glass-button-icon">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <FileText className="w-8 h-8 text-gray-500" />
            <div>
              <h1 className="text-xl font-semibold">{document.title}</h1>
              <p className="text-sm text-gray-500">{document.fileType} • {document.fileSize}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {user?.role === 'ADMIN' && (
              <>
                <button onClick={() => onDownload?.(document)} className="glass-button-icon">
                  <Download className="w-4 h-4" />
                </button>
                <button onClick={() => setEditModalOpen(true)} className="glass-button-icon">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => setDeleteModalOpen(true)} className="glass-button-icon text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
            {user?.role === 'MANAGER' && (
              <>
                <button onClick={() => onShare?.(document)} className="glass-button-icon">
                  <Share className="w-4 h-4" />
                </button>
                {document.approvalStatus === 'pending' && document.assignedTo === user.id && (
                  <>
                    <button onClick={() => onApprove?.(document)} className="glass-button-success">Approve</button>
                    <button onClick={() => setRejectionModalOpen(true)} className="glass-button-danger">Reject</button>
                  </>
                )}
              </>
            )}
            {user?.role === 'EMPLOYEE' && !acknowledged && document.requiresAcceptance && (
              <button onClick={() => setAcknowledged(true)} className="glass-button-primary">
                <UserCheck className="w-4 h-4" /> Acknowledge
              </button>
            )}
            {user?.role === 'EMPLOYEE' && acknowledged && (
              <div className="flex items-center px-3 py-2 text-green-700 bg-green-100 rounded-lg">
                <CheckCircle className="w-4 h-4 mr-2" /> Acknowledged
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1">
          <div className="flex-1 p-6">
            <div className="h-full bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-24 h-24 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Document Preview</h3>
                <p className="text-gray-500">Preview would appear here.</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center bg-gray-50 border-l border-gray-200 dark:border-gray-700">
            <button onClick={() => setIsInfoPanelVisible(!isInfoPanelVisible)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
              {isInfoPanelVisible ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          <AnimatePresence>
            {isInfoPanelVisible && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 384, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="bg-gray-50 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <div className="border-b border-gray-200 dark:border-gray-700">
                  <div className="flex">
                    {tabs.map(tab => {
                      const Icon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium ${
                            activeTab === tab.id
                              ? 'text-primary-600 border-b-2 border-primary-600 bg-white dark:bg-gray-900'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-6 overflow-y-auto max-h-[calc(100vh-200px)]">
                  <AnimatePresence mode="wait">
                    <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                      {activeTab === 'info' && (
                        <div className="space-y-6">
                          <div>
                            <h4 className="text-sm font-medium mb-2">Description</h4>
                            <p className="text-sm text-gray-600">{document.description || "No description provided."}</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium mb-2">Tags</h4>
                            <div className="flex flex-wrap gap-2">
                              {document.tags.map(tag => (
                                <span key={tag} className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary-100 text-gray-800">
                                  <Tag className="w-3 h-3 mr-1" /> {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-3">
                              <h4 className="text-sm font-medium">Document Details</h4>
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white" style={{ backgroundColor: getStatusStyle(document.approvalStatus).bg }}>
                                {getStatusStyle(document.approvalStatus).icon}
                                <span className="ml-1 capitalize">{document.approvalStatus}</span>
                              </span>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">Type:</span><span className="text-sm font-medium">Manual</span></div>
                              <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">File Type:</span><span className="text-sm font-medium">{document.fileType}</span></div>
                              <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">Subject:</span><span className="text-sm font-medium">{document.department}</span></div>
                              {document.securityLevel && (
                                <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">Security Level:</span><span className="text-sm font-medium">{document.securityLevel}</span></div>
                              )}
                              <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">Uploaded By:</span><span className="text-sm font-medium">{document.uploadedBy}</span></div>
                              <div className="flex justify-between py-2 border-b"><span className="text-sm text-gray-600">Upload Date:</span><span className="text-sm font-medium">{formatDate(document.uploadedAt)}</span></div>
                              <div className="flex justify-between py-2"><span className="text-sm text-gray-600">Last Modified:</span><span className="text-sm font-medium">{formatDate(document.lastModified)}</span></div>
                            </div>
                          </div>
                        </div>
                      )}
                      {activeTab === 'activity' && (
                        <div className="py-8 text-center">
                          <Activity className="mx-auto mb-4 w-12 h-12 text-gray-400" />
                          <h3 className="text-lg font-medium">Activity Feed</h3>
                          <p className="text-gray-500">Coming soon.</p>
                        </div>
                      )}
                      {activeTab === 'version' && (
                        <div className="py-8 text-center">
                          <GitBranch className="mx-auto mb-4 w-12 h-12 text-gray-400" />
                          <h3 className="text-lg font-medium">Version History</h3>
                          <p className="text-gray-500">Coming soon.</p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Modals */}
      <RejectionModal
        isOpen={rejectionModalOpen}
        onClose={() => setRejectionModalOpen(false)}
        onSubmit={(reason) => onReject?.(document, reason)}
        documentTitle={document.title}
      />
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={() => onDelete?.(document)}
        documentTitle={document.title}
      />
      <DocumentEditModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        document={document}
        onSave={(updated) => onEdit?.(updated)}
      />
    </div>
  );
}