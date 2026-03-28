import React, { useState, useRef, useEffect } from 'react';
import { Search, FileText, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Document } from '../../types';

interface SearchBarProps {
  onSearch: (query: string, filters: any) => void;
  onShowAllResults: (query: string) => void;
  onDocumentClick: (document: Document) => void;
  placeholder?: string;
  documents?: Document[];
  className?: string;
}

export default function SearchBar({
  onSearch,
  onShowAllResults,
  onDocumentClick,
  placeholder = "Search",
  documents = [],
  className = ""
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredDocuments = query.trim()
    ? documents.filter(doc =>
        doc.title.toLowerCase().includes(query.toLowerCase()) ||
        doc.department.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.trim()) {
      onShowAllResults(query);
      setShowDropdown(false);
    }
    if (e.key === 'Escape') setShowDropdown(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setShowDropdown(value.trim().length > 0);
    onSearch(value, {}); // pass filters as needed
  };

  const handleDocumentClick = (doc: Document) => {
    onDocumentClick(doc);
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 w-4 h-4 text-gray-400 transform -translate-y-1/2" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && setShowDropdown(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <AnimatePresence>
        {showDropdown && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 z-50 mt-2 max-h-96 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg overflow-y-auto"
          >
            {filteredDocuments.length > 0 ? (
              <>
                <div className="p-2">
                  {filteredDocuments.map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => handleDocumentClick(doc)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{doc.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{doc.department}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="p-2 border-t border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => {
                      onShowAllResults(query);
                      setShowDropdown(false);
                    }}
                    className="flex items-center justify-between w-full px-3 py-2 text-sm text-primary-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                  >
                    <span>Show all results for "{query}"</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                No documents found for "{query}"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}