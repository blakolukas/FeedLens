import { motion } from 'motion/react';
import { Heart, UserPlus, MessageSquare, AtSign } from 'lucide-react';
import { MOCK_NOTIFICATIONS, AppNotification } from './mockData';

function NotifIcon({ type }: { type: AppNotification['type'] }) {
  const icons = {
    like: { icon: Heart, color: '#f472b6' },
    follow: { icon: UserPlus, color: '#34d399' },
    comment: { icon: MessageSquare, color: '#0095f6' },
    mention: { icon: AtSign, color: '#22d3ee' },
  };
  const { icon: Icon, color } = icons[type];
  return (
    <div
      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: `${color}20`, border: `1px solid ${color}30` }}
    >
      <Icon size={12} style={{ color }} strokeWidth={2} />
    </div>
  );
}

export function NotificationsScreen() {
  const unread = MOCK_NOTIFICATIONS.filter((n) => !n.read);
  const read = MOCK_NOTIFICATIONS.filter((n) => n.read);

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
        <div className="flex items-center justify-between">
          <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.4px' }}>
            Notifications
          </h1>
          <div
            className="px-3 py-1 rounded-full"
            style={{
              background: '#1c1c1c',
              border: '1px solid #363636',
            }}
          >
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#ffffff', fontWeight: 500 }}>
              {unread.length} new
            </span>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto pb-28" style={{ scrollbarWidth: 'none' }}>
        {/* New */}
        {unread.length > 0 && (
          <>
            <div className="px-5 py-3">
              <p style={{ fontSize: '11px', color: '#8e8e8e', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
                New
              </p>
            </div>
            {unread.map((notif, i) => (
              <NotifRow key={notif.id} notif={notif} index={i} />
            ))}
          </>
        )}

        {/* Earlier */}
        {read.length > 0 && (
          <>
            <div className="px-5 py-3">
              <p style={{ fontSize: '11px', color: '#8e8e8e', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>
                Earlier
              </p>
            </div>
            {read.map((notif, i) => (
              <NotifRow key={notif.id} notif={notif} index={i + unread.length} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function NotifRow({ notif, index }: { notif: AppNotification; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-3 px-5 py-3.5"
      style={{
        background: !notif.read ? '#262626' : 'transparent',
        borderBottom: '1px solid #1c1c1c',
      }}
    >
      {/* Avatar + type icon */}
      <div className="relative flex-shrink-0">
        <img
          src={notif.avatar}
          alt={notif.displayName}
          className="w-11 h-11 rounded-full object-cover"
          style={{ border: '1.5px solid #262626' }}
        />
        <div className="absolute -bottom-0.5 -right-0.5">
          <NotifIcon type={notif.type} />
        </div>
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: '13px', lineHeight: '1.5', color: '#ffffff' }}>
          <span style={{ fontWeight: 700, color: '#ffffff' }}>{notif.displayName}</span>{' '}
          {notif.content}
        </p>
        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#8e8e8e', marginTop: '2px' }}>
          {notif.timeAgo} ago
        </p>
      </div>

      {/* Post thumbnail */}
      {notif.postImage && (
        <img
          src={notif.postImage}
          alt="Post"
          className="w-11 h-11 rounded-xl object-cover flex-shrink-0"
          style={{ border: '1.5px solid #262626' }}
        />
      )}

      {/* Unread dot */}
      {!notif.read && (
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: '#ed4956' }}
        />
      )}
    </motion.div>
  );
}
