import { X, CheckCircle, XCircle } from 'lucide-react';
import { AgentTask } from '../types';

interface TaskDetailsModalProps {
  task: AgentTask;
  onClose: () => void;
}

export function TaskDetailsModal({ task, onClose }: TaskDetailsModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="font-semibold">Task Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Status</label>
              <div className="flex items-center gap-2">
                {task.status === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
                <span className="font-medium capitalize">{task.status}</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-1">Task ID</label>
              <code className="block p-2 bg-gray-100 rounded text-sm">{task.id}</code>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-1">Repository ID</label>
              <code className="block p-2 bg-gray-100 rounded text-sm">{task.repositoryId}</code>
            </div>

            <div>
              <label className="text-sm text-gray-600 block mb-1">Start Time</label>
              <div className="p-2 bg-gray-100 rounded text-sm">
                {new Date(task.startTime).toLocaleString()}
              </div>
            </div>

            {task.endTime && (
              <div>
                <label className="text-sm text-gray-600 block mb-1">End Time</label>
                <div className="p-2 bg-gray-100 rounded text-sm">
                  {new Date(task.endTime).toLocaleString()}
                </div>
              </div>
            )}

            {task.result && (
              <div>
                <label className="text-sm text-gray-600 block mb-1">Result</label>
                <div className="p-3 bg-green-50 border border-green-200 rounded text-sm">
                  {task.result}
                </div>
              </div>
            )}

            {task.error && (
              <div>
                <label className="text-sm text-gray-600 block mb-1">Error</label>
                <div className="p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                  {task.error}
                </div>
              </div>
            )}

            <div>
              <label className="text-sm text-gray-600 block mb-2">Logs ({task.logs.length})</label>
              <div className="bg-gray-900 rounded p-4 max-h-64 overflow-y-auto">
                {task.logs.map((log, index) => (
                  <div key={index} className="text-gray-100 text-sm mb-1 font-mono">
                    <span className="text-gray-500">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                    {log.message}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-primary-my text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
