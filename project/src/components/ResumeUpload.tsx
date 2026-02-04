import { useState } from 'react';
import { Upload, File, Trash2, Download } from 'lucide-react';

interface ResumeUploadProps {
  onUpload: (file: File) => Promise<void>;
  onDelete?: () => Promise<void>;
  onDownload?: () => Promise<void>;
  resume?: {
    filename: string;
    originalName: string;
    size: number;
    uploadedAt: string;
  };
  disabled?: boolean;
}

export default function ResumeUpload({
  onUpload,
  onDelete,
  onDownload,
  resume,
  disabled = false,
}: ResumeUploadProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    setError('');

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Only PDF and Word documents are allowed');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setLoading(true);
    try {
      await onUpload(file);
    } catch (err: any) {
      setError(err.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">Resume/Document</label>

      {!resume ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition ${
            dragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <input
            type="file"
            id="resume-upload"
            onChange={handleFileInput}
            accept=".pdf,.doc,.docx"
            disabled={disabled || loading}
            className="hidden"
          />

          <label htmlFor="resume-upload" className="cursor-pointer block">
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-2" />
            <p className="text-sm font-medium text-gray-900">
              Drag and drop your resume here, or click to select
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Supported formats: PDF, DOC, DOCX (Max 5MB)
            </p>
          </label>

          {error && (
            <div className="mt-4 text-sm text-red-600">{error}</div>
          )}

          {loading && (
            <div className="mt-4">
              <div className="inline-block animate-spin">
                <div className="h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full" />
              </div>
              <p className="text-sm text-blue-600 mt-2">Uploading...</p>
            </div>
          )}
        </div>
      ) : (
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <File className="h-6 w-6 text-blue-600" />
              <div className="text-left">
                <p className="font-medium text-gray-900">{resume.originalName}</p>
                <p className="text-sm text-gray-500">
                  {formatFileSize(resume.size)} • Uploaded{' '}
                  {new Date(resume.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              {onDownload && (
                <button
                  onClick={onDownload}
                  disabled={disabled || loading}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded disabled:text-gray-400"
                  title="Download resume"
                >
                  <Download className="h-5 w-5" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={onDelete}
                  disabled={disabled || loading}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded disabled:text-gray-400"
                  title="Delete resume"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {resume && (
        <label htmlFor="resume-upload-new" className="block">
          <button
            type="button"
            onClick={() => document.getElementById('resume-upload-new')?.click()}
            disabled={disabled || loading}
            className="text-sm text-blue-600 hover:text-blue-500 disabled:text-gray-400"
          >
            Replace file
          </button>
          <input
            type="file"
            id="resume-upload-new"
            onChange={handleFileInput}
            accept=".pdf,.doc,.docx"
            disabled={disabled || loading}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}
