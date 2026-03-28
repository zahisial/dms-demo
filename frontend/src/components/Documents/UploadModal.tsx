import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, File, Image, FileText, FileSpreadsheet, Video, CheckCircle, AlertCircle, Trash2, Plus, Edit } from 'lucide-react';
import { Document, ISO9000Section } from '../../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadComplete: (files: File[], subject: string) => void;
  onEditDocument?: (file: File) => void;
  initialSubject?: string;
  sections?: ISO9000Section[]; // can be any section array
}

interface UploadedFile {
  id: string;
  file: File;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  progress: number;
  error?: string;
}

export default function UploadModal({
  isOpen,
  onClose,
  onUploadComplete,
  onEditDocument,
  initialSubject,
  sections = [],
}: UploadModalProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadCompleted, setUploadCompleted] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableSubjects = useMemo(() => sections.map(s => s.title), [sections]);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;
    const newFiles: UploadedFile[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      status: 'pending',
      progress: 0,
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFileSelect(e.dataTransfer.files);
  };

  const removeFile = (id: string) => setUploadedFiles(prev => prev.filter(f => f.id !== id));

  const simulateUpload = async (file: UploadedFile): Promise<void> => {
    return new Promise(resolve => {
      const interval = setInterval(() => {
        setUploadedFiles(prev =>
          prev.map(f => {
            if (f.id === file.id) {
              const newProgress = Math.min(f.progress + Math.random() * 30, 100);
              if (newProgress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                  setUploadedFiles(prev2 => prev2.map(pf => (pf.id === file.id ? { ...pf, progress: 100, status: 'completed' } : pf)));
                  resolve();
                }, 500);
              }
              return { ...f, progress: newProgress, status: 'uploading' };
            }
            return f;
          })
        );
      }, 200);
    });
  };

  const handleUpload = async () => {
    if (uploadedFiles.length === 0 || !selectedSubject) return;
    setIsUploading(true);
    const pending = uploadedFiles.filter(f => f.status === 'pending');
    await Promise.all(pending.map(simulateUpload));
    setUploadCompleted(true);
    onUploadComplete(pending.map(f => f.file), selectedSubject);
    setTimeout(() => {
      setUploadedFiles([]);
      setIsUploading(false);
      setUploadCompleted(false);
      setSelectedSubject('');
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => !isUploading && onClose()}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative mx-auto my-8 w-full max-w-4xl bg-white dark:bg-gray-800 rounded-lg shadow-xl"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <h2 className="text-xl font-semibold">Upload Documents</h2>
                <button onClick={onClose} className="glass-button-icon">
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                    required
                  >
                    <option value="">Choose a subject...</option>
                    {availableSubjects.map(subj => (
                      <option key={subj} value={subj}>{subj}</option>
                    ))}
                  </select>
                </div>

                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium mb-2">Drop files here or click to browse</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Support for images, PDFs, documents, etc.</p>
                  <button onClick={() => fileInputRef.current?.click()} className="glass-button">
                    <Plus className="w-4 h-4" /> Select Files
                  </button>
                  <input ref={fileInputRef} type="file" multiple onChange={(e) => handleFileSelect(e.target.files)} className="hidden" />
                </div>

                {uploadCompleted && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <div>
                        <h4 className="text-sm font-medium text-green-800">Upload Completed!</h4>
                        <p className="text-sm text-green-600">You can now edit document details.</p>
                      </div>
                    </div>
                  </div>
                )}

                {uploadedFiles.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-sm font-medium mb-3">Selected Files ({uploadedFiles.length})</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {uploadedFiles.map(file => (
                        <div key={file.id} className="flex items-center space-x-3 p-3 glass-panel rounded-lg">
                          <FileText className="w-5 h-5 text-gray-500" />
                          <div className="flex-1">
                            <p className="text-sm font-medium truncate">{file.file.name}</p>
                            <p className="text-xs text-gray-500">{(file.file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                          {file.status === 'uploading' && (
                            <div className="flex-1 max-w-32">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${file.progress}%` }} />
                              </div>
                              <p className="text-xs text-gray-500">{Math.round(file.progress)}%</p>
                            </div>
                          )}
                          {file.status === 'completed' && (
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-5 h-5 text-green-500" />
                              {onEditDocument && (
                                <button onClick={() => onEditDocument(file.file)} className="text-primary-600 hover:text-primary-800">
                                  <Edit className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          )}
                          {file.status === 'pending' && (
                            <button onClick={() => removeFile(file.id)} className="text-gray-400 hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 dark:border-gray-700">
                <button onClick={onClose} className="glass-button-secondary">Cancel</button>
                {!uploadCompleted && (
                  <button
                    onClick={handleUpload}
                    disabled={uploadedFiles.length === 0 || isUploading || !selectedSubject}
                    className="glass-button disabled:opacity-50"
                  >
                    {isUploading ? 'Uploading...' : `Upload ${uploadedFiles.length} File${uploadedFiles.length !== 1 ? 's' : ''}`}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}