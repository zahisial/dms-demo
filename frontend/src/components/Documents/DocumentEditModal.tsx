import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, FileText, Tag, Plus, Trash2, Search } from 'lucide-react';
import { Document, User } from '../../types';

interface DocumentEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: Document | null;
  onSave: (updatedDocument: Document) => void;
  users?: User[]; // 👈 Add this prop – receive real users from parent
}

export default function DocumentEditModal({
  isOpen,
  onClose,
  document,
  onSave,
  users = [], // default to empty array
}: DocumentEditModalProps) {
  const [editedDoc, setEditedDoc] = useState<Document | null>(null);
  const [newTag, setNewTag] = useState('');
  const [approverSearch, setApproverSearch] = useState('');
  const [showApproverDropdown, setShowApproverDropdown] = useState(false);

  React.useEffect(() => {
    if (document && isOpen) setEditedDoc({ ...document });
  }, [document, isOpen]);

  if (!editedDoc) return null;

  const handleSave = () => onSave(editedDoc);
  const handleInputChange = (field: keyof Document, value: any) =>
    setEditedDoc(prev => (prev ? { ...prev, [field]: value } : null));

  const handleAddTag = () => {
    if (newTag.trim() && !editedDoc.tags.includes(newTag.trim())) {
      setEditedDoc(prev =>
        prev ? { ...prev, tags: [...prev.tags, newTag.trim()] } : null
      );
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) =>
    setEditedDoc(prev =>
      prev ? { ...prev, tags: prev.tags.filter(t => t !== tag) } : null
    );

  // Use the users prop instead of mockUsers
  const filteredApprovers = users.filter(u =>
    u.name.toLowerCase().includes(approverSearch.toLowerCase())
  );

  const handleSelectApprover = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setEditedDoc(prev =>
        prev
          ? {
              ...prev,
              approver: {
                id: user.id,
                name: user.name,
                title: user.role, // assuming User has a role property
                email: user.email,
              },
            }
          : null
      );
    }
    setApproverSearch('');
    setShowApproverDropdown(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div className="flex items-center space-x-3">
                <FileText className="w-8 h-8 text-gray-500" />
                <div>
                  <h2 className="text-xl font-semibold">Edit Document</h2>
                  <p className="text-sm text-gray-500">
                    {editedDoc.fileType} • {editedDoc.fileSize}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={handleSave} className="glass-button-primary">
                  <Save className="w-4 h-4" /> Save
                </button>
                <button onClick={onClose} className="glass-button-icon">
                  <X className="w-5 h-5 text-red-500" />
                </button>
              </div>
            </div>

            {/* Form fields */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={editedDoc.title}
                  onChange={e => handleInputChange('title', e.target.value)}
                  className="glass-input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  value={editedDoc.description || ''}
                  onChange={e => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="glass-input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tags</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={e => setNewTag(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && handleAddTag()}
                    className="glass-input flex-1"
                    placeholder="Add tag"
                  />
                  <button onClick={handleAddTag} className="glass-button-icon">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {editedDoc.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary-100 text-gray-800"
                    >
                      <Tag className="w-3 h-3 mr-1" /> {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-1 hover:text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <select
                  value={editedDoc.department}
                  onChange={e => handleInputChange('department', e.target.value)}
                  className="glass-select w-full"
                >
                  <option value="Human Resources">Human Resources</option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Finance">Finance</option>
                  <option value="Legal">Legal</option>
                  <option value="Operations">Operations</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Security Level
                </label>
                <select
                  value={editedDoc.securityLevel || 'Public'}
                  onChange={e => handleInputChange('securityLevel', e.target.value)}
                  className="glass-select w-full"
                >
                  <option value="Public">Public</option>
                  <option value="Restricted">Restricted</option>
                  <option value="Confidential">Confidential</option>
                  <option value="Top Secret">Top Secret</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Approver</label>
                {editedDoc.approver ? (
                  <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <img
                        src={editedDoc.approver.avatar}
                        alt=""
                        className="w-8 h-8 rounded-full"
                        onError={e => (e.currentTarget.style.display = 'none')}
                      />
                      <div>
                        <p className="text-sm font-medium">
                          {editedDoc.approver.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {editedDoc.approver.title}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setEditedDoc(prev =>
                          prev ? { ...prev, approver: undefined } : null
                        )
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={approverSearch}
                      onChange={e => {
                        setApproverSearch(e.target.value);
                        setShowApproverDropdown(e.target.value.length > 0);
                      }}
                      onFocus={() =>
                        setShowApproverDropdown(approverSearch.length > 0)
                      }
                      className="glass-input pl-10 w-full"
                      placeholder="Search for approver..."
                    />
                    <AnimatePresence>
                      {showApproverDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto"
                        >
                          {filteredApprovers.map(u => (
                            <button
                              key={u.id}
                              onClick={() => handleSelectApprover(u.id)}
                              className="flex items-center space-x-3 w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <img
                                src={u.avatar}
                                alt=""
                                className="w-8 h-8 rounded-full"
                              />
                              <div className="flex-1 text-left">
                                <p className="text-sm font-medium">{u.name}</p>
                                <p className="text-xs text-gray-500">{u.role}</p>
                              </div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}