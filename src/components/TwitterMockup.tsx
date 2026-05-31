import React from 'react';
import { UserProfile, PostItem } from '../types';
import { MessageCircle, Repeat2, Heart, Share, BarChart2, MoreHorizontal, ArrowLeft, Mail } from 'lucide-react';

interface TwitterMockupProps {
  profile: UserProfile;
  posts: PostItem[];
  onDMClick?: () => void;
}

export default function TwitterMockup({ profile, posts, onDMClick }: TwitterMockupProps) {
  return (
    <div id="twitter_mock" className="bg-black text-zinc-100 w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 text-[14px] font-sans pb-4">
      {/* Search Header / Back indicator */}
      <div className="flex items-center justify-between px-4 py-2 bg-black/80 backdrop-blur sticky top-0 z-40">
        <div className="flex items-center gap-6">
          <ArrowLeft className="w-5 h-5 text-white cursor-pointer" />
          <div>
            <div className="flex items-center gap-1 font-bold text-[16px] text-white">
              <span>{profile.displayName || 'Display Name'}</span>
              {profile.isVerified && (
                <svg className="w-[14px] h-[14px] text-[#1d9bf0] fill-current" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              )}
            </div>
            <div className="text-[11px] text-zinc-500 font-light">{profile.postsCount} Posts</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Native Twitter DM Mailbox trigger */}
          <button
            type="button"
            onClick={onDMClick}
            className="p-1.5 hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-white transition cursor-pointer relative"
            title="Open Direct Messages"
          >
            <Mail className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#1d9bf0] rounded-full animate-ping" />
          </button>
          <svg className="w-5 h-5 text-zinc-200 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </div>
      </div>

      {/* Profile Cover Image Banner */}
      <div className="w-full h-[125px] bg-zinc-800 relative">
        <img
          src={profile.coverUrl || 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600'}
          alt="banner"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Avatar overlap and edit alignment container */}
      <div className="px-4 relative -mt-[40px] flex justify-between items-end mb-3">
        <div className="relative">
          <div className="w-[80px] h-[80px] rounded-full overflow-hidden border-[3px] border-black bg-zinc-900 shadow-md">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt="avatar"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="flex gap-2">
          {/* Circular message envelope button */}
          <button 
            type="button"
            onClick={onDMClick}
            className="p-1.5 h-9 w-9 bg-transparent border border-zinc-700 hover:bg-zinc-900 rounded-full flex items-center justify-center transition cursor-pointer text-zinc-300 hover:text-white"
            title="Send direct message"
          >
            <Mail className="w-4 h-4" />
          </button>
          <button className="bg-transparent border border-zinc-700 hover:bg-zinc-900 text-white font-bold px-4 py-1.5 rounded-full text-[13px] transition cursor-pointer">
            Follow
          </button>
        </div>
      </div>

      {/* Bio Names & Descriptive Metrics */}
      <div className="px-4 mb-2">
        <div className="flex items-center gap-1 font-extrabold text-[19px] tracking-tight text-white leading-normal">
          <span>{profile.displayName || 'Display Name'}</span>
          {profile.isVerified && (
            <svg className="w-[16px] h-[16px] text-[#1d9bf0]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          )}
        </div>
        <div className="text-[13px] text-zinc-500 font-light -mt-0.5">{profile.handle || '@username'}</div>
        
        {profile.jobTitle && <p className="text-zinc-400 text-[13px] font-medium mt-2">{profile.jobTitle}</p>}
        {profile.location && <p className="text-zinc-500 text-[12px] font-light mt-0.5">📍 {profile.location}</p>}
        
        <p className="whitespace-pre-line text-zinc-200 text-[13px] mt-2 leading-[18px]">{profile.bio || 'Professional account biography...'}</p>
        
        <div className="flex gap-4 mt-3 text-[12px] font-light text-zinc-400">
          <div><span className="font-bold text-white text-[13px]">{profile.following}</span> Following</div>
          <div><span className="font-bold text-white text-[13px]">{profile.followers}</span> Followers</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-900 justify-around text-center text-[13px] font-bold text-zinc-500 mt-4">
        <div className="py-2.5 border-b-[3px] border-[#1d9bf0] text-white cursor-pointer px-4">Posts</div>
        <div className="py-2.5 hover:text-white cursor-pointer px-4">Replies</div>
        <div className="py-2.5 hover:text-white cursor-pointer px-4">Media</div>
        <div className="py-2.5 hover:text-white cursor-pointer px-4">Likes</div>
      </div>

      {/* Posts rendered as beautiful Timeline Tweets */}
      <div>
        {posts.length === 0 ? (
          <div className="text-center py-10 text-zinc-600 font-light text-[13px]">
            No Tweets drafted yet.
          </div>
        ) : (
          posts.map((item) => (
            <div key={item.id} className="flex gap-3 px-4 py-3.5 border-b border-zinc-900 hover:bg-neutral-950 transition duration-150 cursor-pointer">
              {/* Profile image column */}
              <div className="flex-shrink-0">
                <img
                  src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                  alt="avatar"
                  className="w-10 h-10 object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Contents Panel */}
              <div className="flex-1 min-w-0">
                {/* Meta details */}
                <div className="flex items-center justify-between mb-0.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-bold text-white truncate text-[14px]">
                      {profile.displayName || 'Display Name'}
                    </span>
                    {profile.isVerified && (
                      <svg className="w-[14px] h-[14px] text-[#1d9bf0] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    )}
                    <span className="text-zinc-500 text-[12px] truncate">{profile.handle || '@username'}</span>
                    <span className="text-zinc-500 text-[12px] flex-shrink-0">· {item.date}</span>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-zinc-600 hover:text-white" />
                </div>

                {/* Tweet caption body */}
                <p className="text-[13.5px] leading-relaxed text-zinc-100 whitespace-pre-line break-words mb-3">{item.caption}</p>

                {/* Tweeted content Image/Video box container */}
                {item.mediaUrl && (
                  <div className="rounded-xl overflow-hidden border border-zinc-800 max-h-[220px] bg-zinc-950 mb-3 relative">
                    {item.mediaType === 'video' ? (
                      <video src={item.mediaUrl} className="w-full h-[220px] object-cover" muted controls />
                    ) : (
                      <img
                        src={item.mediaUrl}
                        alt="tweet embed"
                        className="w-full max-h-[220px] object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                )}

                {/* Tweet engagement analytics bar */}
                <div className="flex justify-between text-zinc-500 text-[11px] max-w-sm mt-1">
                  <div className="flex items-center gap-1 hover:text-sky-500 transition cursor-pointer">
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{item.commentsCount}</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-green-500 transition cursor-pointer">
                    <Repeat2 className="w-3.5 h-3.5" />
                    <span>{Math.floor(parseInt(item.likes) * 0.15) || '14'}</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-rose-500 transition cursor-pointer">
                    <Heart className="w-3.5 h-3.5" />
                    <span>{item.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-sky-500 transition cursor-pointer">
                    <BarChart2 className="w-3.5 h-3.5" />
                    <span>{parseInt(item.likes) ? `${parseInt(item.likes) * 12}K` : '20.4K'}</span>
                  </div>
                  <div className="flex items-center gap-1 hover:text-sky-500 transition cursor-pointer">
                    <Share className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
