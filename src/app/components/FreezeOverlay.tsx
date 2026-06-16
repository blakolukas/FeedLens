import { motion } from 'motion/react';
import { Snowflake, Clock, MessageCircle, Bell, User, Plus } from 'lucide-react';

interface FreezeOverlayProps {
  usedMinutes: number;
  limitMinutes: number;
  onNavigateDMs: () => void;
  onNavigateNotifications: () => void;
  onNavigateProfile: () => void;
  onAddTime: () => void;
}

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function FreezeOverlay({
  usedMinutes,
  limitMinutes,
  onNavigateDMs,
  onNavigateNotifications,
  onNavigateProfile,
  onAddTime,
}: FreezeOverlayProps) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        background: '#000000',
        backdropFilter: 'blur(24px)',
      }}
    >
      {/* Snowflake icon */}
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
        className="mb-6"
      >
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center"
          style={{
            background: '#1c1c1c',
            border: '1px solid #363636',
          }}
        >
          <Snowflake size={44} style={{ color: '#ffffff' }} strokeWidth={1.5} />
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center px-8 mb-8"
      >
        <h2
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontWeight: 800,
            fontSize: '26px',
            color: '#ffffff',
            letterSpacing: '-0.5px',
            marginBottom: '10px',
            lineHeight: 1.2,
          }}
        >
          Feed Freeze Active
        </h2>
        <p
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '14px',
            color: '#8e8e8e',
            lineHeight: '1.6',
          }}
        >
          You've used your daily feed limit. Take a mindful break — you've earned it.
        </p>
      </motion.div>

      {/* Usage stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full px-6 mb-8"
      >
        <div
          className="rounded-2xl p-5"
          style={{
            background: '#1c1c1c',
            border: '1px solid #363636',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock size={16} style={{ color: '#ffffff' }} />
              <span
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                Today's Usage
              </span>
            </div>
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '13px',
                color: '#ed4956',
                fontWeight: 500,
              }}
            >
              {formatTime(usedMinutes)} / {formatTime(limitMinutes)}
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: '4px', background: '#262626' }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${Math.min((usedMinutes / limitMinutes) * 100, 100)}%`,
                background: '#ed4956',
              }}
            />
          </div>

          <p
            className="mt-3 text-center"
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '12px',
              color: '#8e8e8e',
            }}
          >
            Reset at midnight · {Math.max(0, usedMinutes - limitMinutes)} min over limit
          </p>
        </div>
      </motion.div>

      {/* Still accessible */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full px-6 mb-6"
      >
        <p
          className="text-center mb-3"
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '11px',
            color: '#8e8e8e',
            textTransform: 'uppercase',
            letterSpacing: '0.8px',
            fontWeight: 600,
          }}
        >
          Still available
        </p>
        <div className="flex gap-3">
          {[
            { icon: MessageCircle, label: 'Messages', action: onNavigateDMs, color: '#ffffff' },
            { icon: Bell, label: 'Alerts', action: onNavigateNotifications, color: '#ffffff' },
            { icon: User, label: 'Profile', action: onNavigateProfile, color: '#ffffff' },
          ].map(({ icon: Icon, label, action, color }) => (
            <button
              key={label}
              onClick={action}
              className="flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl transition-all duration-200"
              style={{
                background: '#1c1c1c',
                border: '1px solid #363636',
              }}
            >
              <Icon size={20} style={{ color }} strokeWidth={1.8} />
              <span
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '11px',
                  fontWeight: 600,
                  color,
                }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Add time button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="px-6 w-full"
      >
        <button
          onClick={onAddTime}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl transition-all duration-200"
          style={{
            background: '#1c1c1c',
            border: '1px solid #363636',
            color: '#ffffff',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontWeight: 600,
            fontSize: '14px',
          }}
        >
          <Plus size={16} strokeWidth={2.5} />
          Add 15 minutes
        </button>
        <p
          className="text-center mt-2"
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '11px',
            color: '#7070a840',
          }}
        >
          Snooze limit for today only
        </p>
      </motion.div>
    </motion.div>
  );
}
