import React from 'react';
import { CheckCircleIcon, CircleIcon } from 'lucide-react';
interface ProgressTrackerProps {
  steps: {
    id: string;
    label: string;
    completed: boolean;
  }[];
}
export function ProgressTracker({
  steps
}: ProgressTrackerProps) {
  const completedCount = steps.filter(step => step.completed).length;
  const progress = completedCount / steps.length * 100;
  return <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900">Crypto Journey</h3>
        <span className="text-sm font-semibold text-teal-600">
          {completedCount}/{steps.length}
        </span>
      </div>
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
        <div className="bg-gradient-to-r from-teal-600 to-teal-500 h-3 rounded-full transition-all duration-500" style={{
        width: `${progress}%`
      }} />
      </div>
      {/* Steps */}
      <div className="space-y-3">
        {steps.map(step => <div key={step.id} className="flex items-center">
            {step.completed ? <CheckCircleIcon className="w-5 h-5 text-teal-600 mr-3 flex-shrink-0" /> : <CircleIcon className="w-5 h-5 text-gray-300 mr-3 flex-shrink-0" />}
            <span className={`text-sm ${step.completed ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
              {step.label}
            </span>
          </div>)}
      </div>
    </div>;
}