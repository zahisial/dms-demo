import { useState, useMemo } from 'react';
import { useDocuments } from '../hooks/useDocuments';
import UniversalDocumentsTable from '../components/Documents/UniversalDocumentsTable';
import { pendingApprovalsColumns } from '../components/tableConfigs';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/Layout/AdminLayout';
import Toaster, { useToaster } from '../components/UI/Toaster';

export default function PendingApprovals() {
  const { user } = useAuth();
  const { showSuccess } = useToaster();

  // Fetch all documents and filter pending ones
  const { data: allDocuments = [], isLoading, error } = useDocuments();

  const [sortBy, setSortBy] = useState('uploadedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const pendingDocuments = useMemo(() => {
    let docs = allDocuments.filter(doc => doc.approvalStatus === 'pending');
    if (user?.role === 'MANAGER') {
      docs = docs.filter(doc => doc.assignedTo === user.id);
    }
    docs.sort((a, b) => {
      if (sortBy === 'uploadedAt') return (new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()) * (sortOrder === 'asc' ? 1 : -1);
      return 0;
    });
    return docs;
  }, [allDocuments, user, sortBy, sortOrder]);

  const handleDocumentClick = (doc: any) => console.log('View document', doc.id);
  const handleApprove = (doc: any) => {
    console.log('Approve', doc.id);
    showSuccess('Approved', `Document "${doc.title}" approved`);
  };
  const handleReject = (doc: any) => console.log('Reject', doc.id);
  const handleReminder = (doc: any) => {
    console.log('Reminder', doc.id);
    showSuccess('Reminder sent', `Reminder sent for "${doc.title}"`);
  };

  if (isLoading) return <AdminLayout><div>Loading pending approvals...</div></AdminLayout>;
  if (error) return <AdminLayout><div>Error loading documents: {error.message}</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Pending Approvals</h1>

        <UniversalDocumentsTable
          documents={pendingDocuments}
          columns={pendingApprovalsColumns}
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
          onSelectAll={() => setSelectedDocuments(new Set(pendingDocuments.map(d => d.id)))}
          onDeselectAll={() => setSelectedDocuments(new Set())}
          onSort={setSortBy}
          onHoverChange={setHoveredRow}
          onDocumentClick={handleDocumentClick}
          onView={handleDocumentClick}
          onEdit={(doc) => console.log('Edit', doc)}
          onDownload={(doc) => console.log('Download', doc)}
          onShare={(doc) => console.log('Share', doc)}
          onDelete={(doc) => console.log('Delete', doc)}
          onReminder={handleReminder}
          customActions={(doc) => (
            <>
              {user?.role === 'ADMIN' && (
                <button onClick={() => console.log('Re-assign', doc)} className="text-blue-600">Re‑assign</button>
              )}
              {user?.role === 'MANAGER' && (
                <>
                  <button onClick={() => handleApprove(doc)} className="text-green-600">Approve</button>
                  <button onClick={() => handleReject(doc)} className="text-red-600">Reject</button>
                </>
              )}
            </>
          )}
        />
      </div>
    </AdminLayout>
  );
}