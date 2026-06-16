import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { INTERESTS } from './mockData';

interface OnboardingScreenProps {
  onComplete: (selectedInterests: string[]) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [selected, setSelected] = useState<string[]>(['news', 'tech', 'sports']);

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  function handleContinue() {
    if (selected.length >= 2) onComplete(selected);
  }

  return (
    <div
      className="flex flex-col h-full overflow-hidden"
      style={{
        background: '#000000',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
      }}
    >
      {/* Header */}
      <div className="px-6 pt-16 pb-6">
        <div className="flex items-center gap-2 mb-6">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(45deg, #f09433, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888)' }}
          >
            <Sparkles size={20} color="#fff" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '20px', color: '#ffffff', letterSpacing: '-0.3px' }}>
            FeedLens
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 800,
              lineHeight: '1.25',
              color: '#ffffff',
              letterSpacing: '-0.5px',
              marginBottom: '10px',
            }}
          >
            What do you care about?
          </h1>
          <p style={{ fontSize: '14px', color: '#7070a8', lineHeight: '1.6' }}>
            Choose at least 2 topics to personalize your feed. You can change these anytime.
          </p>
        </motion.div>
      </div>

      {/* Interest Grid */}
      <div className="flex-1 overflow-y-auto px-6 pb-4" style={{ scrollbarWidth: 'none' }}>
        <div className="grid grid-cols-2 gap-3">
          {INTERESTS.map((interest, i) => {
            const isSelected = selected.includes(interest.id);
            return (
              <motion.button
                key={interest.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                onClick={() => toggle(interest.id)}
                className="relative rounded-2xl p-4 text-left transition-all duration-200"
                style={{
                  background: isSelected ? `${interest.color}18` : '#1c1c1c',
                  border: `1.5px solid ${isSelected ? interest.color + '70' : '#262626'}`,
                }}
              >
                <div className="flex justify-between items-start mb-2">
                  <span style={{ fontSize: '28px' }}>{interest.emoji}</span>
                  {isSelected && (
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: interest.color }}
                    >
                      <Check size={11} color="#fff" strokeWidth={3} />
                    </div>
                  )}
                </div>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: isSelected ? '#ffffff' : '#a8a8a8',
                    lineHeight: '1.3',
                  }}
                >
                  {interest.label}
                </p>
                {isSelected && (
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 30% 30%, ${interest.color}15, transparent 70%)`,
                    }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-8 pt-4">
        <div className="mb-3 flex items-center justify-center gap-1">
          {selected.length < 2 ? (
            <span style={{ fontSize: '12px', color: '#8e8e8e' }}>
              Select {2 - selected.length} more to continue
            </span>
          ) : (
            <span style={{ fontSize: '12px', color: '#0095f6' }}>
              {selected.length} topics selected ✓
            </span>
          )}
        </div>

        <button
          onClick={handleContinue}
          disabled={selected.length < 2}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all duration-200"
          style={{
            background:
              selected.length >= 2
                ? 'linear-gradient(135deg, #8b5cf6, #ec4899)'
                : 'rgba(255,255,255,0.06)',
            color: selected.length >= 2 ? '#fff' : '#7070a8',
            fontWeight: 700,
            fontSize: '15px',
            border: 'none',
            cursor: selected.length >= 2 ? 'pointer' : 'not-allowed',
          }}
        >
          Build My Feed
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>

        <p
          className="text-center mt-4"
          style={{ fontSize: '11px', color: '#8e8e8e', lineHeight: '1.5' }}
        >
          FeedLens connects with your Instagram account to intelligently organize your content.
        </p>
      </div>
    </div>
  );
}
