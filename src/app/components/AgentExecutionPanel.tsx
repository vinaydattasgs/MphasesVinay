import { useState, useEffect, useRef } from 'react';
import { Terminal, CheckCircle, XCircle, AlertCircle, Info, RotateCcw, Maximize2 } from 'lucide-react';
import { AgentTask, LogEntry } from '../types';

interface AgentExecutionPanelProps {
  task: AgentTask | null;
  onRetry: () => void;
  onShowDetails: () => void;
}

export function AgentExecutionPanel({ task, onRetry, onShowDetails }: AgentExecutionPanelProps) {
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [task?.logs]);

  if (!task) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-500">
          <Terminal className="w-12 h-12 mx-auto mb-3 text-gray-400" />
          <p>Select a repository and run an agent task to see execution logs</p>
        </div>
      </div>
    );
  }

  const getStatusIcon = () => {
    switch (task.status) {
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'running':
        return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failure':
        return <XCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = () => {
    switch (task.status) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'running':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'success':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'failure':
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  const getLogIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'info':
        return <Info className="w-4 h-4 text-blue-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className={`p-4 border-b border-2 ${getStatusColor()}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-medium capitalize">{task.status}</span>
          </div>
          <div className="flex items-center gap-2">
            {(task.status === 'success' || task.status === 'failure') && (
              <>
                <button
                  onClick={onShowDetails}
                  className="px-3 py-1 text-sm border border-current rounded hover:bg-white/50 transition-colors inline-flex items-center gap-1"
                >
                  <Maximize2 className="w-3 h-3" />
                  Details
                </button>
                <button
                  onClick={onRetry}
                  className="px-3 py-1 text-sm border border-current rounded hover:bg-white/50 transition-colors inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Retry
                </button>
              </>
            )}
          </div>
        </div>
        <div className="text-sm">
          Started: {new Date(task.startTime).toLocaleTimeString()}
          {task.endTime && ` • Duration: ${Math.round((new Date(task.endTime).getTime() - new Date(task.startTime).getTime()) / 1000)}s`}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-900 p-4 font-mono text-sm">
        {task.logs.map((log, index) => (
          <div key={index} className="flex items-start gap-3 mb-2 text-gray-100">
            <span className="text-gray-500 text-xs mt-1">{new Date(log.timestamp).toLocaleTimeString()}</span>
            {getLogIcon(log.level)}
            <span className="flex-1">{log.message}</span>
          </div>
        ))}
        <div ref={logsEndRef} />
      </div>
    </div>
  );
}
