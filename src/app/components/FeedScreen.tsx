import { useState, useRef } from 'react';
import { Sparkles, Settings2, Clock, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PostCard } from './PostCard';
import { FreezeOverlay } from './FreezeOverlay';
import { MOCK_POSTS, CATEGORY_META, Category } from './mockData';

type Screen = 'feed' | 'wellbeing' | 'dms' | 'notifications' | 'profile' | 'freeze-settings';

interface FeedScreenProps {
  interests: string[];
  activeCategory: Category;
  setActiveCategory: (c: Category) => void;
  isFrozen: boolean;
  usedMinutes: number;
  limitMinutes: number;
  onNavigate: (screen: Screen) => void;
  onAddTime: () => void;
}

function formatTimeShort(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function FeedScreen({
  interests,
  activeCategory,
  setActiveCategory,
  isFrozen,
  usedMinutes,
  limitMinutes,
  onNavigate,
  onAddTime,
}: FeedScreenProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const progress = Math.min((usedMinutes / limitMinutes) * 100, 100);
  const remaining = Math.max(limitMinutes - usedMinutes, 0);
  const isAlmostFrozen = !isFrozen && remaining <= 10;

  const allCategories: Category[] = ['for-you', ...interests.filter((i) =>
    ['news', 'tech', 'sports', 'fashion', 'entertainment'].includes(i)
  ) as Category[]];

  const posts = MOCK_POSTS[activeCategory] ?? MOCK_POSTS['for-you'];

  return (
    <div className="flex flex-col h-full relative" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* Header */}
      <div
        className="flex-shrink-0 px-4 pt-12 pb-0"
        style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #262626',
        }}
      >
        {/* Top row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(45deg, #f09433, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888)' }}
            >
              <Sparkles size={16} color="#fff" />
            </div>
            <span style={{ fontWeight: 800, fontSize: '18px', color: '#ffffff', letterSpacing: '-0.3px' }}>
              FeedLens
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Usage pill */}
            <button
              onClick={() => onNavigate('freeze-settings')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all"
              style={{
                background: isAlmostFrozen ? 'rgba(237,73,86,0.12)' : '#1c1c1c',
                border: `1px solid ${isAlmostFrozen ? 'rgba(237,73,86,0.4)' : '#363636'}`,
              }}
            >
              <Clock
                size={12}
                style={{ color: isAlmostFrozen ? '#ed4956' : '#8e8e8e' }}
                strokeWidth={2}
              />
              <span
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '11px',
                  color: isAlmostFrozen ? '#ed4956' : '#8e8e8e',
                  fontWeight: 500,
                }}
              >
                {formatTimeShort(remaining)} left
              </span>
            </button>

            <button
              onClick={() => onNavigate('freeze-settings')}
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: '#1c1c1c', border: '1px solid #363636' }}
            >
              <Settings2 size={16} style={{ color: '#8e8e8e' }} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Usage progress bar */}
        <div className="mb-3">
          <div
            className="w-full rounded-full overflow-hidden"
            style={{ height: '2px', background: '#1c1c1c' }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${progress}%`,
                background: progress >= 90 ? '#ed4956' : '#0095f6',
              }}
            />
          </div>
        </div>

        {/* Category tabs */}
        <div
          className="flex gap-1 overflow-x-auto pb-3"
          style={{ scrollbarWidth: 'none', maskImage: '' }}
        >
          {allCategories.map((cat) => {
            const meta = CATEGORY_META[cat];
            const isActive = activeCategory === cat;
            if (!meta) return null;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200"
                style={{
                  background: isActive ? '#ffffff' : 'transparent',
                  border: `1.5px solid ${isActive ? '#ffffff' : '#363636'}`,
                  color: isActive ? '#000000' : '#8e8e8e',
                  fontWeight: isActive ? 600 : 400,
                  fontSize: '13px',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ fontSize: '13px' }}>{meta.emoji}</span>
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feed content */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pt-4"
        style={{ scrollbarWidth: 'none' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            {/* Load more hint */}
            <div className="flex items-center justify-center gap-2 py-6 pb-28">
              <ChevronDown size={14} style={{ color: '#7070a840' }} />
              <span style={{ fontSize: '12px', color: '#737373', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                You're all caught up in {CATEGORY_META[activeCategory]?.label}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Freeze overlay */}
      {isFrozen && (
        <FreezeOverlay
          usedMinutes={usedMinutes}
          limitMinutes={limitMinutes}
          onNavigateDMs={() => onNavigate('dms')}
          onNavigateNotifications={() => onNavigate('notifications')}
          onNavigateProfile={() => onNavigate('profile')}
          onAddTime={onAddTime}
        />
      )}

      {/* Almost frozen warning */}
      {isAlmostFrozen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-20 left-4 right-4 rounded-2xl px-4 py-3 flex items-center gap-3"
          style={{
            background: 'rgba(237,73,86,0.1)',
            border: '1px solid rgba(237,73,86,0.3)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <Clock size={16} style={{ color: '#ed4956', flexShrink: 0 }} />
          <p style={{ fontSize: '13px', fontWeight: 500, color: '#ffffff', flex: 1 }}>
            Feed Freeze in {remaining} min — wrapping up?
          </p>
          <button
            onClick={() => onNavigate('freeze-settings')}
            style={{ fontSize: '12px', color: '#0095f6', fontWeight: 600 }}
          >
            Adjust
          </button>
        </motion.div>
      )}
    </div>
  );
}
