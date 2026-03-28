import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Palette, FileText, Folder, Users, Settings, Shield } from 'lucide-react';

interface NewCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (card: { title: string; color: string; icon: string }) => void;
}

const colorOptions = ['#0AACCC', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'];
const iconOptions = [
  { name: 'FileText', component: FileText, label: 'Document' },
  { name: 'Folder', component: Folder, label: 'Folder' },
  { name: 'Users', component: Users, label: 'Team' },
  { name: 'Settings', component: Settings, label: 'Settings' },
  { name: 'Shield', component: Shield, label: 'Security' },
];

export default function NewSubjectModal({ isOpen, onClose, onAdd }: NewCardModalProps) {
  const [title, setTitle] = useState('');
  const [selectedColor, setSelectedColor] = useState('#0AACCC');
  const [selectedIcon, setSelectedIcon] = useState('FileText');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({ title: title.trim(), color: selectedColor, icon: selectedIcon });
      setTitle('');
      setSelectedColor('#0AACCC');
      setSelectedIcon('FileText');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex justify-center items-center min-h-screen p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={onClose}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                    <Plus className="w-4 h-4 text-primary-600" />
                  </div>
                  <h2 className="text-lg font-semibold">Add New Subject</h2>
                </div>
                <button onClick={onClose} className="p-2 rounded-lg glass-button-icon">
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block mb-2 text-sm font-medium">Subject Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter subject title..."
                    className="w-full glass-input"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block mb-3 text-sm font-medium">
                    <Palette className="inline w-4 h-4 mr-1" /> Label Color
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {colorOptions.map(color => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-lg border-2 transition-all ${
                          selectedColor === color ? 'border-gray-400 scale-110' : 'border-gray-200 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block mb-3 text-sm font-medium">Subject Icon</label>
                  <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border">
                    {iconOptions.map(icon => {
                      const IconComp = icon.component;
                      return (
                        <button
                          key={icon.name}
                          type="button"
                          onClick={() => setSelectedIcon(icon.name)}
                          className={`p-2 rounded-lg border-2 flex flex-col items-center ${
                            selectedIcon === icon.name ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 scale-105' : 'border-gray-200'
                          }`}
                        >
                          <IconComp className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                          <span className="text-xs mt-1">{icon.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <button type="button" onClick={onClose} className="glass-button">Cancel</button>
                  <button type="submit" className="glass-button-primary" disabled={!title.trim()}>
                    <Plus className="w-4 h-4" /> Add Subject
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}