import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { StatsCards } from '@/components/analytics/StatsCards';
import { SourcesChart } from '@/components/analytics/SourcesChart';
import { VisitsTable } from '@/components/analytics/VisitsTable';
import { UTMGenerator } from '@/components/analytics/UTMGenerator';
import { Button } from '@/components/ui/button';
import { RefreshCw, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { subDays } from 'date-fns';

interface Visit {
  id: string;
  created_at: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  page_path: string | null;
}

const AdminAnalytics = () => {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVisits = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('visits')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500);
    
    setVisits(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  // Calculate stats
  const totalVisits = visits.length;
  const sevenDaysAgo = subDays(new Date(), 7);
  const last7DaysVisits = visits.filter(v => new Date(v.created_at) >= sevenDaysAgo).length;

  // Calculate top source
  const sourceCounts = visits.reduce((acc, v) => {
    if (v.utm_source) {
      acc[v.utm_source] = (acc[v.utm_source] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const topSource = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // Calculate top account
  const accountCounts = visits.reduce((acc, v) => {
    if (v.utm_content) {
      acc[v.utm_content] = (acc[v.utm_content] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const topAccount = Object.entries(accountCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // Prepare chart data
  const sourceData = Object.entries(sourceCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  const accountData = Object.entries(accountCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">📊 Analytics Dashboard</h1>
              <p className="text-muted-foreground">Seguimiento de visitas con UTM</p>
            </div>
          </div>
          <Button onClick={fetchVisits} variant="outline" disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>

        {/* Stats Cards */}
        <StatsCards
          totalVisits={totalVisits}
          last7DaysVisits={last7DaysVisits}
          topSource={topSource}
          topAccount={topAccount}
        />

        {/* UTM Generator */}
        <UTMGenerator />

        {/* Charts */}
        <SourcesChart sourceData={sourceData} accountData={accountData} />

        {/* Recent Visits Table */}
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Visitas Recientes</h2>
          <VisitsTable visits={visits.slice(0, 50)} />
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
