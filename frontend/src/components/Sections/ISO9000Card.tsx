import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { Document } from '../../types';

// Map of icon names to Lucide components
import * as Icons from 'lucide-react';

interface ISO9000Section {
  id: string;
  title: string;
  color: string;
  icon: string;          // now a string (icon name)
  documents: Document[];
}

interface ISO9000CardProps {
  section: ISO9000Section;
  onShowAll: () => void;
  onDocumentClick: (document: Document) => void;
  onUpload?: (sectionTitle: string) => void;
  onCardClick?: (sectionTitle: string) => void;
}

export default function ISO9000Card({
  section,
  onShowAll,
  onDocumentClick,
  onUpload,
  onCardClick,
}: ISO9000CardProps) {
  const displayedDocuments = section.documents.slice(0, 5);
  const bgImage = '/bg_folder_01.png'; // You can use a dynamic image based on id

  const handleCardClick = () => onCardClick?.(section.title);

  // Get the actual icon component from the name
  const IconComponent = (Icons as any)[section.icon] || Icons.FileText;

  return (
    <motion.div
      className="relative flex flex-col w-full h-96 rounded-2xl border shadow-lg transition-all duration-300 cursor-pointer group hover:shadow-xl"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#d3edf5',
      }}
      whileHover={{ scale: 1.02, y: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleCardClick}
    >
      <div className="flex justify-between items-start p-6 pb-0">
        <div className="flex items-center space-x-3">
          <div
            className="w-10 h-10 rounded-lg shadow-sm flex items-center justify-center"
            style={{ backgroundColor: section.color }}
          >
            <IconComponent className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">{section.title}</h3>
            {/* <button onClick={onShowAll} className="text-xs text-primary-600 hover:text-primary-700">{section.documents.length} documents</button> */}
          </div>
        </div>
        {onUpload && (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onUpload(section.title);
            }}
            className="opacity-0 group-hover:opacity-100 glass-button-icon"
            whileHover={{ scale: 1.05 }}
          >
            <Upload className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      <div className="flex-1 px-6 mb-2">
        {displayedDocuments.map((doc, idx) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="cursor-pointer group"
            onClick={(e) => {
              e.stopPropagation();
              onDocumentClick(doc);
            }}
          >
            <div className="p-2 mb-2 rounded-lg hover:bg-white/60 dark:hover:bg-black/60">
              <p className="text-sm font-medium text-gray-800 truncate hover:text-primary-600">
                {doc.title}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {section.documents.length > 5 && (
        <div className="px-6 pt-3 pb-4 mt-auto flex justify-end">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onShowAll();
            }}
            className="px-3 py-2 text-white rounded-full bg-primary-500 hover:bg-primary-100 hover:text-primary-500 transition"
          >
            <span className="text-xs font-medium">See More</span>
          </button>
        </div>
      )}
    </motion.div>
  );
}