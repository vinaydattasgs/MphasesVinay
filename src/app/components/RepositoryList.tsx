import { Search, GitBranch, Star, GitFork, Lock } from 'lucide-react';
import { Repository } from '../types';

interface RepositoryListProps {
  repositories: Repository[];
  selectedRepo: Repository | null;
  onSelectRepo: (repo: Repository) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  languageFilter: string;
  onLanguageFilterChange: (language: string) => void;
}

export function RepositoryList({
  repositories,
  selectedRepo,
  onSelectRepo,
  searchQuery,
  onSearchChange,
  languageFilter,
  onLanguageFilterChange,
}: RepositoryListProps) {
  const languages = Array.from(new Set(repositories.map((r) => r.language)));

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h2 className="mb-4 font-semibold flex items-center gap-2">
          <GitBranch className="w-5 h-5" />
          Repositories
        </h2>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search repositories..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={languageFilter}
          onChange={(e) => onLanguageFilterChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 overflow-y-auto">
        {repositories.map((repo) => (
          <button
            key={repo.id}
            onClick={() => onSelectRepo(repo)}
            className={`w-full p-4 text-left border-b border-gray-200 hover:bg-gray-50 transition-colors ${
              selectedRepo?.id === repo.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium truncate txt-cpt">{repo.name}</span>
                  {repo.isPrivate && <Lock className="w-3 h-3 text-gray-400 flex-shrink-0" />}
                </div>
                <p className="text-sm text-gray-500 mb-2 line-clamp-2">{repo.description}</p>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {repo.language}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
