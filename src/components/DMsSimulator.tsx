import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, SocialPlatform } from '../types';
import { 
  ArrowLeft, Send, Image, Smile, Phone, Video, Info, 
  Check, CheckCheck, VideoOff, Mic, MicOff, RotateCw, 
  Sparkles, PhoneOff, Camera, Monitor, Smartphone, Signal
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

interface ChatContact {
  name: string;
  avatarUrl: string;
  isVerified: boolean;
  status: string;
  initialMessages: Message[];
  botReplies: string[];
  videoStreamPlaceholder: string; // Thematic simulation asset or prompt
}

interface DMsSimulatorProps {
  platform: SocialPlatform;
  profile: UserProfile;
  onBack: () => void;
}

type VideoFilter = 'none' | 'grayscale' | 'cyberpunk' | 'aesthetic' | 'vintage' | 'infrared';

export default function DMsSimulator({ platform, profile, onBack }: DMsSimulatorProps) {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Video Call states
  const [isCallActive, setIsCallActive] = useState(false);
  const [isCallConnecting, setIsCallConnecting] = useState(false);
  const [isCallMuted, setIsCallMuted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<VideoFilter>('none');
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [videoTimer, setVideoTimer] = useState(0);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const brandColor = platform.brandColor || '#121622';
  const textColor = platform.textColor || '#ffffff';

  // Platform-specific mock contact data and thematic AI chats
  const getPlatformChatConfig = (): ChatContact => {
    switch (platform.id) {
      case 'instagram':
        return {
          name: 'Elena Rose (Aesthetic Agency)',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
          isVerified: true,
          status: 'Active 5m ago',
          initialMessages: [
            { id: '1', sender: 'them', text: 'Hey there! Just saw your stunning feed posts. We are absolutely obsessed with your visual style! 😍', timestamp: '9:41 AM' },
            { id: '2', sender: 'them', text: 'Are you open to doing a curated brand sponsorship mockup for our upcoming design release next month?', timestamp: '9:42 AM' }
          ],
          botReplies: [
            "That sounds like an incredible opportunity! Let's schedule a Zoom call to talk details.",
            "Awesome! Let me review your brand media kit. Can you send it over?",
            "Yes, definitely! I love collaborating with aesthetic creators.",
            "Perfect! Excited to connect more on this mockup campaign!"
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=480&q=80'
        };
      case 'twitter':
        return {
          name: 'Naval (Tech Founder)',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
          isVerified: true,
          status: 'Active now',
          initialMessages: [
            { id: '1', sender: 'them', text: 'nice product mockup you built. what is the stack? running fine', timestamp: '11:15 AM' },
            { id: '2', sender: 'them', text: 'let us talk about shipping faster and scale. keep up the work.', timestamp: '11:16 AM' }
          ],
          botReplies: [
            "good stuff. focus on clear value and zero friction.",
            "makes sense. typescript + esbuild bundles have great throughput.",
            "let's ship it. build in public.",
            "exactly. leverage code and media to build leverage without permission."
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=480&q=80'
        };
      case 'tiktok':
        return {
          name: 'The Hype Creator House',
          avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
          isVerified: true,
          status: 'Direct Message',
          initialMessages: [
            { id: '1', sender: 'them', text: 'Yooo! That last duet layout was insane! The engagement metrics are popping off ⚡', timestamp: 'Yesterday' },
            { id: '2', sender: 'them', text: 'We should film a quick video transition together next Tuesday. Let us do something viral!', timestamp: 'Yesterday' }
          ],
          botReplies: [
            "Let's goooo! I'm totally down. What music track should we use?",
            "That trends is crazy right now. Count me in!",
            "Perfect, let's sync up on the video editor drafts first.",
            "Yes! It's going to hit the For You Page instantly!"
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=480&q=80'
        };
      case 'linkedin':
        return {
          name: 'Victoria Vance (Executive Partner)',
          avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
          isVerified: false,
          status: 'InMail Specialist',
          initialMessages: [
            { id: '1', sender: 'them', text: 'Hello, I hope you are having an productive week. I am highly impressed by your professional record and background.', timestamp: 'Monday' },
            { id: '2', sender: 'them', text: 'We are seeking an advisory director for our technical profile development board. Would you be open to a confidential discussion?', timestamp: 'Monday' }
          ],
          botReplies: [
            "Thank you for reaching out, Victoria. I am indeed interested in learning more about the board scope.",
            "Please send additional resources or a brief of the responsibilities.",
            "I look forward to discussing how my experience fits this executive advisory role.",
            "Thanks. Let's direct sync calendar meetings."
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=480&q=80'
        };
      case 'youtube':
        return {
          name: 'Alex (Redroom Studio)',
          avatarUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150',
          isVerified: true,
          status: 'Creator Business',
          initialMessages: [
            { id: '1', sender: 'them', text: 'Hey! The audio mixing on your latest video showcase was extremely clean.', timestamp: '3:04 PM' },
            { id: '2', sender: 'them', text: 'Do you work with a specific editor, or did you handle the timelines yourself? Looking to collab!', timestamp: '3:05 PM' }
          ],
          botReplies: [
            "Appreciate the feedback, Alex! I actually handled the editing myself on a custom timeline.",
            "I'd love to connect on a video collaboration soon! Let's brainstorm ideas.",
            "Awesome, the video thumbnail was styled using our Studio generator presets.",
            "Sounds like a plan, let me know when your studio slots are open."
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=480&q=80'
        };
      case 'linktree':
        return {
          name: 'Pixel Support Agent',
          avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
          isVerified: false,
          status: 'Official Support',
          initialMessages: [
            { id: '1', sender: 'them', text: 'Welcome to Linktree Mockup Support! Your custom redirect boxes are currently active.', timestamp: 'Just Now' },
            { id: '2', sender: 'them', text: 'Let us know if you need help hooking up custom domain names or analytic trackers.', timestamp: 'Just Now' }
          ],
          botReplies: [
            "Thanks! How do I configure my analytics pixel ID?",
            "Can I run multiple micro-landing pages under this profile structure?",
            "Working wonderfully, the click simulation metrics are updating in real-time.",
            "Excellent support, thank you!"
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=480&q=80'
        };
      default:
        return {
          name: `Co-Creator (on ${platform.name})`,
          avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
          isVerified: false,
          status: `Direct Messenger`,
          initialMessages: [
            { id: '1', sender: 'them', text: `Hi there! I absolutely love what you are designing on your ${platform.name} profile here.`, timestamp: '10:00 AM' },
            { id: '2', sender: 'them', text: `Let us work together and cross-promote on our respective channels!`, timestamp: '10:01 AM' }
          ],
          botReplies: [
            "That's fantastic! I'm completely open to syndicating our content.",
            "Let's definitely keep in touch. Send me a link to your primary boards.",
            "Thanks for the support! This mockup hub is great for drafting.",
            "Absolutely! Perfect match."
          ],
          videoStreamPlaceholder: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=480&q=80'
        };
    }
  };

  const config = getPlatformChatConfig();

  // Load initial messages
  useEffect(() => {
    setMessages(config.initialMessages);
  }, [platform.id]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isCallActive]);

  // Video duration timer thread
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isCallActive && !isCallConnecting) {
      interval = setInterval(() => {
        setVideoTimer(prev => prev + 1);
      }, 1000);
    } else {
      setVideoTimer(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCallActive, isCallConnecting]);

  // Cleanup webcam stream on exit
  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 320, height: 320, facingMode: isFrontCamera ? 'user' : 'environment' }, 
        audio: false 
      });
      localStreamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      setHasCameraPermission(true);
    } catch (err) {
      console.warn('Webcam initiation failed, falling back to static animation simulation...', err);
      setHasCameraPermission(false);
    }
  };

  const stopWebcam = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }
  };

  // Switch camera between front and back
  const handleFlipCamera = async () => {
    setIsFrontCamera(prev => !prev);
    stopWebcam();
    setTimeout(() => {
      if (isCallActive && !isCallConnecting) {
        startWebcam();
      }
    }, 200);
  };

  const handleStartCall = () => {
    setIsCallConnecting(true);
    setIsCallActive(true);
    
    // Simulate dialling sound latency before answering
    setTimeout(() => {
      setIsCallConnecting(false);
      startWebcam();
    }, 1800);
  };

  const handleEndCall = () => {
    stopWebcam();
    setIsCallActive(false);
    setIsCallConnecting(false);
    
    // Append simulated call summary message to board
    const systemText = `📹 Real-time Video Call ended. Duration: ${formatTimer(videoTimer)}`;
    const systemMsg: Message = {
      id: Date.now().toString(),
      sender: 'them',
      text: systemText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, systemMsg]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate reply from contact
    setTimeout(() => {
      setIsTyping(false);
      const randomReply = config.botReplies[Math.floor(Math.random() * config.botReplies.length)];
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'them',
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 1400);
  };

  // Get active CSS image filters for real-time camera manipulation
  const getFilterCSS = () => {
    switch (activeFilter) {
      case 'grayscale':
        return { filter: 'grayscale(1) contrast(1.15) brightness(0.95)' };
      case 'cyberpunk':
        return { filter: 'hue-rotate(280deg) saturate(1.8) contrast(1.3) brightness(1.05)' };
      case 'aesthetic':
        return { filter: 'saturate(0.65) sepia(0.2) contrast(0.95) brightness(1.05)' };
      case 'vintage':
        return { filter: 'sepia(0.5) sienna(0.1) saturate(0.9) brightness(0.9)' };
      case 'infrared':
        return { filter: 'invert(1) hue-rotate(180deg) saturate(2)' };
      default:
        return {};
    }
  };

  const filtersList: { value: VideoFilter; label: string; icon: string }[] = [
    { value: 'none', label: 'Raw', icon: '📹' },
    { value: 'grayscale', label: 'Noir', icon: '🕶️' },
    { value: 'cyberpunk', label: 'Neon', icon: '⚡' },
    { value: 'aesthetic', label: 'Muse', icon: '🌸' },
    { value: 'vintage', label: 'Retro', icon: '🎞️' },
    { value: 'infrared', label: 'Heat', icon: '🔥' },
  ];

  return (
    <div className="bg-[#000000] text-white w-full h-full relative font-sans flex flex-col justify-between max-w-[390px] mx-auto select-none min-h-[580px] rounded-3xl overflow-hidden border border-neutral-900 shadow-2xl">
      
      {/* 1. STUNNING INTERACTIVE LIVE VIDEO CALL SCREEN OVERLAY */}
      {isCallActive && (
        <div className="absolute inset-0 bg-[#06080c] z-50 flex flex-col justify-between animate-fade-in text-white select-none">
          
          {/* Incoming Dialling Mode or Active Call Mode */}
          {isCallConnecting ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-pulse">
              <div className="relative mb-6">
                <img 
                  src={config.avatarUrl} 
                  alt={config.name}
                  className="w-24 h-24 rounded-full object-cover ring-4 ring-indigo-500/50"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-1 -right-1 p-2 bg-indigo-600 rounded-full animate-bounce">
                  <Signal className="w-5 h-5" />
                </span>
              </div>
              <h3 className="font-extrabold text-[18px] text-white">{config.name}</h3>
              <p className="text-[12px] text-indigo-400 mt-2 tracking-wider font-semibold animate-pulse">ESTABLISHING ENCRYPTED STREAM...</p>
            </div>
          ) : (
            // Full Active Video Layout
            <div className="flex-1 relative bg-zinc-950 overflow-hidden">
              
              {/* Remote Partner Feed: Absolute Background */}
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={config.videoStreamPlaceholder} 
                  alt={config.name} 
                  className="w-full h-full object-cover filter brightness-[0.7] saturate-[1.1]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent" />
              </div>

              {/* Real-time WebCam Floating Mini Window Layer (Picture-in-Picture) */}
              <div className="absolute top-12 right-4 w-[110px] h-[150px] bg-neutral-900 border-[1.5px] border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl z-30 transform hover:scale-105 active:scale-95 transition-all">
                {hasCameraPermission ? (
                  <video 
                    ref={localVideoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    style={getFilterCSS()}
                    className={`w-full h-full object-cover scale-x-[-1]`}
                  />
                ) : (
                  // Webcam fallback scanline simulation frame
                  <div className="w-full h-full flex flex-col justify-center items-center p-2 text-center bg-indigo-950/20 relative">
                    {/* Animated grid scanner lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[length:100%_4px,_3px_100%] pointer-events-none animate-pulse" />
                    <Camera className="w-6 h-6 text-indigo-400 animate-bounce mb-1" />
                    <span className="text-[8.5px] text-zinc-400 font-extrabold tracking-wider leading-none">LOCAL WEBCAM FEED</span>
                  </div>
                )}
                {/* Micro Label */}
                <span className="absolute bottom-1.5 left-1.5 text-[8px] bg-black/70 px-1.5 py-0.5 rounded-full text-zinc-300 backdrop-blur-[1px] font-bold">
                  You ({isFrontCamera ? 'Front' : 'Back'})
                </span>
              </div>

              {/* Call Top Header Details */}
              <div className="absolute top-10 left-4 z-20 flex flex-col text-left">
                <span className="font-extrabold text-[15px] text-white flex items-center gap-1">
                  {config.name}
                  {config.isVerified && <span className="w-3 h-3 bg-blue-500 text-[8px] rounded-full flex items-center justify-center font-bold">✓</span>}
                </span>
                <span className="text-[11.5px] text-emerald-400 font-medium tracking-tight mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                  Live Video ({formatTimer(videoTimer)})
                </span>
              </div>

              {/* Interactive Video Filter Matrix */}
              <div className="absolute bottom-28 inset-x-0 z-30 px-4">
                <span className="text-[9px] text-zinc-300 font-bold uppercase tracking-wider block mb-1 text-center bg-black/30 w-fit mx-auto px-2 py-0.5 rounded-full backdrop-blur-xs">
                  🎬 Selected Lens Filter style
                </span>
                <div className="flex gap-2.5 overflow-x-auto py-1 justify-start md:justify-center scrollbar-none">
                  {filtersList.map(filt => (
                    <button
                      key={filt.value}
                      type="button"
                      onClick={() => setActiveFilter(filt.value)}
                      className={`flex flex-col items-center flex-shrink-0 px-2 py-1.5 rounded-xl border transition ${
                        activeFilter === filt.value 
                          ? 'bg-indigo-600 border-indigo-400 text-white font-bold scale-105 shadow-md shadow-indigo-600/20' 
                          : 'bg-black/75 hover:bg-zinc-900 border-zinc-800 text-zinc-300 text-[11px]'
                      }`}
                    >
                      <span className="text-[14px] mb-0.5">{filt.icon}</span>
                      <span className="text-[9px]">{filt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Bottom Interactive Dial Controls */}
          <div className="p-6 bg-black border-t border-zinc-900 flex flex-col gap-4">
            <div className="flex items-center justify-around">
              {/* Mute Microphone button */}
              <button 
                type="button"
                onClick={() => setIsCallMuted(p => !p)}
                className={`p-3.5 rounded-full transition cursor-pointer flex items-center justify-center ${
                  isCallMuted ? 'bg-amber-600 hover:bg-amber-500' : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
                title={isCallMuted ? 'Unmute Audio' : 'Mute Audio'}
                disabled={isCallConnecting}
              >
                {isCallMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-zinc-300" />}
              </button>

              {/* End Call button */}
              <button 
                type="button"
                onClick={handleEndCall}
                className="p-4 bg-rose-600 hover:bg-[#ff1e39] rounded-full transition cursor-pointer flex items-center justify-center shadow-lg shadow-rose-600/35 transform active:scale-95"
                title="End Video Call"
              >
                <PhoneOff className="w-6 h-6 text-white" />
              </button>

              {/* Flip camera button */}
              <button 
                type="button"
                onClick={handleFlipCamera}
                className="p-3.5 bg-zinc-900 hover:bg-zinc-800 rounded-full transition cursor-pointer flex items-center justify-center"
                title="Flip Camera View"
                disabled={isCallConnecting}
              >
                <RotateCw className="w-5 h-5 text-zinc-300 animate-spin-slow" />
              </button>
            </div>
          </div>

        </div>
      )}

      {/* 2. CHAT FEED MODULE MAIN PANEL (Backdrop template) */}
      <div className="flex-1 flex flex-col justify-between h-full bg-[#000000]">
        
        {/* Top Message Header Nav */}
        <div 
          className="px-4 py-3 border-b border-zinc-900 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur z-40"
        >
          <div className="flex items-center gap-2.5">
            <button 
              onClick={onBack}
              className="p-1 hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-white transition cursor-pointer"
              title="Back to profile"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            
            <div className="relative">
              <img 
                src={config.avatarUrl} 
                alt={config.name} 
                className="w-8.5 h-8.5 rounded-full object-cover ring-2 ring-zinc-800"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border-2 border-black" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-[12.5px] text-white truncate max-w-[130px]">{config.name}</span>
                {config.isVerified && (
                  <span className="w-3 h-3 bg-blue-500 text-white rounded-full flex items-center justify-center p-[1px] transform scale-85">
                    <Check className="w-2 h-2 stroke-[4.5]" />
                  </span>
                )}
              </div>
              <span className="text-[9.5px] text-zinc-400 block -mt-1 font-light">{config.status}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-zinc-400">
            {/* Direct dial buttons */}
            <button
              onClick={handleStartCall}
              type="button"
              className="p-1.5 hover:bg-zinc-900 rounded-full text-zinc-400 hover:text-indigo-400 transition cursor-pointer"
              title="Simulate Voice Call"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={handleStartCall}
              type="button"
              className="p-1.5 bg-indigo-650/10 hover:bg-indigo-600 rounded-full text-indigo-400 hover:text-white transition cursor-pointer"
              title="Launch Live Video stream!"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages Feed window scrollbox */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#090b0e] scrollbar-none flex flex-col justify-start">
          <div className="text-center py-2">
            <div className="inline-block px-3 py-1 bg-zinc-900/60 border border-zinc-850 rounded-full text-[10px] text-zinc-400">
              🔒 End-to-End Encrypted Live Mock Chat
            </div>
            {/* Quick Helper button triggering live video to guarantee exposure */}
            <button 
              type="button" 
              onClick={handleStartCall}
              className="mt-2.5 mx-auto flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded-full text-[10.5px] text-white font-extrabold shadow-sm transition active:scale-95 cursor-pointer hover:shadow-indigo-550/20"
            >
              <Video className="w-3 h-3" />
              <span>Launch Live Video Call</span>
            </button>
          </div>

          {messages.map((msg) => {
            const isMe = msg.sender === 'me';
            return (
              <div 
                key={msg.id} 
                className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end ml-auto' : 'self-start items-start mr-auto'}`}
              >
                <div 
                  className={`px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed break-words ${
                    isMe 
                      ? 'rounded-tr-none text-white font-medium shadow-sm' 
                      : 'rounded-tl-none bg-zinc-900 text-zinc-100 border border-zinc-850'
                  }`}
                  style={{
                    backgroundColor: isMe ? brandColor : undefined,
                    color: isMe ? textColor : undefined
                  }}
                >
                  {msg.text}
                </div>
                <div className="flex items-center gap-1 mt-1 text-[8.5px] text-zinc-500 px-1 font-light">
                  <span>{msg.timestamp}</span>
                  {isMe && <CheckCheck className="w-2.5 h-2.5 text-indigo-400" />}
                </div>
              </div>
            );
          })}

          {/* Typing bubbles */}
          {isTyping && (
            <div className="flex items-center gap-1 max-w-[80%] self-start mr-auto bg-zinc-900/80 px-3.5 py-2.5 rounded-2xl rounded-tl-none border border-zinc-850">
              <span className="text-[11.5px] text-zinc-400 font-light flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" />
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce delay-150" />
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce delay-300" />
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Bottom action form */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-900 bg-black flex items-center gap-2">
          <div className="flex items-center gap-1 text-zinc-500">
            <button type="button" className="p-1.5 hover:text-zinc-300 transition hover:bg-zinc-900 rounded-full">
              <Image className="w-4 h-4 text-zinc-400" />
            </button>
            <button type="button" className="p-1.5 hover:text-zinc-300 transition hover:bg-zinc-900 rounded-full">
              <Smile className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Send message to ${config.name.split(' ')[0]}...`}
            className="flex-1 bg-zinc-900 border border-zinc-805 rounded-full px-4 py-2 text-[11.5px] text-white focus:outline-none focus:border-zinc-70 transition placeholder:text-zinc-500"
          />

          <button 
            type="submit"
            className="p-1.5 rounded-full cursor-pointer transition flex items-center justify-center active:scale-90"
            style={{ backgroundColor: brandColor, color: textColor }}
            disabled={!inputText.trim()}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
}
