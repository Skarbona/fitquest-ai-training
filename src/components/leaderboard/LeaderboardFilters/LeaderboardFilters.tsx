'use client';

import { useState } from 'react';

interface LeaderboardFiltersProps {
  onFilterChange: (period: string, scope: string) => void;
}

export function LeaderboardFilters({ onFilterChange }: LeaderboardFiltersProps) {
  const [period, setPeriod] = useState('weekly');
  const [scope, setScope] = useState('global');

  const handlePeriodChange = (newPeriod: string) => {
    setPeriod(newPeriod);
    onFilterChange(newPeriod, scope);
  };

  const handleScopeChange = (newScope: string) => {
    setScope(newScope);
    onFilterChange(period, newScope);
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time Period
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => handlePeriodChange('daily')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                period === 'daily'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => handlePeriodChange('weekly')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                period === 'weekly'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => handlePeriodChange('monthly')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                period === 'monthly'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => handlePeriodChange('alltime')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                period === 'alltime'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Time
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Scope
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => handleScopeChange('global')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                scope === 'global'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🌍 Global
            </button>
            <button
              onClick={() => handleScopeChange('friends')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                scope === 'friends'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              👥 Friends
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

