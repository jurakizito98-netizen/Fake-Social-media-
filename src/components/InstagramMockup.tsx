import React from 'react';
import { UserProfile, StoryHighlight, PostItem } from '../types';
import { Heart, MessageCircle, Grid, Play, HeartHandshake, Settings, Grid3X3, Film, UserSquare, Send } from 'lucide-react';

interface InstagramMockupProps {
  profile: UserProfile;
  highlights: StoryHighlight[];
  posts: PostItem[];
  onDMClick?: () => void;
}

export default function InstagramMockup({ profile, highlights, posts, onDMClick }: InstagramMockupProps) {
  return (
    <div id="instagram_mock" className="bg-[#000000] text-white w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 text-[14px] font-sans select-none pb-4">
      {/* Top Header / Nav Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 sticky top-0 bg-black z-40">
        <div className="flex items-center gap-1">
          <span className="font-bold text-[18px] tracking-tight">{profile.handle || 'username'}</span>
          {profile.isVerified && (
            <svg className="w-[15px] h-[15px] text-[#0095f6]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          )}
        </div>
        <div className="flex items-center gap-4">
          {/* Active Direct Messaging Paper Airplane entry point */}
          <button 
            type="button" 
            onClick={onDMClick}
            className="p-1 hover:bg-zinc-900 rounded-full text-zinc-350 hover:text-white transition relative active:scale-90 cursor-pointer"
            title="Open Instagram DM simulator"
          >
            <Send className="w-5 h-5 -rotate-12" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-black animate-pulse" />
          </button>
          <Settings className="w-5 h-5 cursor-pointer text-zinc-300 hover:text-white" />
        </div>
      </div>

      {/* Main Stats and Bio Header */}
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Avatar with colorful ring if stories exist, else neutral */}
          <div className="relative">
            <div className={`w-[84px] h-[84px] rounded-full p-[2.5px] ${highlights.length > 0 ? 'bg-gradient-to-tr from-amber-500 via-red-500 to-purple-600' : 'bg-zinc-800'}`}>
              <div className="w-full h-full rounded-full bg-black p-[2px]">
                <img
                  src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt="avatar"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Followers / Stats Columns */}
          <div className="flex-1 flex justify-around text-center ml-2">
            <div>
              <div className="font-bold text-[16px]">{profile.postsCount}</div>
              <div className="text-[12px] text-zinc-400 font-light">Posts</div>
            </div>
            <div>
              <div className="font-bold text-[16px]">{profile.followers}</div>
              <div className="text-[12px] text-zinc-400 font-light font-sans">Followers</div>
            </div>
            <div>
              <div className="font-bold text-[16px]">{profile.following}</div>
              <div className="text-[12px] text-zinc-400 font-light">Following</div>
            </div>
          </div>
        </div>

        {/* Bio Details */}
        <div className="mb-4">
          <h2 className="font-bold text-[14px]">{profile.displayName || 'Display Name'}</h2>
          {profile.jobTitle && <p className="text-zinc-500 text-[13px]">{profile.jobTitle}</p>}
          <p className="whitespace-pre-line text-zinc-100 text-[13px] mt-1 leading-[18px]">{profile.bio || 'Add a bio description...'}</p>
          <a href="#" className="text-[#e0f1ff] text-[13px] font-medium block mt-1 hover:underline">
            🔗 {profile.handle ? `${profile.handle.substring(1)}.bio` : 'linkin.bio'}
          </a>
        </div>

        {/* Edit and Share Action Row */}
        <div className="flex gap-2 mb-6">
          <button className="flex-1 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white font-medium py-2 rounded-lg text-[13px] transition flex items-center justify-center">
            Follow
          </button>
          <button 
            type="button"
            onClick={onDMClick}
            className="flex-1 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white font-medium py-2 rounded-lg text-[13px] transition cursor-pointer"
          >
            Message
          </button>
          <button className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white py-2 px-3 rounded-lg text-[13px] transition">
            👤+
          </button>
        </div>
      </div>

      {/* Story Tray (Highlights) */}
      {highlights.length > 0 && (
        <div className="border-b border-zinc-900 pb-4 mb-2">
          <div className="flex gap-4 overflow-x-auto px-4 scrollbar-none">
            {highlights.map((item) => (
              <div key={item.id} className="flex flex-col items-center flex-shrink-0 cursor-pointer">
                <div className="w-[62px] h-[62px] rounded-full bg-zinc-800 p-[1.5px] border border-zinc-700 transition transform hover:scale-105 active:scale-95">
                  <div className="w-full h-full rounded-full bg-black p-[2px] overflow-hidden relative">
                    {item.mediaType === 'video' ? (
                      <video src={item.mediaUrl} className="w-full h-full object-cover rounded-full" muted playInline />
                    ) : (
                      <img src={item.mediaUrl} alt={item.title} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-zinc-300 font-light mt-1 max-w-[64px] truncate text-center">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid Tabs */}
      <div className="grid grid-cols-3 border-t border-zinc-900 text-center text-zinc-400 mt-2">
        <button className="py-3 border-b-2 border-white flex items-center justify-center text-white">
          <Grid3X3 className="w-5 h-5" />
        </button>
        <button className="py-3 border-b border-transparent flex items-center justify-center hover:text-white">
          <Film className="w-5 h-5" />
        </button>
        <button className="py-3 border-b border-transparent flex items-center justify-center hover:text-white">
          <UserSquare className="w-5 h-5" />
        </button>
      </div>

      {/* Grid Content Matrix */}
      <div className="grid grid-cols-3 gap-[2px] p-[1px]">
        {posts.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-zinc-500 font-light">
            No media posts on this canvas yet.
          </div>
        ) : (
          posts.map((item) => (
            <div key={item.id} className="relative aspect-square bg-zinc-900 overflow-hidden group cursor-pointer border border-zinc-950">
              {item.mediaType === 'video' ? (
                <>
                  <video src={item.mediaUrl} className="w-full h-full object-cover" muted />
                  <Play className="absolute top-2 right-2 w-4 h-4 text-white drop-shadow" fill="white" />
                </>
              ) : (
                <img
                  src={item.mediaUrl || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300'}
                  alt="post content"
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              )}
              {/* Overlay likes / comments on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-semibold text-[14px]">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-white text-white" />
                  <span>{item.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white text-white" />
                  <span>{item.commentsCount}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
