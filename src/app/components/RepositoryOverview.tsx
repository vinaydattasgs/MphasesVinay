import { GitBranch, Star, GitFork, Calendar, Lock, Play } from 'lucide-react';
import { Repository } from '../types';

interface RepositoryOverviewProps {
  repository: Repository;
  onRunTask: () => void;
  isTaskRunning: boolean;
}

export function RepositoryOverview({ repository, onRunTask, isTaskRunning }: RepositoryOverviewProps) {
  return (
    <div className="p-6 bg-white border-b border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h2 className="font-semibold txt-cpt">
              <span className='colr-gte'>{repository.owner}</span> / {repository.name}
            </h2>
            {repository.isPrivate && (
              <span className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                <Lock className="w-3 h-3" />
                Private
              </span>
            )}
          </div>
          <p className="text-gray-600">{repository.description}</p>
        </div>
        <button
          onClick={onRunTask}
          disabled={isTaskRunning}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-my text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Play className="w-4 h-4" />
          {isTaskRunning ? 'Running...' : 'Run Agent Task'}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <GitBranch className="w-4 h-4" />
            Language
          </div>
          <div className="font-medium">{repository.language}</div>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <Star className="w-4 h-4" />
            Stars
          </div>
          <div className="font-medium">{repository.stars.toLocaleString()}</div>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <GitFork className="w-4 h-4" />
            Forks
          </div>
          <div className="font-medium">{repository.forks.toLocaleString()}</div>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <Calendar className="w-4 h-4" />
            Updated
          </div>
          <div className="font-medium">{new Date(repository.lastUpdated).toLocaleDateString()}</div>
        </div>
      </div>
    </div>
  );
}
