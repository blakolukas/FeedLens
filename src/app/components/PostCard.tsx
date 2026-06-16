import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, BadgeCheck } from 'lucide-react';
import { Post, CATEGORY_META } from './mockData';

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const meta = CATEGORY_META[post.category] ?? CATEGORY_META['for-you'];

  function handleLike() {
    setLiked((prev) => {
      setLikesCount((c) => prev ? c - 1 : c + 1);
      return !prev;
    });
  }

  return (
    <div
      className="overflow-hidden mb-1"
      style={{
        background: '#000000',
        borderBottom: '1px solid #1c1c1c',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img
              src={post.avatar}
              alt={post.displayName}
              className="w-10 h-10 rounded-full object-cover"
              style={{ border: `2px solid ${meta.color}40` }}
            />
            <div
              className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
              style={{ background: meta.color, border: '1.5px solid #000000' }}
            >
              <span style={{ fontSize: '8px' }}>{meta.emoji}</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontWeight: 600,
                  fontSize: '13px',
                  color: '#ffffff',
                }}
              >
                {post.displayName}
              </span>
              {post.verified && (
                <BadgeCheck size={14} style={{ color: '#0095f6' }} />
              )}
            </div>
            <div className="flex items-center gap-2">
              <span
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '11px',
                  color: '#8e8e8e',
                }}
              >
                @{post.username}
              </span>
              <span style={{ color: '#8e8e8e', fontSize: '11px' }}>·</span>
              <span
                style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '10px',
                  color: '#8e8e8e',
                }}
              >
                {post.timeAgo}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded-full"
            style={{
              background: `${meta.color}18`,
              border: `1px solid ${meta.color}30`,
              color: meta.color,
              fontSize: '10px',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontWeight: 600,
            }}
          >
            {meta.label}
          </span>
          <button className="p-1 rounded-lg" style={{ color: '#8e8e8e' }}>
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Image */}
      {post.image && (
        <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <img
            src={post.image}
            alt={post.caption}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.5) 100%)',
            }}
          />
        </div>
      )}

      {/* Caption */}
      <div className="px-4 py-3">
        <p
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '13px',
            lineHeight: '1.6',
            color: '#ffffff',
            fontWeight: 400,
          }}
        >
          {post.caption}
        </p>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  color: '#0095f6',
                  fontSize: '12px',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontWeight: 500,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div
        className="flex items-center justify-between px-4 pb-4"
        style={{ borderTop: '1px solid #1c1c1c', paddingTop: '12px' }}
      >
        <div className="flex items-center gap-5">
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 transition-transform active:scale-90"
          >
            <Heart
              size={20}
              strokeWidth={liked ? 0 : 1.8}
              fill={liked ? '#ed4956' : 'none'}
              style={{ color: liked ? '#ed4956' : '#ffffff', transition: 'color 0.2s' }}
            />
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
                color: liked ? '#ed4956' : '#8e8e8e',
                transition: 'color 0.2s',
              }}
            >
              {formatCount(likesCount)}
            </span>
          </button>

          <button className="flex items-center gap-1.5">
            <MessageCircle size={20} strokeWidth={1.8} style={{ color: '#ffffff' }} />
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
                color: '#8e8e8e',
              }}
            >
              {formatCount(post.comments)}
            </span>
          </button>

          <button className="flex items-center gap-1.5">
            <Send size={20} strokeWidth={1.8} style={{ color: '#ffffff' }} />
            <span
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
                color: '#8e8e8e',
              }}
            >
              {formatCount(post.shares)}
            </span>
          </button>
        </div>

        <button
          onClick={() => setSaved((p) => !p)}
          className="transition-transform active:scale-90"
        >
          <Bookmark
            size={20}
            strokeWidth={saved ? 0 : 1.8}
            fill={saved ? '#ffffff' : 'none'}
            style={{ color: '#ffffff', transition: 'color 0.2s' }}
          />
        </button>
      </div>
    </div>
  );
}
