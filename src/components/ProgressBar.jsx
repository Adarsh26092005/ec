import { CheckCircle, Circle, Loader } from 'lucide-react';

const STEPS = [
    'Uploading file',
    'Parsing document',
    'AI classifying elements',
    'Applying template',
    'Generating DOCX'
];

export default function ProgressBar({ currentStep, fileName }) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center gap-3 mb-5">
                <Loader className="w-5 h-5 text-green-600 animate-spin" />
                <div>
                    <p className="font-semibold text-gray-800 dark:text-white text-sm">Processing...</p>
                    <p className="text-xs text-gray-400 truncate max-w-xs">{fileName}</p>
                </div>
            </div>

            <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 mb-5">
                <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
                />
            </div>

            <div className="flex flex-col gap-2">
                {STEPS.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                        {i < currentStep ? (
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        ) : i === currentStep ? (
                            <Loader className="w-4 h-4 text-green-500 animate-spin flex-shrink-0" />
                        ) : (
                            <Circle className="w-4 h-4 text-gray-300 dark:text-gray-600 flex-shrink-0" />
                        )}
                        <span className={`text-sm ${i < currentStep
                                ? 'text-green-600 dark:text-green-400 font-medium'
                                : i === currentStep
                                    ? 'text-gray-800 dark:text-white font-semibold'
                                    : 'text-gray-400 dark:text-gray-500'
                            }`}>
                            {step}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}