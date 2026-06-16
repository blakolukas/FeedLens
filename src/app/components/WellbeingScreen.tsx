import { motion } from 'motion/react';
import { TrendingDown, Award, Zap, Clock, Snowflake } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from 'recharts';
import { WEEKLY_USAGE, CATEGORY_USAGE } from './mockData';

interface WellbeingScreenProps {
  usedMinutes: number;
  limitMinutes: number;
  freezeEnabled: boolean;
  onGoToFreezeSettings: () => void;
}

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: '#1c1c1c',
          border: '1px solid #363636',
          borderRadius: '10px',
          padding: '8px 12px',
          fontFamily: 'DM Mono, monospace',
          fontSize: '11px',
          color: '#ffffff',
        }}
      >
        <p style={{ color: '#8e8e8e', fontWeight: 500 }}>{label}</p>
        <p>{payload[0].value}m used</p>
      </div>
    );
  }
  return null;
};

export function WellbeingScreen({
  usedMinutes,
  limitMinutes,
  freezeEnabled,
  onGoToFreezeSettings,
}: WellbeingScreenProps) {
  const progress = Math.min((usedMinutes / limitMinutes) * 100, 100);
  const weekAvg = Math.round(WEEKLY_USAGE.reduce((a, b) => a + b.minutes, 0) / WEEKLY_USAGE.length);
  const totalCategoryMinutes = CATEGORY_USAGE.reduce((a, b) => a + b.minutes, 0);

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-4 flex-shrink-0"
        style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #262626',
        }}
      >
        <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.4px' }}>
          Digital Wellbeing
        </h1>
        <p style={{ fontSize: '13px', color: '#8e8e8e', marginTop: '2px' }}>
          Your screen time insights
        </p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-28" style={{ scrollbarWidth: 'none' }}>

        {/* Today's usage ring card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-3xl p-5 mb-4"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <p style={{ fontSize: '11px', color: '#8e8e8e', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
                Today
              </p>
              <p style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', letterSpacing: '-1px', lineHeight: 1.1 }}>
                {formatTime(usedMinutes)}
              </p>
              <p style={{ fontSize: '12px', color: '#8e8e8e', marginTop: '2px' }}>
                of {formatTime(limitMinutes)} daily limit
              </p>
            </div>

            {/* Circular progress */}
            <div className="relative" style={{ width: 80, height: 80 }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#262626" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="34"
                  fill="none"
                  stroke={progress >= 90 ? '#ed4956' : '#0095f6'}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 34}`}
                  strokeDashoffset={`${2 * Math.PI * 34 * (1 - progress / 100)}`}
                  transform="rotate(-90 40 40)"
                  style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                />
              </svg>
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', fontWeight: 500, color: '#ffffff' }}
              >
                {Math.round(progress)}%
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div
            className="w-full rounded-full overflow-hidden mb-2"
            style={{ height: '4px', background: '#262626' }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: progress >= 90 ? '#ed4956' : '#0095f6',
                transition: 'width 0.8s ease',
              }}
            />
          </div>
          <p style={{ fontSize: '11px', color: '#8e8e8e', textAlign: 'right' }}>
            {progress >= 100 ? 'Limit reached' : `${formatTime(limitMinutes - usedMinutes)} remaining`}
          </p>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { icon: TrendingDown, label: 'vs Yesterday', value: '-18m', color: '#34d399' },
            { icon: Award, label: 'Streak', value: '6 days', color: '#fbbf24' },
            { icon: Zap, label: 'Week Avg', value: formatTime(weekAvg), color: '#ffffff' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="rounded-2xl p-3 text-center"
              style={{ background: '#1c1c1c', border: '1px solid #262626' }}
            >
              <Icon size={18} style={{ color, margin: '0 auto 6px' }} strokeWidth={1.8} />
              <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', fontWeight: 500, color: '#ffffff' }}>
                {value}
              </p>
              <p style={{ fontSize: '10px', color: '#8e8e8e', marginTop: '2px' }}>
                {label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Weekly chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl p-5 mb-4"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff' }}>Weekly Overview</p>
              <p style={{ fontSize: '12px', color: '#8e8e8e' }}>Minutes per day</p>
            </div>
            <div
              className="px-2.5 py-1 rounded-lg"
              style={{ background: '#262626', border: '1px solid #363636' }}
            >
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#8e8e8e' }}>
                This week
              </span>
            </div>
          </div>
          <div style={{ height: 140 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_USAGE} barSize={20} margin={{ top: 4, right: 0, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="day"
                  tick={{ fill: '#8e8e8e', fontSize: 11, fontFamily: 'DM Mono, monospace' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#8e8e8e', fontSize: 10, fontFamily: 'DM Mono, monospace' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}m`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
                  {WEEKLY_USAGE.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={i === WEEKLY_USAGE.length - 1 ? '#0095f6' : '#363636'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div
            className="mt-3 pt-3 flex items-center justify-between"
            style={{ borderTop: '1px solid #262626' }}
          >
            <span style={{ fontSize: '11px', color: '#8e8e8e' }}>Limit line</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-0.5 rounded-full" style={{ background: '#ed4956' }} />
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#ed4956' }}>
                {formatTime(limitMinutes)}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Category breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl p-5 mb-4"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <p style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff', marginBottom: '16px' }}>
            Time by Category
          </p>
          <div className="space-y-3">
            {CATEGORY_USAGE.map(({ name, minutes, color }) => {
              const pct = Math.round((minutes / totalCategoryMinutes) * 100);
              return (
                <div key={name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span style={{ fontSize: '13px', fontWeight: 500, color: '#ffffff' }}>{name}</span>
                    <div className="flex items-center gap-2">
                      <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#8e8e8e' }}>
                        {formatTime(minutes)}
                      </span>
                      <span
                        style={{
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '10px',
                          color,
                          background: '#262626',
                          border: '1px solid #363636',
                          padding: '1px 5px',
                          borderRadius: '4px',
                        }}
                      >
                        {pct}%
                      </span>
                    </div>
                  </div>
                  <div
                    className="w-full rounded-full overflow-hidden"
                    style={{ height: '3px', background: '#262626' }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: color, transition: 'width 0.8s ease' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Feed Freeze CTA */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          onClick={onGoToFreezeSettings}
          className="w-full rounded-3xl p-5 flex items-center gap-4 text-left mb-4"
          style={{
            background: '#1c1c1c',
            border: freezeEnabled ? '1px solid #363636' : '1px solid #262626',
          }}
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: '#262626' }}
          >
            <Snowflake size={22} style={{ color: freezeEnabled ? '#ffffff' : '#8e8e8e' }} strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p style={{ fontWeight: 700, fontSize: '14px', color: '#ffffff' }}>Feed Freeze</p>
            <p style={{ fontSize: '12px', color: '#8e8e8e', marginTop: '2px' }}>
              {freezeEnabled
                ? `Active · ${formatTime(limitMinutes)} daily limit`
                : 'Not configured — tap to set up'}
            </p>
          </div>
          <div
            className="px-2.5 py-1 rounded-lg"
            style={{ background: '#262626', border: '1px solid #363636' }}
          >
            <span style={{ fontSize: '11px', color: freezeEnabled ? '#ffffff' : '#8e8e8e', fontWeight: 600 }}>
              {freezeEnabled ? 'On' : 'Set up'}
            </span>
          </div>
        </motion.button>

      </div>
    </div>
  );
}
