import { motion } from 'motion/react';
import { Grid3X3, Bookmark, Tag, Settings, Link, BadgeCheck } from 'lucide-react';
import { useState } from 'react';

const PROFILE_POSTS = [
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1572251328450-19c5082bc582?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1628779238951-be2c9f2a59f4?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1587088155172-e9355df99c30?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1624353656309-8be1a6c457be?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=200&h=200&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=200&h=200&fit=crop&auto=format',
];

const PROFILE_TABS = [
  { id: 'grid', icon: Grid3X3 },
  { id: 'saved', icon: Bookmark },
  { id: 'tagged', icon: Tag },
];

export function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('grid');

  return (
    <div className="flex flex-col h-full" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-3 flex-shrink-0"
        style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid #1c1c1c',
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span style={{ fontWeight: 700, fontSize: '16px', color: '#ffffff' }}>alex.creates</span>
            <BadgeCheck size={16} style={{ color: '#0095f6' }} />
          </div>
          <button
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: '#1c1c1c', border: '1px solid #262626' }}
          >
            <Settings size={16} style={{ color: '#8e8e8e' }} strokeWidth={1.8} />
          </button>
        </div>

        {/* Profile info */}
        <div className="flex items-center gap-5 mb-4">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0"
            style={{
              background: 'linear-gradient(45deg, #f09433, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888)',
              padding: '2px',
            }}
          >
            <img
              src="https://picsum.photos/seed/myprofile/200/200"
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
              style={{ border: '2px solid #000000' }}
            />
          </div>

          {/* Stats */}
          {[
            { label: 'Posts', value: '284' },
            { label: 'Followers', value: '14.2K' },
            { label: 'Following', value: '512' },
          ].map(({ label, value }) => (
            <div key={label} className="flex-1 text-center">
              <p
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '17px',
                  fontWeight: 500,
                  color: '#ffffff',
                }}
              >
                {value}
              </p>
              <p style={{ fontSize: '11px', color: '#8e8e8e', marginTop: '2px' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Bio */}
        <div className="mb-4">
          <p style={{ fontWeight: 700, fontSize: '14px', color: '#ffffff', marginBottom: '2px' }}>
            Alex Rivera
          </p>
          <p style={{ fontSize: '13px', color: '#ffffff', lineHeight: '1.5' }}>
            Content creator · Tech & fashion enthusiast ✨{'\n'}Living intentionally, consuming mindfully 🌿
          </p>
          <div className="flex items-center gap-1 mt-2">
            <Link size={12} style={{ color: '#0095f6' }} />
            <span style={{ fontSize: '12px', color: '#0095f6' }}>feedlens.app/alex</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 mb-4">
          <button
            className="flex-1 py-2.5 rounded-xl"
            style={{
              background: '#262626',
              border: '1px solid #262626',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '13px',
            }}
          >
            Edit Profile
          </button>
          <button
            className="flex-1 py-2.5 rounded-xl"
            style={{
              background: '#262626',
              border: '1px solid #262626',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '13px',
            }}
          >
            Share Profile
          </button>
        </div>

        {/* Tabs */}
        <div className="flex">
          {PROFILE_TABS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex-1 flex items-center justify-center py-3 border-b-2 transition-all duration-200"
              style={{
                borderColor: activeTab === id ? '#ffffff' : 'transparent',
              }}
            >
              <Icon
                size={20}
                strokeWidth={activeTab === id ? 2 : 1.5}
                style={{ color: activeTab === id ? '#ffffff' : '#8e8e8e' }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto pb-24" style={{ scrollbarWidth: 'none' }}>
        <div className="grid grid-cols-3 gap-0.5">
          {PROFILE_POSTS.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              className="relative overflow-hidden"
              style={{ aspectRatio: '1' }}
            >
              <img
                src={src}
                alt={`Post ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
