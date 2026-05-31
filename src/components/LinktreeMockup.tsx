import React from 'react';
import { UserProfile } from '../types';
import { ExternalLink, Flame, ExternalLink as Launch, Globe, MessageSquare, Briefcase } from 'lucide-react';

interface LinktreeMockupProps {
  profile: UserProfile;
  onLinkClick?: (linkId: string) => void;
}

interface LinktreeMockupProps {
  profile: UserProfile;
  onLinkClick?: (linkId: string) => void;
  onDMClick?: () => void;
}

export default function LinktreeMockup({ profile, onLinkClick, onDMClick }: LinktreeMockupProps) {
  // Use the profile custom themeColor or default to an organic sage green
  const themeAccent = profile.themeColor || '#4ade80';

  return (
    <div id="linktree_mock" className="bg-[#0b0f19] text-white w-full rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 text-[14px] font-sans pb-12 transition-all duration-305 relative" style={{ background: `linear-gradient(135deg, #0e1220 0%, #05070d 100%)` }}>
      {/* Dynamic floating live chat trigger bottom right */}
      <button
        type="button"
        onClick={onDMClick}
        className="absolute bottom-5 right-5 w-11 h-11 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full flex items-center justify-center cursor-pointer shadow-lg transition active:scale-90 z-20"
        title="Open DMs Sim"
      >
        <MessageSquare className="w-5 h-5" style={{ color: themeAccent }} />
      </button>

      {/* Three dots micro utility header */}
      <div className="flex justify-between items-center px-6 py-4">
        <span className="text-[12px] text-zinc-500 tracking-wider">LINKTREE</span>
        <div className="w-[34px] h-[34px] rounded-full bg-zinc-900/80 hover:bg-zinc-800/80 border border-zinc-800 flex items-center justify-center cursor-pointer transition">
          <span className="text-zinc-300 font-bold">•••</span>
        </div>
      </div>

      {/* Main Brand Profile Core */}
      <div className="flex flex-col items-center px-6 mt-2 text-center">
        {/* Avatar badge */}
        <div className="w-[96px] h-[96px] rounded-full overflow-hidden border-2 shadow-2xl bg-zinc-900 mb-4" style={{ borderColor: themeAccent }}>
          <img
            src={profile.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
            alt="avatar"
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Handles Display text */}
        <div className="flex items-center gap-1.5 justify-center">
          <span className="font-bold text-[18px] tracking-tight">{profile.displayName || 'Display Name'}</span>
          {profile.isVerified && (
            <svg className="w-[15px] h-[15px]" viewBox="0 0 24 24" fill="currentColor" style={{ color: themeAccent }}>
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          )}
        </div>
        
        <span className="text-[13px] font-medium tracking-normal mt-1 opacity-75" style={{ color: themeAccent }}>
          {profile.handle || '@linktree_username'}
        </span>

        {/* Bio segment brief */}
        <p className="text-[12.5px] text-zinc-300 whitespace-pre-line mt-3 max-w-[280px] leading-relaxed">
          {profile.bio || 'Curated portfolio links and professional assets. Connect below!'}
        </p>
      </div>

      {/* Dynamic Link tree cards list */}
      <div className="px-6 mt-8 flex flex-col gap-3.5">
        {/* Pinned Direct Messaging Card */}
        <div 
          onClick={onDMClick}
          className="group relative w-full bg-indigo-950/20 hover:bg-indigo-950/30 border border-indigo-500/30 hover:border-indigo-400/50 py-3.5 px-4 rounded-xl flex items-center justify-between cursor-pointer transition transform active:scale-98 shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-[32px] h-[32px] rounded-full bg-indigo-950 flex items-center justify-center text-[15px] border border-indigo-500/50 relative">
              ✉️
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-zinc-950 animate-ping" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-[13.5px] text-white">
                Direct Chat & Live Video
              </div>
              <p className="text-[10px] text-zinc-400 leading-none mt-0.5">
                Simulate instant message stream now
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-indigo-600 text-[10px] text-white font-extrabold px-1.5 py-0.5 rounded-sm flex items-center gap-1">
              LIVE
            </span>
          </div>
        </div>

        {!profile.linktreeLinks || profile.linktreeLinks.length === 0 ? (
          <div className="text-center py-8 text-zinc-500 font-light border border-zinc-800/60 rounded-xl bg-zinc-900/30">
            No custom action links added yet. Use the Linktree configuration in the control panel.
          </div>
        ) : (
          profile.linktreeLinks.map((link) => (
            <div
              key={link.id}
              onClick={() => onLinkClick && onLinkClick(link.id)}
              className="group relative w-full bg-zinc-900/70 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700/80 py-3.5 px-4 rounded-xl flex items-center justify-between cursor-pointer transition transform active:scale-98 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-[32px] h-[32px] rounded-full bg-zinc-950 flex items-center justify-center text-[15px] border border-zinc-800" style={{ color: themeAccent }}>
                  🌐
                </div>
                <div className="text-left">
                  <div className="font-semibold text-[13.5px] text-white group-hover:text-amber-200 transition-colors">
                    {link.label || 'Action destination label'}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-light truncate max-w-[180px]">
                    {link.url || 'https://mywebsite.com'}
                  </div>
                </div>
              </div>

              {/* Click Counter engagement Badge */}
              <div className="flex items-center gap-2">
                <span className="bg-zinc-950/80 text-[10.5px] text-zinc-400 font-medium px-2 py-0.5 rounded-full border border-zinc-800 flex items-center gap-1 group-hover:text-[#4ade80] transition">
                  🔥 {link.clickCount || 0}
                </span>
                <Launch className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Mock logo footer branding */}
      <div className="mt-12 text-center">
        <a href="#" className="inline-flex items-center gap-1.5 opacity-40 hover:opacity-100 transition duration-300">
          <span className="text-[12px] font-bold text-white tracking-widest uppercase">Linktree</span>
        </a>
      </div>
    </div>
  );
}
