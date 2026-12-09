import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { MOTION_EASE } from '../config';

/**
 * Semi-transparent speaker-notes drawer at the bottom of Presenter Mode (press N).
 */
export function NotesPanel({ open, note, onClose }) {
  return (
    <AnimatePresence>
      {open && note && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: MOTION_EASE }}
          aria-label="Speaker notes"
          className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-3xl z-50 rounded-2xl bg-navy-950/95 border border-white/20 backdrop-blur-lg p-4 sm:p-5 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amberBrand-400">
              <FileText className="w-4 h-4" />
              <span>
                Slide {note.slideNumber} Notes — {note.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close speaker notes"
              className="p-1 rounded-lg text-navy-soft hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-white/95">
            {note.script}
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
