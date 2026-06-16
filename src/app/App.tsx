import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { FeedScreen } from './components/FeedScreen';
import { WellbeingScreen } from './components/WellbeingScreen';
import { FreezeSettingsScreen } from './components/FreezeSettingsScreen';
import { DMsScreen } from './components/DMsScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { BottomNav } from './components/BottomNav';
import { Category } from './components/mockData';

type Screen = 'feed' | 'wellbeing' | 'dms' | 'notifications' | 'profile' | 'freeze-settings';

export default function App() {
  /* MARKER-MAKE-KIT-INVOKED */
  const [onboarded, setOnboarded] = useState(false);
  const [interests, setInterests] = useState<string[]>([]);
  const [screen, setScreen] = useState<Screen>('feed');
  const [activeCategory, setActiveCategory] = useState<Category>('for-you');
  const [freezeEnabled, setFreezeEnabled] = useState(true);
  const [limitMinutes, setLimitMinutes] = useState(60);
  const [usedMinutes, setUsedMinutes] = useState(52);

  const isFrozen = freezeEnabled && usedMinutes >= limitMinutes;

  const unreadMessages = 4;
  const unreadNotifications = 3;

  function handleOnboardingComplete(selected: string[]) {
    setInterests(selected);
    setOnboarded(true);
  }

  function handleAddTime() {
    setLimitMinutes((prev) => prev + 15);
  }

  function handleSetLimitMinutes(v: number) {
    setLimitMinutes(v);
  }

  const screenContent = () => {
    switch (screen) {
      case 'feed':
        return (
          <FeedScreen
            interests={interests}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            isFrozen={isFrozen}
            usedMinutes={usedMinutes}
            limitMinutes={limitMinutes}
            onNavigate={setScreen}
            onAddTime={handleAddTime}
          />
        );
      case 'wellbeing':
        return (
          <WellbeingScreen
            usedMinutes={usedMinutes}
            limitMinutes={limitMinutes}
            freezeEnabled={freezeEnabled}
            onGoToFreezeSettings={() => setScreen('freeze-settings')}
          />
        );
      case 'freeze-settings':
        return (
          <FreezeSettingsScreen
            freezeEnabled={freezeEnabled}
            setFreezeEnabled={setFreezeEnabled}
            limitMinutes={limitMinutes}
            setLimitMinutes={handleSetLimitMinutes}
            usedMinutes={usedMinutes}
            onBack={() => setScreen('wellbeing')}
          />
        );
      case 'dms':
        return <DMsScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center"
      style={{ background: 'gray' }}
    >
      {/* Phone frame */}
      <div
        className="relative overflow-hidden"
        style={{
          width: '100%',
          maxWidth: '430px',
          height: '100svh',
          maxHeight: '932px',
          background: '#000000',
          boxShadow: '0 40px 120px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.08)',
          borderRadius: 'clamp(0px, calc((100vw - 430px) / 2 + 10px), 48px)',
        }}
      >

        {/* Onboarding */}
        <AnimatePresence mode="wait">
          {!onboarded ? (
            <motion.div
              key="onboarding"
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <OnboardingScreen onComplete={handleOnboardingComplete} />
            </motion.div>
          ) : (
            <motion.div
              key="main"
              className="absolute inset-0 flex flex-col"
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {/* Main screen area */}
              <div className="flex-1 relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={screen}
                    className="absolute inset-0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    {screenContent()}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom nav */}
              <BottomNav
                activeScreen={screen}
                onNavigate={setScreen}
                unreadMessages={unreadMessages}
                unreadNotifications={unreadNotifications}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Demo controls overlay */}
        <DemoControls
          usedMinutes={usedMinutes}
          limitMinutes={limitMinutes}
          onAdd10={() => setUsedMinutes((p) => Math.min(p + 10, limitMinutes + 30))}
          onReset={() => setUsedMinutes(0)}
        />
      </div>
    </div>
  );
}

function DemoControls({
  usedMinutes,
  limitMinutes,
  onAdd10,
  onReset,
}: {
  usedMinutes: number;
  limitMinutes: number;
  onAdd10: () => void;
  onReset: () => void;
}) {
  const [open, setOpen] = useState(false);
  const isFrozen = usedMinutes >= limitMinutes;

  return (
    <div
      className="absolute top-20 right-3 z-50 flex flex-col items-end gap-2"
      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
    >
      <button
        onClick={() => setOpen((p) => !p)}
        className="px-2.5 py-1 rounded-lg text-xs"
        style={{
          background: '#1c1c1c',
          border: '1px solid rgba(255,255,255,0.12)',
          color: '#8e8e8e',
          fontSize: '10px',
          fontFamily: 'DM Mono, monospace',
        }}
      >
        demo
      </button>

      {open && (
        <div
          className="flex flex-col gap-1.5 p-2.5 rounded-2xl"
          style={{
            background: '#000000',
            border: '1px solid #363636',
            backdropFilter: 'blur(20px)',
            minWidth: '140px',
          }}
        >
          <p
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '10px',
              color: isFrozen ? '#ed4956' : '#8e8e8e',
              textAlign: 'center',
              marginBottom: '4px',
            }}
          >
            {usedMinutes}m / {limitMinutes}m {isFrozen ? '🥶 FROZEN' : ''}
          </p>
          <button
            onClick={onAdd10}
            className="w-full py-1.5 rounded-xl text-center"
            style={{
              background: '#1c1c1c',
              border: '1px solid #363636',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            +10 min used
          </button>
          <button
            onClick={onReset}
            className="w-full py-1.5 rounded-xl text-center"
            style={{
              background: 'rgba(52,211,153,0.1)',
              border: '1px solid rgba(52,211,153,0.2)',
              color: '#34d399',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            Reset usage
          </button>
        </div>
      )}
    </div>
  );
}
