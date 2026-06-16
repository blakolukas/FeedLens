import { motion } from 'motion/react';
import { Snowflake, ChevronLeft, Clock, Shield, Zap } from 'lucide-react';

interface FreezeSettingsScreenProps {
  freezeEnabled: boolean;
  setFreezeEnabled: (v: boolean) => void;
  limitMinutes: number;
  setLimitMinutes: (v: number) => void;
  usedMinutes: number;
  onBack: () => void;
}

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

const PRESET_LIMITS = [15, 30, 45, 60, 90, 120];

export function FreezeSettingsScreen({
  freezeEnabled,
  setFreezeEnabled,
  limitMinutes,
  setLimitMinutes,
  usedMinutes,
  onBack,
}: FreezeSettingsScreenProps) {
  const progress = Math.min((usedMinutes / limitMinutes) * 100, 100);

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* Header */}
      <div
        className="px-4 pt-14 pb-4 flex-shrink-0 flex items-center gap-3"
        style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #262626',
        }}
      >
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: '#1c1c1c', border: '1px solid #363636' }}
        >
          <ChevronLeft size={18} style={{ color: '#ffffff' }} />
        </button>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.3px' }}>
            Feed Freeze
          </h1>
          <p style={{ fontSize: '12px', color: '#8e8e8e' }}>Manage your daily limit</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-28" style={{ scrollbarWidth: 'none' }}>

        {/* Main toggle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-5 mb-5"
          style={{
            background: '#1c1c1c',
            border: `1px solid ${freezeEnabled ? '#363636' : '#262626'}`,
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{ background: '#262626' }}
              >
                <Snowflake
                  size={22}
                  style={{ color: freezeEnabled ? '#ffffff' : '#8e8e8e' }}
                  strokeWidth={1.5}
                />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff' }}>Feed Freeze</p>
                <p style={{ fontSize: '12px', color: '#8e8e8e' }}>
                  {freezeEnabled ? 'Active and protecting your time' : 'Currently disabled'}
                </p>
              </div>
            </div>

            {/* Toggle */}
            <button
              onClick={() => setFreezeEnabled(!freezeEnabled)}
              className="relative rounded-full transition-all duration-300"
              style={{
                width: '52px',
                height: '30px',
                background: freezeEnabled ? '#0095f6' : '#363636',
                border: 'none',
              }}
            >
              <div
                className="absolute top-0.5 rounded-full transition-all duration-300"
                style={{
                  width: '25px',
                  height: '25px',
                  background: '#ffffff',
                  left: freezeEnabled ? '24px' : '2px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
                }}
              />
            </button>
          </div>

          {/* Current usage */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span style={{ fontSize: '12px', color: '#8e8e8e' }}>Today's usage</span>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: progress >= 90 ? '#ed4956' : '#ffffff' }}>
                {formatTime(usedMinutes)} / {formatTime(limitMinutes)}
              </span>
            </div>
            <div className="w-full rounded-full overflow-hidden" style={{ height: '4px', background: '#262626' }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${progress}%`,
                  background: progress >= 90 ? '#ed4956' : '#0095f6',
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Daily limit section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl p-5 mb-5"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} style={{ color: '#ffffff' }} />
            <p style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff' }}>Daily Limit</p>
          </div>

          {/* Current selection display */}
          <div className="text-center mb-5">
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '48px',
                fontWeight: 500,
                color: '#ffffff',
                letterSpacing: '-2px',
              }}
            >
              {formatTime(limitMinutes)}
            </span>
            <p style={{ fontSize: '12px', color: '#8e8e8e', marginTop: '4px' }}>per day</p>
          </div>

          {/* Preset buttons */}
          <div className="grid grid-cols-3 gap-2">
            {PRESET_LIMITS.map((preset) => {
              const isSelected = limitMinutes === preset;
              return (
                <button
                  key={preset}
                  onClick={() => setLimitMinutes(preset)}
                  className="py-3 rounded-2xl transition-all duration-200"
                  style={{
                    background: isSelected ? '#0095f6' : '#262626',
                    border: `1px solid ${isSelected ? '#0095f6' : '#363636'}`,
                    color: '#ffffff',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '13px',
                    fontWeight: isSelected ? 600 : 400,
                  }}
                >
                  {formatTime(preset)}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* What's allowed during freeze */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl p-5 mb-5"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} style={{ color: '#ffffff' }} />
            <p style={{ fontWeight: 700, fontSize: '15px', color: '#ffffff' }}>During Feed Freeze</p>
          </div>

          {[
            { label: 'Scrolling feed', allowed: false },
            { label: 'Direct messages', allowed: true },
            { label: 'Notifications', allowed: true },
            { label: 'Your profile', allowed: true },
            { label: 'Wellbeing stats', allowed: true },
          ].map(({ label, allowed }) => (
            <div
              key={label}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: '1px solid #262626' }}
            >
              <span style={{ fontSize: '13px', color: '#ffffff' }}>{label}</span>
              <div
                className="px-2.5 py-0.5 rounded-full"
                style={{
                  background: allowed ? 'rgba(52,211,153,0.1)' : 'rgba(237,73,86,0.1)',
                  border: `1px solid ${allowed ? 'rgba(52,211,153,0.3)' : 'rgba(237,73,86,0.3)'}`,
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: allowed ? '#34d399' : '#ed4956',
                  }}
                >
                  {allowed ? 'Allowed' : 'Blocked'}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl p-5"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <div className="flex gap-3">
            <Zap size={18} style={{ color: '#ffffff', flexShrink: 0, marginTop: '1px' }} strokeWidth={1.8} />
            <div>
              <p style={{ fontWeight: 600, fontSize: '13px', color: '#ffffff', marginBottom: '6px' }}>
                Pro tip
              </p>
              <p style={{ fontSize: '12px', color: '#8e8e8e', lineHeight: '1.6' }}>
                Start with a 60-minute daily limit and reduce by 10 minutes each week. Research shows gradual reduction leads to lasting habits.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
