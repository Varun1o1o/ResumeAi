import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface DropzoneProps {
  onFileSelect: (file: File) => void;
  isAnalyzing: boolean;
}

export function Dropzone({ onFileSelect, isAnalyzing }: DropzoneProps) {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    multiple: false,
    disabled: isAnalyzing
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "relative group cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-500",
          isDragActive ? "border-indigo-500 bg-indigo-500/10 scale-[1.02]" : "border-white/10 hover:border-white/20 bg-white/5",
          isAnalyzing && "pointer-events-none opacity-50"
        )}
      >
        <input {...getInputProps()} />
        
        <div className="p-12 flex flex-col items-center justify-center text-center space-y-6">
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-500/20 blur-2xl rounded-full group-hover:bg-indigo-500/30 transition-all" />
            <div className="relative w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500">
              {isAnalyzing ? (
                <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
              ) : (
                <Upload className="w-10 h-10 text-indigo-400" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-semibold text-white tracking-tight">
              {isAnalyzing ? "Analyzing Resume..." : "Drop your resume here"}
            </h3>
            <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed">
              Support PDF, DOCX, TXT, and Images. AI-powered OCR included.
            </p>
          </div>

          {!isAnalyzing && (
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs font-medium text-slate-300">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              <span>ATS Optimization Ready</span>
            </div>
          )}
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <AnimatePresence>
        {file && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="mt-6 p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white truncate max-w-[200px]">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
