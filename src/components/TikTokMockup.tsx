import React from 'react';
import { UserProfile, PostItem } from '../types';
import { Grid, Heart, MessageSquare, Play, Lock, Music2, Share2, MoreVertical, Plus } from 'lucide-react';

interface TikTokMockupProps {
  profile: UserProfile;
  posts: PostItem[];
  onDMClick?: () => void;
}

export default function TikTokMockup({ profile, posts, onDMClick }: TikTokMockupProps) {
  return (
    <div id="tiktok_mock" className="bg-[#121212] text-zinc-100 w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 text-[14px] font-sans pb-4">
      {/* Search Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#121212] sticky top-0 z-40 border-b border-zinc-900">
        <MoreVertical className="w-5 h-5 text-zinc-400 invisible" />
        <div className="text-[15px] font-bold tracking-tight text-white">{profile.displayName || 'Display Name'}</div>
        <div className="flex items-center gap-3">
          {/* Native TikTok Messages bubble */}
          <button 
            type="button" 
            onClick={onDMClick}
            className="p-1 hover:bg-zinc-900 rounded-full text-zinc-300 hover:text-white transition active:scale-90 cursor-pointer relative"
            title="Open TikTok DMs"
          >
            <MessageSquare className="w-5 h-5 text-[#25f4ee]" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#fe2c55] rounded-full" />
          </button>
          <Share2 className="w-5 h-5 text-zinc-300 cursor-pointer" />
        </div>
      </div>

      {/* Avatar column with active status option */}
      <div className="flex flex-col items-center mt-4">
        <div className="relative">
          {/* TikTok avatar ring effect */}
          <div className="w-[86px] h-[86px] rounded-full bg-zinc-800 p-[1.5px] border-2 border-dashed border-[#fe2c55] animate-spin-slow">
            <div className="w-full h-full rounded-full bg-black p-[2px]">
              <img
                src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt="avatar"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 bg-[#fe2c55] text-white w-5 h-5 rounded-full flex items-center justify-center border-2 border-black">
            <Plus className="w-3.5 h-3.5" />
          </div>
        </div>
        
        {/* Username ID handles with @ */}
        <span className="font-semibold text-[13px] text-zinc-400 mt-2.5">
          {profile.handle || '@username'}
        </span>
      </div>

      {/* Stats row list */}
      <div className="flex justify-center gap-6 text-center mt-4 text-[13px]">
        <div>
          <span className="font-bold text-[16px] text-white block">{profile.following}</span>
          <span className="text-[11px] text-zinc-500 font-light">Following</span>
        </div>
        <div className="border-l border-zinc-800 h-6 my-auto"></div>
        <div>
          <span className="font-bold text-[16px] text-white block">{profile.followers}</span>
          <span className="text-[11px] text-zinc-500 font-light">Followers</span>
        </div>
        <div className="border-l border-zinc-800 h-6 my-auto"></div>
        <div>
          <span className="font-bold text-[16px] text-white block">
            {profile.likesCount || `${parseInt(profile.followers) ? Math.floor(parseInt(profile.followers) * 4.2) + 'K' : '3.8K'}`}
          </span>
          <span className="text-[11px] text-zinc-500 font-light">Likes</span>
        </div>
      </div>

      {/* Action Buttons list */}
      <div className="flex justify-center gap-2 px-6 mt-5">
        <button className="flex-1 bg-[#fe2c55] hover:bg-[#e11d48] text-white font-semibold py-2.5 rounded-lg text-[13.5px] transition shadow-lg">
          Follow
        </button>
        <button 
          type="button"
          onClick={onDMClick}
          className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold px-4 py-2.5 rounded-lg text-[13.5px] transition cursor-pointer"
        >
          Message
        </button>
        <button className="bg-zinc-800 hover:bg-zinc-700 text-white font-semibold px-3 py-2.5 rounded-lg text-[13.5px] transition">
          ▼
        </button>
      </div>

      {/* Biography Description */}
      <div className="px-6 text-center mt-4">
        <p className="text-[12.5px] text-zinc-200 whitespace-pre-line leading-relaxed">
          {profile.bio || '✨ Creator of visual mockups | Building full-stack layouts.'}
        </p>
        
        <div className="flex items-center justify-center gap-1.5 text-[#25f4ee] font-medium text-[12px] mt-2 cursor-pointer hover:underline">
          <Music2 className="w-3.5 h-3.5" />
          <span>Original Audio - {profile.displayName || 'Creator'}</span>
        </div>
      </div>

      {/* Grid Menu Tabs */}
      <div className="flex border-t border-zinc-900 justify-around text-center text-zinc-500 text-[13px] mt-6">
        <button className="py-2.5 border-b-2 border-white text-white flex-1 flex justify-center">
          <Grid className="w-5 h-5" />
        </button>
        <button className="py-2.5 hover:text-white flex-1 flex justify-center">
          <Heart className="w-5 h-5" />
        </button>
        <button className="py-2.5 hover:text-white flex-1 flex justify-center">
          <Lock className="w-5 h-5" />
        </button>
      </div>

      {/* Feed media container (Tiktok Video aspect style layout) */}
      <div className="grid grid-cols-3 gap-[1.5px] px-[1px] pt-[2px]">
        {posts.length === 0 ? (
          <div className="col-span-3 text-center py-10 text-zinc-600 font-light text-[12px]">
            No Video drafts posted yet.
          </div>
        ) : (
          posts.map((item) => (
            <div key={item.id} className="relative aspect-[3/4] bg-neutral-900 overflow-hidden group cursor-pointer border border-zinc-950">
              <img
                src={item.mediaUrl || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300'}
                alt="tiktok-post"
                className="w-full h-full object-cover transition transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with TikTok engagement info */}
              <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[11px] text-zinc-100 font-semibold drop-shadow">
                <Play className="w-3 h-3 fill-current" />
                <span>{item.likes}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
