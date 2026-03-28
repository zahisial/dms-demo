import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDocuments } from '../hooks/useDocuments';
import UniversalDocumentsTable from '../components/Documents/UniversalDocumentsTable';
import { docsDBColumns, filterColumnsByRole } from '../components/tableConfigs';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/Layout/AdminLayout';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch all documents
  const { data: allDocuments = [], isLoading, error } = useDocuments();

  const [sortBy, setSortBy] = useState('relevance');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const filteredDocuments = useMemo(() => {
    let docs = allDocuments.filter(doc =>
      doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.description?.toLowerCase().includes(query.toLowerCase())
    );

    if (sortBy === 'relevance') {
      docs.sort((a, b) => {
        const aTitleMatch = a.title.toLowerCase().includes(query.toLowerCase()) ? 0 : 1;
        const bTitleMatch = b.title.toLowerCase().includes(query.toLowerCase()) ? 0 : 1;
        return aTitleMatch - bTitleMatch;
      });
    } else if (sortBy === 'title') {
      docs.sort((a, b) => a.title.localeCompare(b.title) * (sortOrder === 'asc' ? 1 : -1));
    } else if (sortBy === 'date') {
      docs.sort((a, b) => (new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()) * (sortOrder === 'asc' ? 1 : -1));
    }
    return docs;
  }, [allDocuments, query, sortBy, sortOrder]);

  const handleDocumentClick = (doc: any) => navigate(`/document/${doc.id}`);

  if (isLoading) return <AdminLayout><div>Loading search results...</div></AdminLayout>;
  if (error) return <AdminLayout><div>Error loading documents: {error.message}</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Search Results for "{query}"
          </h1>
          <button onClick={() => navigate(-1)} className="glass-button">Back</button>
        </div>
        <p className="text-gray-600 dark:text-gray-400">{filteredDocuments.length} results found</p>

        <UniversalDocumentsTable
          documents={filteredDocuments}
          columns={filterColumnsByRole(docsDBColumns, user?.role)}
          user={user}
          showCheckbox={false}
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
          onSelectAll={() => setSelectedDocuments(new Set(filteredDocuments.map(d => d.id)))}
          onDeselectAll={() => setSelectedDocuments(new Set())}
          onSort={setSortBy}
          onHoverChange={setHoveredRow}
          onDocumentClick={handleDocumentClick}
          onView={handleDocumentClick}
          onEdit={(doc) => console.log('Edit', doc)}
          onDownload={(doc) => console.log('Download', doc)}
          onShare={(doc) => console.log('Share', doc)}
          onDelete={(doc) => console.log('Delete', doc)}
        />
      </div>
    </AdminLayout>
  );
}