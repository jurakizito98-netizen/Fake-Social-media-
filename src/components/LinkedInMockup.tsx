import React from 'react';
import { UserProfile, PostItem } from '../types';
import { Briefcase, MapPin, Users, Send, Plus, Award, ShieldAlert, Sparkles } from 'lucide-react';

interface LinkedInMockupProps {
  profile: UserProfile;
  posts: PostItem[];
  onDMClick?: () => void;
}

export default function LinkedInMockup({ profile, posts, onDMClick }: LinkedInMockupProps) {
  return (
    <div id="linkedin_mock" className="bg-[#1b1f23] text-zinc-100 w-full rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 text-[13px] font-sans pb-4">
      {/* LinkedIn Header Bar */}
      <div className="flex items-center justify-between px-3 py-2.5 bg-[#1f2327] border-b border-zinc-800 sticky top-0 z-40">
        <div className="flex items-center gap-2 flex-1 max-w-[65%]">
          <img 
            src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} 
            className="w-[26px] h-[26px] rounded-full object-cover ring-1 ring-zinc-700" 
            referrerPolicy="no-referrer"
          />
          <div className="bg-[#14171a] border border-zinc-800 rounded-sm px-2.5 py-1 text-[11px] text-zinc-400 w-full flex items-center justify-between">
            <span className="font-light">Search</span>
          </div>
        </div>
        <button 
          type="button"
          onClick={onDMClick}
          className="px-2.5 py-1 bg-[#0a66c2] text-white hover:bg-[#004182] text-[10.5px] font-bold rounded-full flex items-center gap-1 cursor-pointer transition active:scale-95"
          title="Open LinkedIn InMail DMs"
        >
          <Send className="w-2.5 h-2.5" />
          <span>InMail</span>
        </button>
      </div>

      {/* Cover Banner */}
      <div className="w-full h-[110px] bg-zinc-800 relative">
        <img
          src={profile.coverUrl || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600'}
          alt="banner"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Avatar and Headline block */}
      <div className="px-4 relative -mt-12 mb-4">
        <div className="flex justify-between items-end">
          <div className="w-[84px] h-[84px] rounded-full overflow-hidden border-[3px] border-[#1b1f23] bg-zinc-900 shadow-lg">
            <img
              src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt="avatar"
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex gap-1">
            <span className="bg-[#0a66c2] text-white hover:bg-[#004182] font-semibold px-4 py-1.5 rounded-full text-[12px] flex items-center gap-1 cursor-pointer transition">
              <Plus className="w-3.5 h-3.5" /> Connect
            </span>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-1">
            <h1 className="font-bold text-[19px] text-white leading-snug">{profile.displayName || 'Display Name'}</h1>
            {profile.isVerified && (
              <svg className="w-[15px] h-[15px] text-[#0a66c2]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            )}
            <span className="text-[11px] text-zinc-400 font-medium ml-1">· 1st</span>
          </div>
          
          <p className="text-[14px] text-zinc-300 leading-normal mt-0.5">
            {profile.jobTitle || 'Executive Director & Fullstack Craftsman'}
          </p>
          
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-400 text-[11.5px] mt-2 font-light">
            {profile.location && (
              <span className="flex items-center gap-0.5">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                {profile.location}
              </span>
            )}
            <span className="text-[#0a66c2] font-semibold hover:underline cursor-pointer">
              Contact info
            </span>
          </div>

          <div className="flex items-center gap-1 text-zinc-400 mt-2 text-[12px]">
            <Users className="w-4 h-4 text-zinc-500" />
            <span className="text-white font-semibold">{profile.followers || '5,420'}</span> followers • 
            <span className="text-zinc-300 font-light ml-0.5">{profile.following || '500+'} connections</span>
          </div>
        </div>

        {/* Action button rows */}
        <div className="flex gap-2 mt-4">
          <button 
            type="button"
            onClick={onDMClick}
            className="flex-1 bg-transparent border border-[#0a66c2] text-[#70bbfd] hover:bg-[#0a66c2]/10 font-bold py-1.5 rounded-full text-[12.5px] transition cursor-pointer flex items-center justify-center"
          >
            Message
          </button>
          <button className="bg-transparent border border-zinc-600 text-zinc-300 hover:bg-zinc-800 font-bold px-3 py-1.5 rounded-full text-[12.5px] transition cursor-pointer">
            More
          </button>
        </div>
      </div>

      {/* About Box card structure */}
      <div className="bg-[#1f2327] mx-3 p-3.5 rounded-xl border border-zinc-800/80 mb-3.5">
        <h2 className="font-bold text-[14.5px] text-white mb-2">About</h2>
        <p className="whitespace-pre-line text-zinc-300 text-[12px] leading-relaxed">
          {profile.bio || 'Provide an professional career biography summary inside the profile control studio.'}
        </p>
      </div>

      {/* Activity Timeline box */}
      <div className="bg-[#1f2327] mx-3 p-3.5 rounded-xl border border-zinc-800/80">
        <div className="flex justify-between items-center mb-1">
          <div>
            <h2 className="font-bold text-[14.5px] text-white">Activity</h2>
            <p className="text-[#70bbfd] text-[11px] font-semibold">{profile.followers || '5,420'} followers</p>
          </div>
          <button className="text-[12px] font-bold text-[#70bbfd] border border-[#70bbfd]/40 rounded-full px-3 py-1 hover:bg-[#70bbfd]/10 transition">
            Create a post
          </button>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-6 text-zinc-500 font-light text-[11.5px]">
            No status activity published.
          </div>
        ) : (
          <div className="flex flex-col gap-3 mt-3 divide-y divide-zinc-800">
            {posts.slice(0, 3).map((item) => (
              <div key={item.id} className="pt-3 first:pt-0">
                <div className="flex gap-2 text-zinc-400 text-[10.5px]">
                  <span>{profile.displayName || 'Display Name'} posted this • {item.date}</span>
                </div>
                
                <p className="text-zinc-200 text-[12px] line-clamp-3 mt-1.5 leading-relaxed">
                  {item.caption}
                </p>

                {item.mediaUrl && (
                  <div className="mt-2 rounded-lg overflow-hidden border border-zinc-800 max-h-[140px] bg-zinc-950">
                    <img
                      src={item.mediaUrl}
                      alt="activity thumbnail"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="flex gap-4 items-center text-zinc-400 text-[11px] mt-2 font-light">
                  <span className="flex items-center gap-1 hover:text-white transition cursor-pointer">
                    👍 {item.likes} Likes
                  </span>
                  <span className="hover:text-white transition cursor-pointer">
                    💬 {item.commentsCount} Comments
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
