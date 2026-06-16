import { Home, BarChart2, MessageCircle, Bell, User } from 'lucide-react';

type Screen = 'feed' | 'wellbeing' | 'dms' | 'notifications' | 'profile' | 'freeze-settings';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  unreadMessages: number;
  unreadNotifications: number;
}

const navItems = [
  { id: 'feed' as Screen, icon: Home, label: 'Feed' },
  { id: 'wellbeing' as Screen, icon: BarChart2, label: 'Wellbeing' },
  { id: 'dms' as Screen, icon: MessageCircle, label: 'Messages' },
  { id: 'notifications' as Screen, icon: Bell, label: 'Alerts' },
  { id: 'profile' as Screen, icon: User, label: 'Profile' },
];

export function BottomNav({ activeScreen, onNavigate, unreadMessages, unreadNotifications }: BottomNavProps) {
  const effectiveActive = activeScreen === 'freeze-settings' ? 'wellbeing' : activeScreen;

  return (
    <div
      className="absolute bottom-0 left-0 right-0 border-t border-white/8"
      style={{
        background: 'rgba(0,0,0,0.95)',
        backdropFilter: 'blur(24px)',
        paddingBottom: 'env(safe-area-inset-bottom, 16px)',
        borderTop: '1px solid #262626',
      }}
    >
      <div className="flex items-center justify-around px-2 pt-2 pb-3">
        {navItems.map(({ id, icon: Icon, label }) => {
          const isActive = effectiveActive === id;
          const badge = id === 'dms' ? unreadMessages : id === 'notifications' ? unreadNotifications : 0;

          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-200 relative"
              style={{ minWidth: 56 }}
            >
              <div className="relative">
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  style={{ color: isActive ? '#ffffff' : '#737373', transition: 'color 0.2s' }}
                />
                {badge > 0 && (
                  <span
                    className="absolute -top-1 -right-1 min-w-[16px] h-4 rounded-full flex items-center justify-center"
                    style={{
                      background: '#ed4956',
                      fontSize: '9px',
                      fontFamily: 'DM Mono, monospace',
                      color: '#fff',
                      fontWeight: 500,
                      padding: '0 3px',
                    }}
                  >
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontSize: '10px',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#ffffff' : '#737373',
                  transition: 'color 0.2s',
                }}
              >
                {label}
              </span>
              {isActive && (
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                  style={{ background: '#ffffff' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
