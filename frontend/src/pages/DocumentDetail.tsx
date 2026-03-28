import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useDocument } from '../hooks/useDocuments';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/Layout/AdminLayout';
import DocumentDetailComponent from '../components/Documents/DocumentDetail';

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch document from API using the ID
  const { data: document, isLoading, error } = useDocument(id!);

  const handleBack = () => navigate(-1);
  const handleEdit = (doc: any) => console.log('Edit', doc);
  const handleDelete = (doc: any) => console.log('Delete', doc);
  const handleDownload = (doc: any) => console.log('Download', doc);
  const handleShare = (doc: any) => console.log('Share', doc);
  const handleApprove = (doc: any) => console.log('Approve', doc);
  const handleReject = (doc: any, reason: string) => console.log('Reject', doc, reason);

  if (isLoading) return <AdminLayout><div>Loading...</div></AdminLayout>;
  if (error) return <AdminLayout><div>Error loading document: {error.message}</div></AdminLayout>;
  if (!document) return <AdminLayout><div>Document not found</div></AdminLayout>;

  return (
    <AdminLayout>
      <DocumentDetailComponent
        document={document}
        user={user}
        onBack={handleBack}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onDownload={handleDownload}
        onShare={handleShare}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </AdminLayout>
  );
}