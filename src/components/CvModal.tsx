import { Download, ExternalLink, FileText, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { personalData } from '../data';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!open) return;

    setZoom(100);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/85 backdrop-blur-md p-2 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden rounded-3xl bg-[#1C2541] shadow-[0_24px_80px_rgba(0,0,0,0.65)] border border-[#5BC0BE]/40"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-7 py-3.5 bg-[#0B132B] text-[#E6F1F5] border-b border-[#3A506B]/60 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-[#5BC0BE] shrink-0" aria-hidden="true" />
            <h2
              id="cv-modal-title"
              className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#E6F1F5] font-semibold truncate"
            >
              {personalData.name} — CV
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Zoom controls */}
            <div className="hidden sm:flex items-center gap-1 rounded-full border border-[#3A506B] bg-[#1C2541] px-2 py-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(70, z - 15))}
                aria-label="Zoom out"
                className="p-1 text-[#E6F1F5]/80 hover:text-[#5BC0BE] transition-colors cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="text-xs tabular-nums text-[#E6F1F5]/85 min-w-[3.25rem] text-center">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(160, z + 15))}
                aria-label="Zoom in"
                className="p-1 text-[#E6F1F5]/80 hover:text-[#5BC0BE] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <a
              href={personalData.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5BC0BE] bg-[#1C2541] text-[#E6F1F5] font-medium uppercase tracking-wider text-xs px-3.5 py-2 transition-colors duration-200 hover:bg-[#5BC0BE]/20 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#5BC0BE]" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={personalData.cvUrl}
              download="Ramez_Hamdi_Saeed_iOS_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#5BC0BE] text-[#0B132B] font-semibold uppercase tracking-wider text-xs px-3.5 py-2 transition-opacity duration-200 hover:opacity-90 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV viewer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#3A506B] text-[#E6F1F5] hover:border-[#5BC0BE] hover:text-[#5BC0BE] transition-colors duration-200 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Rendered CV pages (works in all browsers & iframes with zero PDF plugin blocking) */}
        <div className="flex-1 overflow-auto bg-[#141D36] px-3 sm:px-8 py-5 sm:py-8">
          <div
            className="mx-auto flex flex-col items-center gap-6 transition-[width] duration-200"
            style={{ width: `${zoom}%`, maxWidth: zoom <= 100 ? '820px' : 'none' }}
          >
            {personalData.cvPages.map((pageSrc, index) => (
              <figure key={pageSrc} className="w-full flex flex-col items-center gap-2">
                <img
                  src={pageSrc}
                  alt={`${personalData.name} CV — Page ${index + 1} of ${personalData.cvPages.length}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto rounded-lg bg-white shadow-[0_12px_40px_rgba(4,9,22,0.55)] border border-[#3A506B]/30 block"
                />
                <figcaption className="text-[11px] uppercase tracking-[0.2em] text-[#E6F1F5]/55 tabular-nums">
                  Page {index + 1} / {personalData.cvPages.length}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
