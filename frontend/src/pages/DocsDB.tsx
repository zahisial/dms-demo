import { useState, useMemo } from 'react';
import { useDocuments } from '../hooks/useDocuments';
import UniversalDocumentsTable from '../components/Documents/UniversalDocumentsTable';
import { docsDBColumns, filterColumnsByRole } from '../components/tableConfigs';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/Layout/AdminLayout';
import SearchBar from '../components/Documents/SearchBar';
import Toaster from '../components/UI/Toaster'; // no useToaster needed here

export default function DocsDB() {
  const { user } = useAuth();

  // Fetch documents from API
  const { data: documents = [], isLoading, error } = useDocuments();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    department: 'All',
    type: 'All',
    fileType: 'All',
    dateRange: 'All',
  });
  const [sortBy, setSortBy] = useState('uploadedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  // Sorting handler that toggles order when the same column is clicked
  const handleSort = (field: string) => {
    if (field === sortBy) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  // Filter and sort documents
  const filteredDocuments = useMemo(() => {
    let docs = documents.filter(doc => {
      const matchesSearch = !searchQuery ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDept = filters.department === 'All' || doc.department === filters.department;
      const matchesType = filters.type === 'All' || doc.type === filters.type;
      const matchesFileType = filters.fileType === 'All' || doc.fileType === filters.fileType;

      return matchesSearch && matchesDept && matchesType && matchesFileType;
    });

    // Apply sorting based on sortBy and sortOrder
    docs.sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title) * (sortOrder === 'asc' ? 1 : -1);
      }
      if (sortBy === 'uploadedAt') {
        return (new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()) *
          (sortOrder === 'asc' ? 1 : -1);
      }
      return 0;
    });
    return docs;
  }, [documents, searchQuery, filters, sortBy, sortOrder]);

  const handleDocumentClick = (doc: any) => {
    console.log('View document', doc.id);
    // Uncomment when using React Router:
    // navigate(`/document/${doc.id}`);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500 dark:text-gray-400">Loading documents...</div>
        </div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-64">
          <div className="text-red-500">Error loading documents: {error.message}</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">All Documents</h1>
          <SearchBar
            onSearch={(query, filters) => {
              setSearchQuery(query);
              setFilters(prev => ({ ...prev, ...filters }));
            }}
            onShowAllResults={(query) => console.log('Show all', query)}
            onDocumentClick={handleDocumentClick}
            documents={documents}
          />
        </div>

        <UniversalDocumentsTable
          documents={filteredDocuments}
          columns={filterColumnsByRole(docsDBColumns, user?.role)}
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
          onSelectAll={() => {
            const allIds = new Set(filteredDocuments.map(d => d.id));
            setSelectedDocuments(allIds);
          }}
          onDeselectAll={() => setSelectedDocuments(new Set())}
          onSort={handleSort}
          onHoverChange={setHoveredRow}
          onDocumentClick={handleDocumentClick}
          onView={handleDocumentClick}
          onEdit={(doc) => console.log('Edit', doc)}
          onDownload={(doc) => console.log('Download', doc)}
          onShare={(doc) => console.log('Share', doc)}
          onDelete={(doc) => console.log('Delete', doc)}
        />
      </div>
      <Toaster toasts={[]} onRemove={() => {}} />
    </AdminLayout>
  );
}