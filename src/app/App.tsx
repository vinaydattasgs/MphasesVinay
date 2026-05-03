import { useState, useMemo } from 'react';
import { RepositoryList } from './components/RepositoryList';
import { RepositoryOverview } from './components/RepositoryOverview';
import { AgentExecutionPanel } from './components/AgentExecutionPanel';
import { TaskDetailsModal } from './components/TaskDetailsModal';
import { mockRepositories, mockLogMessages } from './mockData';
import { Repository, AgentTask, LogEntry } from './types';

export default function App() {
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [currentTask, setCurrentTask] = useState<AgentTask | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const filteredRepositories = useMemo(() => {
    return mockRepositories.filter((repo) => {
      const matchesSearch =
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        repo.owner.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLanguage = !languageFilter || repo.language === languageFilter;

      return matchesSearch && matchesLanguage;
    });
  }, [searchQuery, languageFilter]);

  const simulateAgentTask = () => {
    if (!selectedRepo) return;

    const taskId = `task-${Date.now()}`;
    const task: AgentTask = {
      id: taskId,
      repositoryId: selectedRepo.id,
      status: 'pending',
      startTime: new Date().toISOString(),
      logs: [],
    };

    setCurrentTask(task);

    setTimeout(() => {
      task.status = 'running';
      setCurrentTask({ ...task });

      let logIndex = 0;
      const logInterval = setInterval(() => {
        if (logIndex < mockLogMessages.length) {
          const newLog: LogEntry = {
            timestamp: new Date().toISOString(),
            level: logIndex === mockLogMessages.length - 1 ? 'success' : 'info',
            message: mockLogMessages[logIndex],
          };

          task.logs.push(newLog);
          setCurrentTask({ ...task });
          logIndex++;
        } else {
          clearInterval(logInterval);

          const isSuccess = Math.random() > 0.3;
          task.status = isSuccess ? 'success' : 'failure';
          task.endTime = new Date().toISOString();

          if (isSuccess) {
            task.result = 'Agent task completed successfully. All checks passed.';
          } else {
            task.error = 'Task failed: Code quality threshold not met. Found 3 critical issues.';
            task.logs.push({
              timestamp: new Date().toISOString(),
              level: 'error',
              message: 'Task failed with errors',
            });
          }

          setCurrentTask({ ...task });
        }
      }, 500);
    }, 500);
  };

  const handleRetry = () => {
    simulateAgentTask();
  };

  return (
    <div className="size-full flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="font-semibold">Repository Agent Dashboard</h1>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-96 flex-shrink-0">
          <RepositoryList
            repositories={filteredRepositories}
            selectedRepo={selectedRepo}
            onSelectRepo={setSelectedRepo}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            languageFilter={languageFilter}
            onLanguageFilterChange={setLanguageFilter}
          />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          {selectedRepo ? (
            <>
              <RepositoryOverview
                repository={selectedRepo}
                onRunTask={simulateAgentTask}
                isTaskRunning={currentTask?.status === 'running'}
              />
              <div className="flex-1 overflow-hidden">
                <AgentExecutionPanel
                  task={currentTask}
                  onRetry={handleRetry}
                  onShowDetails={() => setShowDetailsModal(true)}
                />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <p className="mb-2">No repository selected</p>
                <p className="text-sm">Select a repository from the list to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showDetailsModal && currentTask && (
        <TaskDetailsModal
          task={currentTask}
          onClose={() => setShowDetailsModal(false)}
        />
      )}
    </div>
  );
}