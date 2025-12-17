import { useLenis } from '@/hooks/useLenis';
import { useTheme } from '@/hooks/useTheme';
import { useTrafficData } from '@/hooks/useTrafficData';
import Header from '@/components/Header';
import TrafficMap from '@/components/TrafficMap';
import TrafficInfoPanel from '@/components/TrafficInfoPanel';
import TeamSection from '@/components/TeamSection';

const Index = () => {
  useLenis();
  const { isDark, toggle } = useTheme();
  const { data, isLoading, refresh } = useTrafficData(30000);

  return (
    <div className="min-h-screen bg-background">
      <Header isDark={isDark} onToggleTheme={toggle} />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="mb-12 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Real-Time Traffic
                <span className="block text-primary">Monitoring System</span>
              </h1>
              <p className="text-muted-foreground text-lg">
                Monitor live traffic conditions with interactive maps and real-time updates.
                Stay informed about congestion levels across the city.
              </p>
            </div>
          </section>

          {/* Map Section */}
          <section className="mb-8 animate-slide-up animation-delay-100">
            <div className="glass-card p-4 md:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title">Live Traffic Map</h2>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-sm text-muted-foreground">Live</span>
                </div>
              </div>
              <TrafficMap points={data?.points || []} isDark={isDark} />
            </div>
          </section>

          {/* Traffic Info Panel */}
          <section className="mb-16 animate-slide-up animation-delay-200">
            <h2 className="section-title mb-6">Traffic Statistics</h2>
            <TrafficInfoPanel data={data} isLoading={isLoading} onRefresh={refresh} />
          </section>

          {/* Team Section */}
          <section className="animate-slide-up animation-delay-300">
            <TeamSection />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TrafficFlow. Real-Time Traffic Monitoring System.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
