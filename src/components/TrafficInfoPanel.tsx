import { Gauge, AlertTriangle, Clock, RefreshCw } from 'lucide-react';
import type { TrafficData } from '@/hooks/useTrafficData';

interface TrafficInfoPanelProps {
  data: TrafficData | null;
  isLoading: boolean;
  onRefresh: () => void;
}

const getCongestionLabel = (congestion: 'low' | 'medium' | 'heavy') => {
  switch (congestion) {
    case 'low':
      return { label: 'Light Traffic', color: 'text-green-500', bg: 'bg-green-500/10' };
    case 'medium':
      return { label: 'Moderate Traffic', color: 'text-amber-500', bg: 'bg-amber-500/10' };
    case 'heavy':
      return { label: 'Heavy Traffic', color: 'text-red-500', bg: 'bg-red-500/10' };
  }
};

const TrafficInfoPanel = ({ data, isLoading, onRefresh }: TrafficInfoPanelProps) => {
  const congestionInfo = data ? getCongestionLabel(data.overallCongestion) : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Average Speed */}
      <div className="glass-card-hover p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Average Speed</p>
            <p className="stat-value mt-2">
              {isLoading ? '--' : data?.averageSpeed}
            </p>
            <p className="text-sm text-muted-foreground mt-1">km/h</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Gauge className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Congestion Level */}
      <div className="glass-card-hover p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Congestion Level</p>
            {congestionInfo && (
              <div className={`inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full ${congestionInfo.bg}`}>
                <span className={`w-2 h-2 rounded-full ${congestionInfo.color} bg-current`}></span>
                <span className={`text-sm font-medium ${congestionInfo.color}`}>
                  {congestionInfo.label}
                </span>
              </div>
            )}
            {isLoading && (
              <div className="h-8 w-32 bg-secondary rounded-full mt-3 animate-pulse"></div>
            )}
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="glass-card-hover p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">Last Updated</p>
            <p className="text-xl font-semibold mt-2">
              {isLoading ? '--:--' : data?.lastUpdated.toLocaleTimeString()}
            </p>
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficInfoPanel;
