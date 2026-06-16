import { motion } from 'motion/react';
import { Search, Edit, CheckCheck } from 'lucide-react';
import { MOCK_MESSAGES } from './mockData';

export function DMsScreen() {
  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-4 flex-shrink-0"
        style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #262626',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.4px' }}>
            Messages
          </h1>
          <button
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: '#1c1c1c', border: '1px solid #262626' }}
          >
            <Edit size={16} style={{ color: '#0095f6' }} strokeWidth={1.8} />
          </button>
        </div>

        {/* Search */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl"
          style={{ background: '#1c1c1c', border: '1px solid #262626' }}
        >
          <Search size={15} style={{ color: '#8e8e8e' }} strokeWidth={2} />
          <span style={{ fontSize: '14px', color: '#8e8e8e' }}>Search messages…</span>
        </div>
      </div>

      {/* Message list */}
      <div className="flex-1 overflow-y-auto pt-2 pb-28" style={{ scrollbarWidth: 'none' }}>
        {MOCK_MESSAGES.map((msg, i) => (
          <motion.button
            key={msg.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="w-full flex items-center gap-4 px-5 py-4 text-left transition-colors"
            style={{
              borderBottom: '1px solid #1c1c1c',
              background: msg.unread > 0 ? '#262626' : 'transparent',
            }}
          >
            {/* Avatar with online indicator */}
            <div className="relative flex-shrink-0">
              <img
                src={msg.avatar}
                alt={msg.displayName}
                className="w-12 h-12 rounded-full object-cover"
                style={{ border: msg.unread > 0 ? '2px solid #262626' : '2px solid #262626' }}
              />
              {msg.online && (
                <div
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full"
                  style={{ background: '#34d399', border: '2px solid #000000' }}
                />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <span
                  style={{
                    fontWeight: msg.unread > 0 ? 700 : 500,
                    fontSize: '14px',
                    color: '#ffffff',
                  }}
                >
                  {msg.displayName}
                </span>
                <span
                  style={{
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '11px',
                    color: msg.unread > 0 ? '#0095f6' : '#8e8e8e',
                  }}
                >
                  {msg.timeAgo}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p
                  className="truncate"
                  style={{
                    fontSize: '13px',
                    color: msg.unread > 0 ? '#ffffff' : '#8e8e8e',
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  {msg.lastMessage}
                </p>
                {msg.unread > 0 ? (
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      background: '#ed4956',
                      fontSize: '10px',
                      color: '#fff',
                      fontFamily: 'DM Mono, monospace',
                      fontWeight: 500,
                    }}
                  >
                    {msg.unread}
                  </span>
                ) : (
                  <CheckCheck size={14} style={{ color: '#8e8e8e40', flexShrink: 0 }} />
                )}
              </div>
            </div>
          </motion.button>
        ))}

        <div className="py-8 text-center">
          <p style={{ fontSize: '12px', color: '#8e8e8e40' }}>You're up to date</p>
        </div>
      </div>
    </div>
  );
}
