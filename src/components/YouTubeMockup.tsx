import React from 'react';
import { UserProfile, PostItem } from '../types';
import { Search, Bell, Menu, Share2, Play, ChevronRight, Video, ListMusic, MessageSquare } from 'lucide-react';

interface YouTubeMockupProps {
  profile: UserProfile;
  posts: PostItem[];
  onDMClick?: () => void;
}

export default function YouTubeMockup({ profile, posts, onDMClick }: YouTubeMockupProps) {
  // Convert subscriber counts or post counts to formatted text
  const subscribersText = profile.subscribersCount || '4.2K subscribers';
  const videoCountText = `${posts.length} videos`;

  return (
    <div id="youtube_mock" className="bg-[#0f0f0f] text-[#f1f1f1] w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 text-[14px] font-sans pb-4">
      {/* Top Header navbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f0f0f] sticky top-0 z-40">
        <div className="flex items-center gap-1.5 cursor-pointer">
          <svg className="w-6 h-[17px] text-[#ff0000] fill-current" viewBox="0 0 24 24">
            <path d="M23.498 6.163c-.272-1.022-1.078-1.826-2.099-2.098C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.399.565c-1.02.272-1.827 1.076-2.1 2.098C0 8.026 0 12 0 12s0 3.974.501 5.837c.273 1.022 1.079 1.826 2.1 2.098C4.46 20.5 12 20.5 12 20.5s7.54 0 9.399-.565c1.02-.272 1.827-1.076 2.1-2.098C24 15.974 24 12 24 12s0-3.974-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className="font-bold text-[16px] tracking-tighter text-white font-sans">PremiumStudio</span>
        </div>
        <div className="flex items-center gap-3.5 text-white">
          <button
            type="button"
            onClick={onDMClick}
            className="p-1 hover:bg-zinc-900 rounded-full text-zinc-300 hover:text-[#ff0000] transition active:scale-90 cursor-pointer relative"
            title="Open YouTube live chat room"
          >
            <MessageSquare className="w-4.5 h-4.5" />
            <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#ff0000] rounded-full" />
          </button>
          <Search className="w-4.5 h-4.5 text-zinc-300 cursor-pointer" />
          <Bell className="w-4.5 h-4.5 text-zinc-300 cursor-pointer" />
        </div>
      </div>

      {/* Main Channel Layout details */}
      <div className="w-full h-[95px] bg-zinc-800 relative">
        <img
          src={profile.coverUrl || 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600'}
          alt="banner"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Brand Identity / Metadata details */}
      <div className="px-4 pt-3 flex items-start gap-4 mb-4">
        <div className="w-[58px] h-[58px] rounded-full overflow-hidden border border-zinc-800 flex-shrink-0 bg-zinc-900">
          <img
            src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt="avatar"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="font-bold text-[18px] text-white truncate my-0 leading-tight">
              {profile.displayName || 'Channel Name'}
            </h1>
            {profile.isVerified && (
              <svg className="w-[14px] h-[14px] text-zinc-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            )}
          </div>
          <p className="text-zinc-400 text-[11.5px] mt-0.5 font-light truncate">
            {profile.handle || '@channel_user'} • {subscribersText} • {videoCountText}
          </p>
          <div className="flex items-center text-zinc-500 text-[11.5px] mt-1 hover:text-white cursor-pointer group">
            <span className="truncate max-w-[200px]">{profile.bio || 'Channel description summary...'}</span>
            <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 transition" />
          </div>
        </div>
      </div>

      {/* Button subscriber bar */}
      <div className="px-4 flex gap-2 mb-4">
        <button className="flex-1 bg-white hover:bg-zinc-200 text-black font-semibold py-2 rounded-full text-[13px] transition flex items-center justify-center shadow">
          Subscribe
        </button>
        <button 
          type="button"
          onClick={onDMClick}
          className="bg-zinc-900 border border-zinc-800 hover:bg-[#282828] text-white font-medium py-2 px-5 rounded-full text-[13px] transition cursor-pointer flex items-center gap-1"
        >
          <MessageSquare className="w-3.5 h-3.5 text-zinc-300" />
          <span>Chat</span>
        </button>
      </div>

      {/* Tabs Menu block */}
      <div className="flex border-b border-zinc-800 overflow-x-auto text-center text-zinc-400 font-bold text-[13px] scrollbar-none px-2 mb-2">
        <div className="py-2.5 border-b-2 border-white text-white px-3 cursor-pointer whitespace-nowrap">Videos</div>
        <div className="py-2.5 px-3 hover:text-white cursor-pointer whitespace-nowrap">Shorts</div>
        <div className="py-2.5 px-3 hover:text-white cursor-pointer whitespace-nowrap">Playlists</div>
        <div className="py-2.5 px-3 hover:text-white cursor-pointer whitespace-nowrap">Community</div>
      </div>

      {/* Dynamic YouTube Video Lists Cards */}
      <div className="flex flex-col gap-5 px-3 pt-2">
        {posts.length === 0 ? (
          <div className="text-center py-12 text-zinc-650 font-light text-[12px]">
            No video content uploaded yet.
          </div>
        ) : (
          posts.map((item, index) => {
            const randomDuration = `${Math.floor(Math.random() * 8) + 4}:${Math.floor(Math.random() * 50) + 10}`;
            const randomViews = `${Math.floor(Math.random() * 150) + 5}K views`;
            return (
              <div key={item.id || index} className="flex flex-col gap-2 cursor-pointer group">
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/9] w-full bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 shadow-sm">
                  <img
                    src={item.mediaUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500'}
                    alt="youtube post grid copy"
                    className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {/* Duration tag in bottom corner */}
                  <span className="absolute bottom-2 right-2 bg-black/85 text-[10.5px] text-white font-semibold py-0.5 px-1.5 rounded-md">
                    {randomDuration}
                  </span>
                </div>

                {/* Info and Avatar below video */}
                <div className="flex gap-3 px-1">
                  <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 bg-zinc-900 border border-zinc-800">
                    <img
                      src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                      alt="avatar badge"
                      className="w-full h-full object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[13.5px] leading-tight text-white line-clamp-2">
                      {item.caption || 'Aesthetic video post mockup detailing structural layout designs'}
                    </h3>
                    <p className="text-[11.5px] text-zinc-400 mt-1">
                      {profile.displayName || 'Channel Name'} • {randomViews} • {item.date}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
