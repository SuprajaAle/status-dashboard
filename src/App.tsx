import { useState, useMemo } from 'react';
import { Filter, Database, BarChart3, TrendingUp } from 'lucide-react';
import { FilterDropdown } from './components/FilterDropdown';
import { DataCard } from './components/DataCard';
import { PieChart } from './components/PieChart';
import teamData from './data/teamData.json';

interface TeamRecord {
  FE_Team: string;
  Sub_Team: string;
  Status_with_upstream: string;
  Details: string;
  Follow_up: string;
  Risk_Status: string;
  Dependent_on: string;
}

function App() {
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedSubTeam, setSelectedSubTeam] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const mainTeams = useMemo(() => {
    const teams = [...new Set(teamData.map((item: TeamRecord) => item.FE_Team))];
    return teams.sort();
  }, []);

  const subTeams = useMemo(() => {
    if (!selectedTeam) return [];
    const teams = teamData
      .filter((item: TeamRecord) => item.FE_Team === selectedTeam)
      .map((item: TeamRecord) => item.Sub_Team);
    return [...new Set(teams)].sort();
  }, [selectedTeam]);

  const statuses = useMemo(() => {
    const allStatuses = [...new Set(teamData.map((item: TeamRecord) => item.Status_with_upstream))];
    return allStatuses.sort();
  }, []);

  const filteredData = useMemo(() => {
    let data = [...teamData];

    if (selectedTeam) {
      data = data.filter((item: TeamRecord) => item.FE_Team === selectedTeam);
    }

    if (selectedSubTeam) {
      data = data.filter((item: TeamRecord) => item.Sub_Team === selectedSubTeam);
    }

    if (selectedStatus) {
      data = data.filter((item: TeamRecord) => item.Status_with_upstream === selectedStatus);
    }

    return data;
  }, [selectedTeam, selectedSubTeam, selectedStatus]);

  const statistics = useMemo(() => {
    const completed = filteredData.filter(
      (item: TeamRecord) => item.Status_with_upstream.toLowerCase() === 'completed'
    ).length;
    const inProgress = filteredData.filter(
      (item: TeamRecord) => item.Status_with_upstream.toLowerCase() === 'in progress'
    ).length;

    return { completed, inProgress, total: filteredData.length };
  }, [filteredData]);

  const handleTeamChange = (team: string) => {
    setSelectedTeam(team);
    setSelectedSubTeam('');
    setSelectedStatus('');
  };

  const handleSubTeamChange = (subTeam: string) => {
    setSelectedSubTeam(subTeam);
    setSelectedStatus('');
  };

  const hasActiveFilters = selectedTeam || selectedSubTeam || selectedStatus;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 sm:py-12 max-w-7xl">
        <header className="mb-8 sm:mb-12 animate-fadeIn">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-md">
              <Database className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Team Status Dashboard
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Real-time project tracking and analytics
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 sm:p-8 animate-slideUp">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FilterDropdown
                  label="Main Team"
                  options={mainTeams}
                  value={selectedTeam}
                  onChange={handleTeamChange}
                  placeholder="Select main team"
                />

                <FilterDropdown
                  label="Sub Team"
                  options={subTeams}
                  value={selectedSubTeam}
                  onChange={handleSubTeamChange}
                  placeholder="Select sub team"
                  disabled={!selectedTeam}
                />

                <FilterDropdown
                  label="Status"
                  options={statuses}
                  value={selectedStatus}
                  onChange={setSelectedStatus}
                  placeholder="Select status"
                  disabled={false}
                />
              </div>

              {hasActiveFilters && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold text-gray-900">{filteredData.length}</span> result
                      {filteredData.length !== 1 ? 's' : ''} found
                    </p>
                    <button
                      onClick={() => {
                        setSelectedTeam('');
                        setSelectedSubTeam('');
                        setSelectedStatus('');
                      }}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 animate-slideUp">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Analytics</h2>
            </div>

            {hasActiveFilters && filteredData.length > 0 ? (
              <div>
                <PieChart completed={statistics.completed} inProgress={statistics.inProgress} />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600">
                  Select filters to view analytics
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {filteredData.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-2 animate-fadeIn">
                <h3 className="text-lg font-bold text-gray-900">Project Details</h3>
                <span className="text-sm text-gray-600">
                  Showing {filteredData.length} {filteredData.length === 1 ? 'project' : 'projects'}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredData.map((record: TeamRecord, index: number) => (
                  <DataCard
                    key={`${record.FE_Team}-${record.Sub_Team}-${index}`}
                    subTeam={record.Sub_Team}
                    status={record.Status_with_upstream}
                    details={record.Details}
                    followUp={record.Follow_up}
                    riskStatus={record.Risk_Status}
                    dependentOn={record.Dependent_on}
                  />
                ))}
              </div>
            </>
          ) : hasActiveFilters ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center animate-fadeIn">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Database className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600 mb-4">No data matches your current filter selection</p>
              <button
                onClick={() => {
                  setSelectedTeam('');
                  setSelectedSubTeam('');
                  setSelectedStatus('');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center animate-fadeIn">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 mb-4">
                <Filter className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Welcome to Team Status Dashboard
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Select one or more filters above to view and analyze project data. You can filter by
                main team, sub team, or status independently.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
