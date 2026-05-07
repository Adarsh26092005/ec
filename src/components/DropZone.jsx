import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X } from 'lucide-react';

export default function DropZone({ files, setFiles, multiple = false }) {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: { 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] },
        multiple,
        onDrop: (accepted) => {
            if (multiple) setFiles(prev => [...prev, ...accepted]);
            else setFiles(accepted.slice(0, 1));
        }
    });

    const removeFile = (index) => setFiles(prev => prev.filter((_, i) => i !== index));

    return (
        <div>
            <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${isDragActive
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30'
                    : 'border-slate-200 dark:border-slate-600 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800/50'
                    }`}
            >
                <input {...getInputProps()} />
                <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${isDragActive ? 'bg-indigo-100 dark:bg-indigo-900' : 'bg-slate-100 dark:bg-slate-700'
                    }`}>
                    <Upload className={`w-7 h-7 ${isDragActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                </div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {isDragActive ? 'Drop your files here!' : `Drop your .docx file${multiple ? 's' : ''} here`}
                </p>
                <p className="text-xs text-slate-400 mb-4">or click to browse</p>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                    <span className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-300 px-3 py-1 rounded-full">.docx only</span>
                    <span className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-300 px-3 py-1 rounded-full">Max 50MB</span>
                    {multiple && <span className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-300 px-3 py-1 rounded-full">Up to 10 files</span>}
                </div>
            </div>

            {files.length > 0 && (
                <div className="mt-3 flex flex-col gap-2">
                    {files.map((file, i) => (
                        <div key={i} className="flex items-center gap-3 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-xl px-4 py-3">
                            <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center flex-shrink-0">
                                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 flex-1 truncate">{file.name}</span>
                            <span className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</span>
                            <button onClick={() => removeFile(i)} className="text-slate-300 hover:text-red-500 transition p-1">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}