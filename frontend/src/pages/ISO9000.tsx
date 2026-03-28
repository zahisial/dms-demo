import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useISO9000Sections, useCreateSection } from '../hooks/useSections';
import { useDocuments, useCreateDocument } from '../hooks/useDocuments';
import { useToaster } from '../components/UI/Toaster';
import ISO9000Card from '../components/Sections/ISO9000Card';
import UniversalDocumentsTable from '../components/Documents/UniversalDocumentsTable';
import { isoCardDocumentsColumns, isoCardDocumentsColumnsWithSubject } from '../components/tableConfigs';
import { Document } from '../types';
import AdminLayout from '../components/Layout/AdminLayout';
import UploadModal from '../components/Documents/UploadModal';
import NewSubjectModal from '../components/Sections/NewSubjectModal';

export default function ISO9000() {
  const { user } = useAuth();
  const { showSuccess, showError } = useToaster();

  // Fetch sections and documents from API
  const { data: sections = [], isLoading, error } = useISO9000Sections();
  const { data: allDocuments = [] } = useDocuments();
  const createSectionMutation = useCreateSection('iso9000');
  const createDocumentMutation = useCreateDocument();

  // Local UI state
  const [selectedSection, setSelectedSection] = useState<any>(null);
  const [showTableView, setShowTableView] = useState(false);
  const [tableViewType, setTableViewType] = useState<'section' | 'recent' | 'pending'>('section');
  const [sortBy, setSortBy] = useState('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [recentlyViewedDocs, setRecentlyViewedDocs] = useState<Set<string>>(new Set());
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadSubject, setUploadSubject] = useState('');
  const [newSubjectModalOpen, setNewSubjectModalOpen] = useState(false);

  const handleCardClick = (section: any) => {
    setSelectedSection(section);
    setShowTableView(true);
    setTableViewType('section');
  };

  const handleBackToCards = () => {
    setShowTableView(false);
    setSelectedSection(null);
    setTableViewType('section');
  };

  const handleShowRecentlyVisited = () => {
    if (showTableView && selectedSection && tableViewType === 'section') {
      setTableViewType('recent');
    } else {
      setTableViewType('recent');
      setShowTableView(true);
      setSelectedSection(null);
    }
  };

  const handleShowPendingApprovals = () => {
    if (showTableView && selectedSection && tableViewType === 'section') {
      setTableViewType('pending');
    } else {
      setTableViewType('pending');
      setShowTableView(true);
      setSelectedSection(null);
    }
  };

  const handleDocumentClick = (document: Document) => {
    // Navigate to document detail page (use React Router's useNavigate)
    console.log('Navigate to document', document.id);
    setRecentlyViewedDocs(prev => new Set([...prev, document.id]));
  };

  const handleUpload = (sectionTitle: string) => {
    setUploadSubject(sectionTitle);
    setUploadModalOpen(true);
  };

  const handleUploadComplete = (files: File[], subject: string) => {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    formData.append('subject', subject);
    createDocumentMutation.mutate(formData, {
      onSuccess: () => showSuccess(`${files.length} file(s) uploaded to ${subject}`),
      onError: () => showError('Upload failed'),
    });
  };

  const handleAddNewSubject = (card: { title: string; color: string; icon: string }) => {
    createSectionMutation.mutate(card, {
      onSuccess: () => showSuccess('Subject created'),
      onError: () => showError('Failed to create subject'),
    });
  };

  const getDocumentsForTable = useMemo(() => {
    if (tableViewType === 'recent') {
      const allDocs = sections.flatMap(s => s.documents);
      return allDocs.filter(doc => recentlyViewedDocs.has(doc.id));
    }
    if (tableViewType === 'pending') {
      const allDocs = sections.flatMap(s => s.documents);
      return allDocs.filter(doc => doc.approvalStatus === 'pending');
    }
    if (selectedSection) return selectedSection.documents;
    return [];
  }, [tableViewType, selectedSection, sections, recentlyViewedDocs]);

  const sortedDocuments = useMemo(() => {
    const docs = [...getDocumentsForTable];
    return docs.sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title) * (sortOrder === 'asc' ? 1 : -1);
      if (sortBy === 'uploadedAt') return (new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()) * (sortOrder === 'asc' ? 1 : -1);
      if (sortBy === 'status') return a.approvalStatus.localeCompare(b.approvalStatus) * (sortOrder === 'asc' ? 1 : -1);
      return 0;
    });
  }, [getDocumentsForTable, sortBy, sortOrder]);

  if (isLoading) return <AdminLayout><div className="p-8 text-center">Loading sections...</div></AdminLayout>;
  if (error) return <AdminLayout><div className="p-8 text-center text-red-600">Error loading sections.</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="px-4 py-8 mx-auto max-w-8xl lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">ISO 9001</h1>
          <div className="flex space-x-3">
            <button
              onClick={() => setUploadModalOpen(true)}
              className="glass-button-secondary"
            >
              Upload New
            </button>
            <button
              onClick={() => setNewSubjectModalOpen(true)}
              className="glass-button-primary"
            >
              New Subject
            </button>
          </div>
        </div>

        {!showTableView ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sections.map(section => (
              <ISO9000Card
                key={section.id}
                section={section}
                onShowAll={() => handleCardClick(section)}
                onDocumentClick={handleDocumentClick}
                onUpload={handleUpload}
                onCardClick={() => handleCardClick(section)}
              />
            ))}
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleBackToCards}
                  className="glass-button-icon"
                >
                  ← Back
                </button>
                <h2 className="text-2xl font-bold">
                  {tableViewType === 'recent'
                    ? `Recently Visited ${selectedSection ? `- ${selectedSection.title}` : ''}`
                    : tableViewType === 'pending'
                    ? `Pending for Approval ${selectedSection ? `- ${selectedSection.title}` : ''}`
                    : selectedSection?.title}
                </h2>
              </div>
              <div className="relative">
                <button onClick={handleShowRecentlyVisited}>Recent</button>
                <button onClick={handleShowPendingApprovals}>Pending</button>
              </div>
            </div>

            <UniversalDocumentsTable
              documents={sortedDocuments}
              columns={selectedSection ? isoCardDocumentsColumns : isoCardDocumentsColumnsWithSubject}
              user={user}
              showCheckbox={true}
              showActions={true}
              selectedDocuments={selectedDocuments}
              hoveredRow={hoveredRow}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onDocumentSelect={(id, selected) => {
                setSelectedDocuments(prev => {
                  const newSet = new Set(prev);
                  if (selected) newSet.add(id);
                  else newSet.delete(id);
                  return newSet;
                });
              }}
              onSelectAll={() => setSelectedDocuments(new Set(sortedDocuments.map(d => d.id)))}
              onDeselectAll={() => setSelectedDocuments(new Set())}
              onSort={setSortBy}
              onHoverChange={setHoveredRow}
              onDocumentClick={handleDocumentClick}
              onView={handleDocumentClick}
              onEdit={(doc) => console.log('Edit', doc)}
              onDownload={(doc) => console.log('Download', doc)}
              onShare={(doc) => console.log('Share', doc)}
              onDelete={(doc) => console.log('Delete', doc)}
              onReminder={(doc) => console.log('Reminder', doc)}
            />
          </div>
        )}

        <UploadModal
          isOpen={uploadModalOpen}
          onClose={() => setUploadModalOpen(false)}
          onUploadComplete={handleUploadComplete}
          initialSubject={uploadSubject}
          sections={sections}
        />

        <NewSubjectModal
          isOpen={newSubjectModalOpen}
          onClose={() => setNewSubjectModalOpen(false)}
          onAdd={handleAddNewSubject}
        />
      </div>
    </AdminLayout>
  );
}