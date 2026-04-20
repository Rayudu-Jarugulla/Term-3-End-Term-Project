import { useMemo } from 'react';
import { useSessions } from '../hooks/useSessions';
import { useSubjects } from '../hooks/useSubjects';
import { useGoals } from '../hooks/useGoals';
import { format, subDays, startOfDay, isToday, isThisWeek } from 'date-fns';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Clock, BarChart3, Target, TrendingUp, Flame, BookOpen, Zap, Award } from 'lucide-react';

const CHART_COLORS = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#ec4899','#8b5cf6','#14b8a6'];

/* ─── Custom Tooltip ─── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(11,11,30,0.96)',
      border: '1px solid rgba(124,58,237,0.25)',
      borderRadius: 12,
      padding: '12px 16px',
      fontSize: '0.82rem',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 24px rgba(124,58,237,0.1)',
    }}>
      {label && <div style={{ color: 'var(--text-secondary)', marginBottom: 6, fontSize: '0.76rem', fontWeight: 600 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || 'var(--text-primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          {p.name}: <span style={{ color: 'var(--text-white)', marginLeft: 2 }}>
            {typeof p.value === 'number' ? p.value.toFixed(p.value < 10 ? 2 : 0) : p.value}{p.unit || ''}
          </span>
        </div>
      ))}
    </div>
  );
};

/* ─── Stat Card ─── */
function StatTile({ icon: Icon, value, label, colorClass }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${colorClass}`}><Icon size={20} /></div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const { sessions, loading } = useSessions();
  const { subjects } = useSubjects();
  const { goals } = useGoals();

  const stats = useMemo(() => {
    const totalMin  = sessions.reduce((a, s) => a + (s.durationMinutes || 0), 0);
    const todayMin  = sessions.filter(s => {
      const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt || 0);
      return isToday(d);
    }).reduce((a, s) => a + (s.durationMinutes || 0), 0);
    const weekMin   = sessions.filter(s => {
      const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt || 0);
      return isThisWeek(d, { weekStartsOn: 1 });
    }).reduce((a, s) => a + (s.durationMinutes || 0), 0);
    const avgSession = sessions.length ? totalMin / sessions.length : 0;
    return { totalMin, todayMin, weekMin, avgSession, totalSessions: sessions.length };
  }, [sessions]);

  /* Last 7 days */
  const dailyData = useMemo(() =>
    Array.from({ length: 7 }).map((_, i) => {
      const day = subDays(new Date(), 6 - i);
      const label = format(day, 'EEE');
      const dayStart = startOfDay(day).getTime();
      const dayEnd = dayStart + 86400000;
      const inDay = sessions.filter(s => {
        const t = s.createdAt?.toDate ? s.createdAt.toDate().getTime() : new Date(s.createdAt || 0).getTime();
        return t >= dayStart && t < dayEnd;
      });
      return {
        label,
        hours: +(inDay.reduce((a, s) => a + (s.durationMinutes || 0), 0) / 60).toFixed(2),
        sessions: inDay.length,
        isToday: isToday(day),
      };
    }), [sessions]);

  /* Subject breakdown */
  const subjectData = useMemo(() => {
    const map = {};
    sessions.forEach(s => {
      const key = s.subjectName || 'Other';
      map[key] = (map[key] || 0) + (s.durationMinutes || 0);
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, min]) => ({ name, hours: +(min / 60).toFixed(2) }));
  }, [sessions]);

  /* Goals pie */
  const goalsData = [
    { name: 'Completed',   value: goals.filter(g => g.completed).length },
    { name: 'In Progress', value: goals.filter(g => !g.completed && (g.progress || 0) > 0).length },
    { name: 'Not Started', value: goals.filter(g => !g.completed && !(g.progress)).length },
  ].filter(d => d.value > 0);

  /* Best day */
  const bestDay = [...dailyData].sort((a, b) => b.hours - a.hours)[0];

  if (loading) {
    return <div className="spinner-container"><div className="spinner" /></div>;
  }

  return (
    <div className="page-container animate-fade">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Deep insights into your study patterns and learning progress</p>
      </div>

      {/* Top stats */}
      <div className="grid-4 stagger" style={{ marginBottom: 28 }}>
        <StatTile icon={Clock}     value={`${(stats.totalMin / 60).toFixed(0)}h`} label="Total Study Time" colorClass="purple" />
        <StatTile icon={BarChart3} value={stats.totalSessions}                     label="Total Sessions"  colorClass="cyan" />
        <StatTile icon={TrendingUp} value={`${(stats.weekMin / 60).toFixed(1)}h`}  label="This Week"       colorClass="green" />
        <StatTile icon={Flame}     value={`${stats.avgSession.toFixed(0)}m`}        label="Avg Session"     colorClass="amber" />
      </div>

      {sessions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <h3>No data yet</h3>
          <p>Complete some study sessions using the timer to start seeing your analytics and insights.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Quick insights row */}
          <div className="grid-3">
            {[
              {
                icon: <Zap size={20} style={{ color: 'var(--primary-light)' }} />,
                label: 'Today',
                value: `${(stats.todayMin / 60).toFixed(1)}h`,
                sub: `${sessions.filter(s => { const d = s.createdAt?.toDate ? s.createdAt.toDate() : new Date(s.createdAt || 0); return isToday(d); }).length} sessions`,
              },
              {
                icon: <Award size={20} style={{ color: 'var(--warning-light)' }} />,
                label: 'Best Day (7d)',
                value: `${bestDay?.hours?.toFixed(1)}h`,
                sub: bestDay?.label,
              },
              {
                icon: <BookOpen size={20} style={{ color: 'var(--accent-light)' }} />,
                label: 'Top Subject',
                value: subjectData[0]?.name || '—',
                sub: subjectData[0] ? `${subjectData[0].hours}h studied` : 'No data yet',
              },
            ].map(item => (
              <div key={item.label} className="card" style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>{item.icon}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{item.label}</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text-white)' }}>{item.value}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: 4 }}>{item.sub}</div>
              </div>
            ))}
          </div>

          {/* Daily study hours — area chart */}
          <div className="chart-card">
            <div className="chart-title">Daily Study Hours</div>
            <div className="chart-subtitle">Your study time over the past 7 days</div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={dailyData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone" dataKey="hours" stroke="#7c3aed" strokeWidth={2.5}
                  fill="url(#areaGrad)" name="Hours"
                  dot={{ fill: '#7c3aed', r: 4, strokeWidth: 2, stroke: 'rgba(124,58,237,0.3)' }}
                  activeDot={{ r: 7, fill: '#8b5cf6', stroke: 'rgba(124,58,237,0.4)', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid-2">
            {/* Subject breakdown */}
            {subjectData.length > 0 && (
              <div className="chart-card">
                <div className="chart-title">Study by Subject</div>
                <div className="chart-subtitle">Hours per subject (all time)</div>
                <ResponsiveContainer width="100%" height={230}>
                  <BarChart data={subjectData} layout="vertical" margin={{ left: 0, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                    <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={72} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="hours" name="Hours" radius={[0, 6, 6, 0]}>
                      {subjectData.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} fillOpacity={0.85} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Goals pie */}
            {goalsData.length > 0 && (
              <div className="chart-card">
                <div className="chart-title">Goals Overview</div>
                <div className="chart-subtitle">Completion status breakdown</div>
                <ResponsiveContainer width="100%" height={230}>
                  <PieChart>
                    <Pie
                      data={goalsData}
                      cx="50%" cy="46%"
                      innerRadius={58} outerRadius={88}
                      paddingAngle={4} dataKey="value"
                    >
                      {goalsData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={CHART_COLORS[i % CHART_COLORS.length]}
                          stroke="rgba(0,0,0,0)"
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      formatter={v => <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{v}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Session frequency bar chart */}
          <div className="chart-card">
            <div className="chart-title">Session Frequency</div>
            <div className="chart-subtitle">Number of sessions per day this week</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={dailyData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#0e7490" stopOpacity={0.6} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sessions" name="Sessions" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
