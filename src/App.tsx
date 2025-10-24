import { useState, useMemo } from 'react';
import { Filter, TrendingUp, BarChart3, Layers } from 'lucide-react';
import { FilterDropdown } from './components/FilterDropdown';
import { DataCard } from './components/DataCard';
import { PieChart } from './components/PieChart';
import teamData from './data/teamData.json';

type TeamRecord = Record<string, string>;

function App() {
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedSubTeam, setSelectedSubTeam] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const mainTeams = useMemo(() => {
    const teams = [...new Set(teamData.map((item: TeamRecord) => item['FE_Team'] || ''))];
    return teams.filter(Boolean).sort();
  }, []);

  const subTeams = useMemo(() => {
    if (!selectedTeam) return [];
    const teams = teamData
      .filter((item: TeamRecord) => item['FE_Team'] === selectedTeam)
      .map((item: TeamRecord) => item['Sub_Team'] || '');
    return [...new Set(teams)].filter(Boolean).sort();
  }, [selectedTeam]);

  const statuses = useMemo(() => {
    const allStatuses = [...new Set(teamData.map((item: TeamRecord) => item['Status_with_upstream'] || ''))];
    return allStatuses.filter(Boolean).sort();
  }, []);

  const filteredData = useMemo(() => {
    let data = [...teamData];

    if (selectedTeam) {
      data = data.filter((item: TeamRecord) => item['FE_Team'] === selectedTeam);
    }

    if (selectedSubTeam) {
      data = data.filter((item: TeamRecord) => item['Sub_Team'] === selectedSubTeam);
    }

    if (selectedStatus) {
      data = data.filter((item: TeamRecord) => item['Status_with_upstream'] === selectedStatus);
    }

    return data;
  }, [selectedTeam, selectedSubTeam, selectedStatus]);

  const statistics = useMemo(() => {
    const completed = filteredData.filter(
      (item: TeamRecord) => (item['Status_with_upstream'] || '').toLowerCase() === 'completed'
    ).length;
    const inProgress = filteredData.filter(
      (item: TeamRecord) => (item['Status_with_upstream'] || '').toLowerCase() === 'in progress'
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
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-8 sm:py-10 max-w-[1400px]">
        <header className="mb-10 animate-fadeIn">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-slate-900 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-[32px] font-normal text-slate-900 tracking-tight">
              Modernization Dashboard
            </h1>
          </div>
          <p className="text-slate-600 text-[15px] font-normal ml-[52px]">
            Track progress and status across all teams
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-slate-50 rounded-xl p-6 animate-slideUp">
              <div className="flex items-center gap-2 mb-5">
                <Filter className="w-[18px] h-[18px] text-slate-700" />
                <h2 className="text-[15px] font-medium text-slate-900">Filters</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                <div className="mt-5 pt-5 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] text-slate-600">
                      <span className="font-medium text-slate-900">{filteredData.length}</span> result
                      {filteredData.length !== 1 ? 's' : ''} found
                    </p>
                    <button
                      onClick={() => {
                        setSelectedTeam('');
                        setSelectedSubTeam('');
                        setSelectedStatus('');
                      }}
                      className="text-[13px] text-slate-700 hover:text-slate-900 font-medium transition-colors"
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 animate-slideUp">
            <div className="flex items-center gap-2 mb-5">
              <BarChart3 className="w-[18px] h-[18px] text-slate-700" />
              <h2 className="text-[15px] font-medium text-slate-900">Analytics</h2>
            </div>

            {hasActiveFilters && filteredData.length > 0 ? (
              <div>
                <PieChart completed={statistics.completed} inProgress={statistics.inProgress} />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center mb-3">
                  <TrendingUp className="w-7 h-7 text-slate-500" />
                </div>
                <p className="text-[13px] text-slate-600">
                  Select filters to view analytics
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {filteredData.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-3 animate-fadeIn">
                <h3 className="text-[15px] font-medium text-slate-900">Details</h3>
                <span className="text-[13px] text-slate-600">
                  {filteredData.length} {filteredData.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredData.map((record: TeamRecord, index: number) => (
                  <DataCard
                    key={`${record['FE_Team']}-${record['Sub_Team']}-${index}`}
                    record={record}
                  />
                ))}
              </div>
            </>
          ) : hasActiveFilters ? (
            <div className="bg-slate-50 rounded-xl p-12 text-center animate-fadeIn">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-slate-200 mb-3">
                <Filter className="w-7 h-7 text-slate-500" />
              </div>
              <h3 className="text-[15px] font-medium text-slate-900 mb-2">No results found</h3>
              <p className="text-[13px] text-slate-600 mb-4">No data matches your current filter selection</p>
              <button
                onClick={() => {
                  setSelectedTeam('');
                  setSelectedSubTeam('');
                  setSelectedStatus('');
                }}
                className="px-4 py-2 bg-slate-900 text-white text-[13px] rounded-lg hover:bg-slate-800 transition-colors font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl p-12 text-center animate-fadeIn">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-slate-200 mb-3">
                <Filter className="w-7 h-7 text-slate-500" />
              </div>
              <h3 className="text-[15px] font-medium text-slate-900 mb-2">
                Welcome to Modernization Dashboard
              </h3>
              <p className="text-[13px] text-slate-600 max-w-md mx-auto">
                Select one or more filters above to view and analyze project data
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
