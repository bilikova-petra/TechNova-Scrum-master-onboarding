import Markdown from 'react-markdown';
import { useState, useMemo, useEffect, useRef } from 'react';
import { 
  RefreshCw, Users, Wrench, TriangleAlert, HeartPulse, Calendar,
  Search, X, ChevronDown, ExternalLink, ThumbsUp, ThumbsDown,
  MessageSquare, ArrowRight, ArrowLeft, Send, Sparkles, CheckCircle2,
  Eye, EyeOff, LogOut, PlayCircle, Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_CONTENT, TEAMS, DAY_1_STEPS, WEEK_1_STEPS, MONTH_1_STEPS, VIDEO_LIBRARY, VideoItem } from './constants';
import { FAQItem, Team, Section, Contact } from './types';
import { askAI, NOTEBOOK_URL } from './services/aiService';
import { WelcomeScreen } from './components/WelcomeScreen';
import { supabase } from './lib/supabase';
import { User } from '@supabase/supabase-js';

// --- Sub-components ---

const LoginScreen = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        setError(true);
      } else if (data.user) {
        // Update last seen
        await supabase
          .from('profiles')
          .update({ last_seen_at: new Date().toISOString() })
          .eq('id', data.user.id);
        
        onLogin(data.user);
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px] bg-white rounded-2xl shadow-2xl p-10"
      >
        <div className="flex flex-col items-center mb-8">
          <h1 className="font-display text-2xl font-bold text-navy tracking-tight">TechNova</h1>
          <p className="font-mono text-[11px] text-teal uppercase tracking-[0.08em] mt-1">
            Scrum Master Onboarding
          </p>
        </div>

        <h2 className="text-xl font-display font-semibold text-navy mb-6">Sign in to continue</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@technova.io"
              required
              className="w-full h-11 px-4 bg-surface border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
            />
          </div>

          <div className="space-y-1.5 relative">
            <input 
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full h-11 px-4 bg-surface border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-navy transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-teal hover:bg-teal-dim disabled:opacity-50 text-navy font-display font-semibold text-[15px] rounded-lg transition-all duration-150 active:scale-[0.98] flex items-center justify-center"
          >
            {loading ? (
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-navy rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-navy rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-navy rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            ) : 'Sign in'}
          </button>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-[13px] text-red-600 font-medium">Incorrect email or password. Try again.</p>
            </div>
          )}
        </form>
      </motion.div>
    </div>
  );
};

const TagPill = ({ label, type }: { label: string; type: 'tip' | 'resource' | 'warn' }) => {
  const styles = {
    tip: 'bg-highlight/10 text-orange border-highlight/20',
    resource: 'bg-teal-muted/10 text-teal-muted border-teal-muted/20',
    warn: 'bg-red-50 text-red-700 border-red-200'
  };
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${styles[type]} uppercase tracking-wider`}>
      {label}
    </span>
  );
};

const ContactCard = ({ contact }: { contact: Contact }) => (
  <div className="flex flex-col min-w-[200px] bg-surface/50 border border-border p-3 rounded-xl gap-2">
    <div className="flex items-center justify-between">
      <div 
        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
        style={{ backgroundColor: contact.color }}
      >
        {contact.initials}
      </div>
      {contact.team !== 'All' && (
        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${TEAMS.find(t => t.id === contact.team)?.color} text-white`}>
          {contact.team}
        </span>
      )}
    </div>
    <div>
      <h4 className="text-sm font-semibold text-navy">{contact.name}</h4>
      <p className="text-[11px] text-text-tertiary font-medium">{contact.role}</p>
    </div>
    <p className="text-[12px] text-text-secondary leading-relaxed">{contact.detail}</p>
    {contact.warn && (
      <div className="mt-1 flex items-center gap-1 text-[10px] text-warn-text font-bold uppercase">
        <TriangleAlert size={10} /> Needs coaching
      </div>
    )}
  </div>
);

const FAQAccordion = ({ 
  item, 
  isOpen, 
  onToggle, 
  onNavigate,
  isDimmed,
  isOpenedBefore,
  initialVote,
  onVote
}: { 
  item: FAQItem; 
  isOpen: boolean; 
  onToggle: () => void;
  onNavigate: (id: string) => void;
  isDimmed: boolean;
  isOpenedBefore?: boolean;
  initialVote?: 'helpful' | 'needs_update' | null;
  onVote: (vote: 'helpful' | 'needs_update') => void;
}) => {
  const [voted, setVoted] = useState<'helpful' | 'needs_update' | null>(initialVote || null);

  useEffect(() => {
    if (initialVote) setVoted(initialVote);
  }, [initialVote]);

  const getBorderColor = () => {
    if (item.tags.some(t => t.type === 'warn')) return '#C53030';
    if (item.tags.some(t => t.type === 'resource')) return '#00C9A7';
    if (item.tags.some(t => t.type === 'tip')) return '#ED8936';
    return '#E2E8F0';
  };

  const hasWarn = item.tags.some(t => t.type === 'warn');

  const handleVoteAction = (type: 'helpful' | 'needs_update') => {
    setVoted(type);
    onVote(type);
  };

  return (
    <div 
      id={`card-${item.id}`}
      className={`border border-border rounded-xl transition-all duration-300 relative overflow-hidden ${
        isOpen ? 'bg-white shadow-md ring-1 ring-teal/20' : 'bg-white/70 hover:bg-white'
      } ${isDimmed ? 'opacity-30 grayscale-[0.5]' : 'opacity-100'}`}
      style={{ borderLeft: `3px solid ${getBorderColor()}`, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
    >
      <button 
        onClick={onToggle}
        className="w-full text-left p-4 pr-12 flex items-center justify-between gap-4 relative faq-q"
      >
        <span className={`text-[15px] font-semibold transition-colors ${isOpen ? 'text-teal' : 'text-navy'}`}>
          {item.question}
        </span>
        <div className="flex items-center gap-3">
          {isOpenedBefore && (
            <span className="text-[11px] text-[#00C9A7] font-bold">✓</span>
          )}
          {hasWarn && !isOpen && (
            <div className="w-1.5 h-1.5 rounded-full bg-[#C53030] shadow-[0_0_8px_rgba(197,48,48,0.5)]" />
          )}
          <ChevronDown size={18} className={`text-text-tertiary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 border-t border-border">
              <div className="flex flex-wrap gap-2 mb-4">
                {item.tags.map(tag => (
                  <div key={tag.label}>
                    <TagPill label={tag.label} type={tag.type} />
                  </div>
                ))}
              </div>
              
              <div className="text-[14px] text-text-secondary leading-[1.7] whitespace-pre-line mb-6">
                {item.answer}
              </div>

              {item.contacts && item.contacts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  {item.contacts.map(c => (
                    <div key={c.name}>
                      <ContactCard contact={c} />
                    </div>
                  ))}
                </div>
              )}

              {(item.jiraChips || item.slackChips || item.link) && (
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  {item.jiraChips?.map(chip => (
                    <span key={chip} className="font-mono text-[11px] bg-card-blue/10 text-teal-dark px-2 py-1 rounded-md border border-border">
                      {chip}
                    </span>
                  ))}
                  {item.slackChips?.map(chip => (
                    <span key={chip} className="font-mono text-[11px] bg-teal-muted/10 text-teal-muted px-2 py-1 rounded-md border border-teal-muted/20">
                      {chip}
                    </span>
                  ))}
                  {item.link && (
                    <a 
                      href={item.link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-orange text-xs flex items-center gap-1 border-b border-orange/30 hover:border-orange transition-all"
                    >
                      <ExternalLink size={12} />
                      {item.link.text}
                    </a>
                  )}
                </div>
              )}

              {item.relatedIds && item.relatedIds.length > 0 && (
                <div className="mb-6">
                  <p className="text-[11px] uppercase font-bold text-text-tertiary tracking-widest mb-2">Related questions</p>
                  <div className="flex flex-wrap gap-2">
                    {item.relatedIds.map(id => (
                      <button 
                        key={id} 
                        onClick={() => onNavigate(id)}
                        className="text-[11px] px-3 py-1 rounded-full border border-border text-text-secondary hover:border-orange hover:text-orange transition-all"
                      >
                        Jump to answer
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-text-tertiary">Helpful?</span>
                  {voted ? (
                    <span className="text-[12px] text-success-text font-medium flex items-center gap-1">
                      {voted === 'helpful' ? 'Thanks!' : 'Flagged for content review. Thank you.'}
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleVoteAction('helpful')}
                        className="p-1.5 rounded-md border border-border hover:bg-success-bg hover:border-success-border text-text-tertiary hover:text-success-text transition-all hbtn"
                        data-vote="helpful"
                      >
                        <ThumbsUp size={14} />
                      </button>
                      <button 
                        onClick={() => handleVoteAction('needs_update')}
                        className="p-1.5 rounded-md border border-border hover:bg-warn-bg hover:border-warn-border text-text-tertiary hover:text-warn-text transition-all hbtn"
                        data-vote="needs_update"
                      >
                        <ThumbsDown size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const VideoCard = ({ 
  video, 
  onAsk, 
  isWatched, 
  onWatch 
}: { 
  video: VideoItem; 
  onAsk: (prefill: string) => void;
  isWatched: boolean;
  onWatch: (videoId: string) => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoId = video.youtubeUrl.split('v=')[1]?.split('&')[0];
  const [thumbUrl, setThumbUrl] = useState(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`);
  const qualities = ['maxresdefault', 'sddefault', 'hqdefault', 'mqdefault'];
  const [qualityIndex, setQualityIndex] = useState(0);

  const tryNextQuality = () => {
    if (qualityIndex < qualities.length - 1) {
      const nextIndex = qualityIndex + 1;
      setQualityIndex(nextIndex);
      setThumbUrl(`https://img.youtube.com/vi/${videoId}/${qualities[nextIndex]}.jpg`);
    }
  };

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth === 120 && img.naturalHeight === 90) {
      tryNextQuality();
    }
  };

  const handleWatch = () => {
    window.open(video.youtubeUrl, '_blank');
    if (video.inKnowledgeBase) {
      onWatch(video.id);
    }
  };

  return (
    <div 
      className={`bg-white border border-border rounded-[14px] overflow-hidden group flex flex-col h-full transition-opacity duration-300 ${
        isWatched && video.inKnowledgeBase ? 'opacity-80' : 'opacity-100'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Thumbnail */}
      <div 
        className="relative aspect-video overflow-hidden cursor-pointer bg-navy"
        onClick={handleWatch}
      >
        <img 
          src={thumbUrl} 
          onLoad={handleLoad}
          onError={tryNextQuality}
          alt={video.title}
          className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Watched Indicator Overlay */}
        {isWatched && video.inKnowledgeBase && (
          <div className="absolute top-3 right-3 z-30 bg-[#00C9A7] text-navy rounded-full p-1 shadow-lg border border-navy/10 animate-in fade-in zoom-in duration-300">
            <CheckCircle2 size={16} />
          </div>
        )}

        {/* Hover Overlay */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="absolute inset-0 bg-teal/15 z-10"
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <motion.div 
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.15 }}
            className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
          >
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-teal border-b-[8px] border-b-transparent ml-1" />
          </motion.div>
        </div>
        
        {/* Channel Avatar */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 z-20">
          <div className="w-6 h-6 rounded-full bg-navy border border-teal text-[8px] font-bold text-teal flex items-center justify-center select-none">
            {video.initials}
          </div>
        </div>

        {/* Duration Pill */}
        <div className="absolute bottom-3 right-3 bg-black/70 px-1.5 py-0.5 rounded text-[10px] text-white font-medium select-none z-20">
          {video.duration}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4">
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-[4px] tracking-wider uppercase ${
            video.source === 'Vibhor Chandel' ? 'bg-[#00C9A7] text-navy' : 'bg-navy text-white'
          }`}>
            {video.source}
          </span>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${video.inKnowledgeBase ? 'bg-[#00C9A7]' : 'bg-text-tertiary'}`} />
            <span className={`text-[11px] font-medium ${video.inKnowledgeBase ? 'text-[#00C9A7]' : 'text-text-tertiary'}`}>
              {video.inKnowledgeBase ? 'In your knowledge base' : 'Not in knowledge base'}
            </span>
          </div>
        </div>

        <h3 className="mt-[10px] text-[14px] font-semibold text-navy leading-[1.35] line-clamp-2 min-h-[38px]">
          {video.title}
        </h3>

        <div 
          className="overflow-hidden transition-all duration-250 ease-in-out"
          style={{ maxHeight: isHovered ? '200px' : '60px' }}
        >
          <p className="mt-[6px] text-[12px] text-text-secondary leading-[1.6] line-clamp-default">
            {video.description}
          </p>
        </div>

        <div className="mt-auto pt-3 flex flex-wrap gap-2">
          <button 
            onClick={handleWatch}
            className="h-8 px-3 border border-navy text-navy text-[12px] font-semibold rounded-md hover:bg-navy/5 transition-all flex items-center gap-1.5 focus:ring-2 focus:ring-navy/20 outline-none"
          >
            Watch on YouTube
            <ArrowRight size={12} />
          </button>
          {video.inKnowledgeBase && video.askPrefill && (
            <button 
              onClick={() => onAsk(video.askPrefill!)}
              className="h-8 px-3 bg-teal text-navy text-[12px] font-bold rounded-md hover:bg-teal-dim transition-all"
            >
              Ask about this video
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const VideoLibrarySection = ({ 
  onAsk, 
  watchedVideos, 
  onWatch 
}: { 
  onAsk: (prefill: string) => void;
  watchedVideos: string[];
  onWatch: (videoId: string) => void;
}) => {
  return (
    <div className="space-y-12">
      {VIDEO_LIBRARY.map((group, idx) => (
        <div key={idx} className="space-y-6">
          {/* Labelled Divider */}
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-border" />
            <span className="text-[11px] font-bold text-text-tertiary uppercase tracking-[0.1em] whitespace-nowrap">
              {group.section}
            </span>
            <div className="h-[1px] flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
            {group.videos.map(video => (
              <VideoCard 
                key={video.id} 
                video={video} 
                onAsk={onAsk} 
                isWatched={watchedVideos.includes(video.id)}
                onWatch={onWatch}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [openedCards, setOpenedCards] = useState<string[]>([]);
  const [watchedVideos, setWatchedVideos] = useState<string[]>([]);
  const [userVotes, setUserVotes] = useState<{ [key: string]: 'helpful' | 'needs_update' }>({});
  const [sessionId] = useState(crypto.randomUUID());

  const [showWelcome, setShowWelcome] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(FAQ_CONTENT[0].id);
  const [activeTeamFilters, setActiveTeamFilters] = useState<Team[]>([]);
  const [activeTimeFilters, setActiveTimeFilters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const [showQuickStart, setShowQuickStart] = useState(false);
  const [activeGuideType, setActiveGuideType] = useState<'day' | 'week' | 'month'>('day');
  const [quickStartStep, setQuickStartStep] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ 
    role: 'user' | 'model', 
    text: string,
    feedback?: 'up' | 'down',
    feedbackText?: string,
    feedbackSubmitted?: boolean
  }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState<{ [key: number]: string }>({});
  const [isTyping, setIsTyping] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const scrollRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- Supabase Logic ---

  useEffect(() => {
    async function initAuth() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setCurrentUser(session.user);
          await updateLastSeen(session.user.id);
          await loadVideoProgress(); // Load video progress on init if already authed
        }
      } catch (err) {
        console.error('Initial auth check failed:', err);
      } finally {
        setAuthLoading(false);
      }
    }
    initAuth();
  }, []);

  const updateLastSeen = async (userId: string) => {
    try {
      await supabase
        .from('profiles')
        .update({ last_seen_at: new Date().toISOString() })
        .eq('id', userId);
    } catch (err) {
      console.error('Update last seen failed:', err);
    }
  };

  const onFAQAppLoad = async () => {
    if (!currentUser) return;
    await Promise.all([
      loadProgress(),
      loadVideoProgress(),
      loadVotes(),
      loadChatHistory()
    ]);
  };

  const loadProgress = async () => {
    try {
      if (!currentUser) return;
      const { data } = await supabase
        .from('faq_progress')
        .select('card_id')
        .eq('user_id', currentUser.id);

      if (data) {
        setOpenedCards(data.map(row => row.card_id));
      }
    } catch (err) {
      console.error('Load progress failed:', err);
    }
  };

  const loadVideoProgress = async () => {
    try {
      if (!currentUser) return;
      const { data } = await supabase
        .from('video_progress')
        .select('video_id')
        .eq('user_id', currentUser.id);

      if (data) {
        setWatchedVideos(data.map(row => row.video_id));
      }
    } catch (err) {
      console.error('Load video progress failed:', err);
    }
  };

  const trackVideoView = async (videoId: string) => {
    try {
      if (!currentUser) return;
      
      // Optimistic UI update
      if (!watchedVideos.includes(videoId)) {
        setWatchedVideos(prev => [...prev, videoId]);
      }

      const { data: existing } = await supabase
        .from('video_progress')
        .select('id')
        .eq('user_id', currentUser.id)
        .eq('video_id', videoId)
        .single();

      if (!existing) {
        await supabase
          .from('video_progress')
          .insert({
            user_id: currentUser.id,
            video_id: videoId,
            watched_at: new Date().toISOString()
          });
      }
    } catch (err) {
      console.error('Track video view failed:', err);
    }
  };

  const loadVotes = async () => {
    try {
      if (!currentUser) return;
      const { data } = await supabase
        .from('votes')
        .select('card_id, vote')
        .eq('user_id', currentUser.id);

      if (data) {
        const voteMap: { [key: string]: 'helpful' | 'needs_update' } = {};
        data.forEach(row => {
          voteMap[row.card_id] = row.vote;
        });
        setUserVotes(voteMap);
      }
    } catch (err) {
      console.error('Load votes failed:', err);
    }
  };

  const loadChatHistory = async () => {
    try {
      if (!currentUser) return;
      const { data } = await supabase
        .from('chat_history')
        .select('role, content, created_at')
        .eq('user_id', currentUser.id)
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true })
        .limit(20);

      if (data && data.length > 0) {
        const historyMessages = data.map(msg => ({
          role: msg.role === 'assistant' ? 'model' : 'user' as 'user' | 'model',
          text: msg.content
        }));
        setChatMessages(historyMessages);
      }
    } catch (err) {
      console.error('Load chat history failed:', err);
    }
  };

  const trackCardOpen = async (cardId: string, section: string) => {
    try {
      if (!currentUser) return;
      
      const { data: existing } = await supabase
        .from('faq_progress')
        .select('id, open_count')
        .eq('user_id', currentUser.id)
        .eq('card_id', cardId)
        .single();

      if (existing) {
        await supabase
          .from('faq_progress')
          .update({
            open_count: existing.open_count + 1,
            last_opened_at: new Date().toISOString()
          })
          .eq('id', existing.id);
      } else {
        await supabase
          .from('faq_progress')
          .insert({
            user_id: currentUser.id,
            card_id: cardId,
            section: section
          });
        setOpenedCards(prev => [...prev, cardId]);
      }
    } catch (err) {
      console.error('Track card open failed:', err);
    }
  };

  const submitVote = async (cardId: string, section: string, vote: 'helpful' | 'needs_update') => {
    try {
      if (!currentUser) return;
      
      const { error } = await supabase
        .from('votes')
        .upsert({
          user_id: currentUser.id,
          card_id: cardId,
          section: section,
          vote: vote,
          voted_at: new Date().toISOString()
        }, {
          onConflict: 'user_id, card_id'
        });

      if (!error) {
        setUserVotes(prev => ({ ...prev, [cardId]: vote }));
      }
    } catch (err) {
      console.error('Submit vote failed:', err);
    }
  };

  const saveMessage = async (role: 'user' | 'assistant', content: string) => {
    try {
      if (!currentUser) return;
      await supabase
        .from('chat_history')
        .insert({
          user_id: currentUser.id,
          session_id: sessionId,
          role: role,
          content: content
        });
    } catch (err) {
      console.error('Save message failed:', err);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  const returnToWelcome = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setShowWelcome(true);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 400);
  };

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping]);

  const allItems = useMemo(() => {
    return FAQ_CONTENT.flatMap(section => section.items.map(item => ({ ...item, sectionId: section.id })));
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allItems.filter(item => 
      item.question.toLowerCase().includes(q) || 
      item.answer.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery, allItems]);

  const handleNavigate = (itemId: string) => {
    const item = allItems.find(i => i.id === itemId);
    if (item) {
      setActiveSection(item.sectionId);
      setOpenCardId(itemId);
      setSearchQuery('');
      setShowSearchResults(false);
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSendMessage = async (forceQuery?: string) => {
    const userMessage = (forceQuery || chatInput).trim();
    if (!userMessage || isTyping) return;

    setChatMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    if (!forceQuery) setChatInput('');
    setIsTyping(true);
    
    // Persist user message
    await saveMessage('user', userMessage);

    const history = chatMessages.map(m => ({ 
      role: m.role === 'user' ? 'user' : 'model' as any, 
      parts: [{ text: m.text }] as any 
    }));
    
    const aiResponse = await askAI(userMessage, history);
    setChatMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsTyping(false);

    // Persist assistant message
    await saveMessage('assistant', aiResponse);
  };

  useEffect(() => {
    const handleAutoSubmit = (e: any) => {
      if (e.detail?.query) {
        handleSendMessage(e.detail.query);
      } else if (chatInput.trim()) {
        handleSendMessage();
      }
    };
    document.addEventListener('auto-submit-chat', handleAutoSubmit);
    return () => document.removeEventListener('auto-submit-chat', handleAutoSubmit);
  }, [handleSendMessage, chatInput]);

  const handleFeedback = (index: number, type: 'up' | 'down') => {
    setChatMessages(prev => prev.map((msg, i) => 
      i === index ? { ...msg, feedback: type } : msg
    ));
  };

  const submitFeedback = (index: number) => {
    const msg = chatMessages[index];
    const text = feedbackInput[index] || '';
    
    // Log feedback for content owners
    console.log('AI Response Feedback Logged:', {
      question: chatMessages[index - 1]?.text, // Previous user message
      response: msg.text,
      rating: msg.feedback,
      comment: text,
      timestamp: new Date().toISOString()
    });

    setChatMessages(prev => prev.map((msg, i) => 
      i === index ? { ...msg, feedbackText: text, feedbackSubmitted: true } : msg
    ));

    // Clear feedback input for this index
    setFeedbackInput(prev => {
      const next = { ...prev };
      delete next[index];
      return next;
    });
  };

  const currentGuideSteps = useMemo(() => {
    switch (activeGuideType) {
      case 'day': return DAY_1_STEPS;
      case 'week': return WEEK_1_STEPS;
      case 'month': return MONTH_1_STEPS;
      default: return DAY_1_STEPS;
    }
  }, [activeGuideType]);

  const currentQuickStartItem = useMemo(() => {
    const itemId = currentGuideSteps[quickStartStep];
    return allItems.find(i => i.id === itemId);
  }, [quickStartStep, allItems, currentGuideSteps]);

  const sidebarItems = [
    { id: 'how-we-do-scrum', label: 'How we do Scrum', icon: RefreshCw },
    { id: 'team-topology', label: 'Team topology', icon: Users },
    { id: 'tools-access', label: 'Tools and access', icon: Wrench },
    { id: 'impediments-escalation', label: 'Impediments', icon: TriangleAlert },
    { id: 'team-health', label: 'Team health', icon: HeartPulse },
    { id: '30-60-90-days', label: '30-60-90 days', icon: Calendar },
    { id: 'video-library', label: 'Video library', icon: PlayCircle },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'RefreshCw': return <RefreshCw size={18} />;
      case 'Users': return <Users size={18} />;
      case 'Wrench': return <Wrench size={18} />;
      case 'TriangleAlert': return <TriangleAlert size={18} />;
      case 'HeartPulse': return <HeartPulse size={18} />;
      case 'Calendar': return <Calendar size={18} />;
      case 'PlayCircle': return <PlayCircle size={18} />;
      case 'Play': return <Play size={18} />;
      default: return null;
    }
  };

  const handleEnterApp = () => {
    setIsTransitioning(true);
    setTimeout(async () => {
      setShowWelcome(false);
      window.scrollTo(0, 0);
      await onFAQAppLoad();
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 400);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 bg-teal rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-teal rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-teal rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <LoginScreen onLogin={(user) => { setCurrentUser(user); }} />;
  }

  if (showWelcome) {
    return (
      <div className="bg-teal-dark min-h-screen selection:bg-teal/30">
        <WelcomeScreen onEnter={handleEnterApp} />
        <AnimatePresence>
          {isTransitioning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-navy z-[9999]"
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence>
        {isTransitioning && (
          <motion.div 
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-navy z-[9999]"
          />
        )}
      </AnimatePresence>
      <div className="flex h-screen w-full bg-white overflow-hidden text-navy font-sans">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex w-80 flex-col bg-navy border-r border-white/5 z-30">
          <div 
            onClick={returnToWelcome}
            title="Return to welcome page"
            className="p-8 pb-4 cursor-pointer group flex flex-col items-start"
          >
            <h1 className="font-display text-[18px] font-semibold text-white tracking-tight group-hover:text-teal transition-colors duration-150">
              TechNova
            </h1>
            <p className="font-mono text-[11px] text-teal uppercase tracking-[0.08em] mt-1">
              Scrum Master Onboarding
            </p>
          </div>

          <div className="px-6 py-4">
            <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] mb-3 px-1">Filter by team</h3>
            <div className="flex flex-wrap gap-2">
              {TEAMS.map(team => {
                const isActive = activeTeamFilters.includes(team.id as Team);
                return (
                  <button
                    key={team.id}
                    onClick={() => {
                      setActiveTeamFilters(prev => 
                        prev.includes(team.id as Team) 
                          ? prev.filter(t => t !== team.id) 
                          : [...prev, team.id as Team]
                      );
                    }}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all duration-200 border cursor-pointer active:scale-95 select-none ${
                      isActive 
                        ? `${team.id === 'Orion' ? 'bg-[#4299E1]' : team.id === 'Pulsar' ? 'bg-[#ED8936]' : 'bg-[#00C9A7]'} text-navy border-transparent shadow-lg shadow-black/20 ring-1 ring-white/20` 
                        : `bg-transparent text-white/50 border-white/10 hover:border-white/40 hover:text-white hover:bg-white/5`
                    }`}
                  >
                    {team.label}
                  </button>
                );
              })}
            </div>
            {activeTeamFilters.length > 0 && (
              <div className="mt-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-teal animate-pulse" />
                  <span className="text-[10px] text-teal/80 font-bold uppercase tracking-wider">
                    {activeTeamFilters.length === 1 ? `Viewing ${activeTeamFilters[0]}` : `${activeTeamFilters.length} teams active`}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveTeamFilters([])}
                  className="text-[10px] text-white/40 hover:text-teal font-bold uppercase tracking-wider transition-colors"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          <nav className="flex-1 px-0 py-6 flex flex-col gap-1 overflow-y-auto no-scrollbar">
            {sidebarItems.map(item => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveSection(item.id); setOpenCardId(null); scrollRef.current?.scrollTo(0, 0); }}
                  className={`flex items-center gap-3 px-8 py-3.5 text-[13px] font-semibold transition-all duration-200 group relative ${
                    isActive 
                    ? 'bg-teal/10 text-white' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-teal" />}
                  <item.icon size={18} className={isActive ? 'text-teal' : 'text-white/40 group-hover:text-white/70'} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="p-6 pb-4">
              <button 
                onClick={() => setShowChat(true)}
                className="w-full bg-teal hover:bg-teal-dim text-navy font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-150 hover:scale-[1.01] shadow-lg shadow-teal/10 active:scale-[0.98]"
              >
                <Sparkles size={18} />
                Ask Internal Knowledge
              </button>
            </div>
            <div className="px-6 pb-8">
              <div className="h-[0.5px] w-full bg-white/10 mb-4" />
              <div className="flex flex-col gap-3">
                <button 
                  onClick={returnToWelcome}
                  className="flex items-center gap-2 text-white/40 hover:text-teal transition-all duration-200 group"
                >
                  <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                  <span className="text-xs font-medium">Back to welcome</span>
                </button>
                <button 
                  onClick={handleSignOut}
                  className="flex items-center gap-2 text-white/20 hover:text-teal transition-all duration-200"
                >
                  <LogOut size={12} />
                  <span className="text-[12px] font-medium">Sign out</span>
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-lilac/30">
          {/* Top Bar */}
          <header className="h-20 border-b border-border flex items-center px-6 md:px-10 bg-white/80 glass-backdrop sticky top-0 z-20 gap-6">
            <div className="flex-1 relative group">
              <Search size={16} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-teal' : 'text-text-tertiary'}`} />
              <input 
                type="text" 
                placeholder="Search questions, people, teams, or tools..."
                value={searchQuery}
                onChange={(e) => { 
                  setSearchQuery(e.target.value); 
                  setShowSearchResults(true); 
                  setSelectedIndex(-1);
                }}
                onFocus={() => setShowSearchResults(searchQuery.length >= 2)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIndex(prev => Math.min(prev + 1, searchResults.length - 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIndex(prev => Math.max(prev - 1, 0));
                  } else if (e.key === 'Enter') {
                    if (selectedIndex >= 0 && searchResults[selectedIndex]) {
                      handleNavigate(searchResults[selectedIndex].id);
                      setShowSearchResults(false);
                    }
                  } else if (e.key === 'Escape') {
                    setShowSearchResults(false);
                    (e.target as any).blur();
                  }
                }}
                className="w-full pl-12 pr-10 py-3 bg-surface border border-transparent rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:bg-white focus:border-teal transition-all"
              />
              {searchQuery && (
                <button 
                  onClick={() => { setSearchQuery(''); setShowSearchResults(false); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-navy p-1"
                >
                  <X size={14} />
                </button>
              )}

              {/* Search Suggestions Dropdown */}
              <AnimatePresence>
                {showSearchResults && searchQuery.length >= 2 && (
                  <>
                    <div className="fixed inset-0" onClick={() => setShowSearchResults(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-border rounded-xl shadow-2xl overflow-hidden z-50 py-2 max-h-[400px] overflow-y-auto no-scrollbar"
                    >
                      {searchResults.length > 0 ? (
                        searchResults.map((item, idx) => (
                          <button
                            key={item.id}
                            onClick={() => { handleNavigate(item.id); setShowSearchResults(false); }}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={`w-full text-left px-5 py-3 transition-colors border-b border-border last:border-0 group ${
                              idx === selectedIndex ? 'bg-surface' : 'hover:bg-surface'
                            }`}
                          >
                            <p className={`text-[13px] font-semibold transition-colors mb-1 ${idx === selectedIndex ? 'text-teal' : 'text-navy group-hover:text-teal'}`}>{item.question}</p>
                            <p className="text-[11px] text-text-tertiary uppercase font-bold tracking-wider">
                              {FAQ_CONTENT.find(s => s.id === item.sectionId)?.title}
                            </p>
                          </button>
                        ))
                      ) : (
                        <div className="px-5 py-6 text-center">
                          <p className="text-sm text-text-secondary font-medium mb-1">No results for "{searchQuery}"</p>
                          <p className="text-[12px] text-text-tertiary">Try a person's name, team name, or process term.</p>
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </header>

          {/* Content Section */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-6 md:px-10 py-8 no-scrollbar"
          >
            <div className="max-w-3xl">
              <div className="flex items-start gap-4 mb-8 h-12">
                <div className="w-8 h-8 flex-shrink-0 bg-navy rounded-full text-white flex items-center justify-center">
                  {activeSection === 'video-library' ? <Play size={18} /> : getIcon(FAQ_CONTENT.find(s => s.id === activeSection)!.icon)}
                </div>
                <div>
                  <h2 className="text-[20px] font-semibold text-navy tracking-tight leading-tight">
                    {activeSection === 'video-library' ? 'Video library' : FAQ_CONTENT.find(s => s.id === activeSection)?.title}
                  </h2>
                  <p className="text-[13px] text-text-secondary mt-1 max-w-xl">
                    {activeSection === 'how-we-do-scrum' && 'The TechNova version of the framework - not the Scrum Guide version.'}
                    {activeSection === 'team-topology' && 'Who holds influence at TechNova - formally and informally.'}
                    {activeSection === 'tools-access' && 'Jira, Confluence, Slack - and how to get access to all of it on day one.'}
                    {activeSection === 'impediments-escalation' && 'Your mandate at TechNova and how to escalate cleanly.'}
                    {activeSection === 'team-health' && 'The real picture of each team\'s psychological safety.'}
                    {activeSection === '30-60-90-days' && 'Actionable orientation for your first three months.'}
                    {activeSection === 'video-library' && 'Curated videos from Vibhor Chandel and Scrum.org. Watch on YouTube or ask questions about any video in the knowledge base.'}
                  </p>
                </div>
              </div>

              {activeSection !== 'video-library' ? (
                <>
                  {/* Day/Week/Month Filter row */}
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] font-medium text-text-tertiary">Show me what matters:</span>
                      <div className="flex gap-2">
                        {['day', 'week', 'month'].map(type => {
                          const isActive = activeTimeFilters.includes(type);
                          return (
                            <button
                              key={type}
                              onClick={() => {
                                setActiveTimeFilters(prev => 
                                  prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
                                );
                              }}
                              className={`px-4 py-1.5 rounded-full text-[12px] font-bold transition-all duration-200 flex items-center gap-2 group ${
                                isActive 
                                ? 'bg-navy text-white' 
                                : 'bg-transparent text-text-secondary border border-border hover:border-navy/50'
                              }`}
                            >
                              {type === 'day' ? 'Day 1' : type === 'week' ? 'Week 1' : 'Month 1'}
                              {isActive && <X size={12} className="opacity-60 group-hover:opacity-100" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {FAQ_CONTENT.find(s => s.id === activeSection)?.items
                      .map((item, idx) => {
                        // Complexity of filtering logic
                        const query = searchQuery.toLowerCase().trim();
                        const matchesQuery = !query || 
                          item.question.toLowerCase().includes(query) || 
                          item.answer.toLowerCase().includes(query) ||
                          item.contacts?.some(c => c.name.toLowerCase().includes(query) || c.team?.toLowerCase().includes(query)) ||
                          item.jiraChips?.some(c => c.toLowerCase().includes(query)) ||
                          item.slackChips?.some(c => c.toLowerCase().includes(query));

                        const matchesTeam = activeTeamFilters.length === 0 || 
                          activeTeamFilters.some(tf => 
                            item.team === tf || 
                            (item.team === 'All') ||
                            item.contacts?.some(c => c.team === tf || c.team === 'All') ||
                            item.question.toLowerCase().includes(tf.toLowerCase()) ||
                            item.tags.some(tag => tag.label.toLowerCase().includes(tf.toLowerCase()))
                          );

                        const matchesTime = activeTimeFilters.length === 0 ||
                          activeTimeFilters.some(tf => {
                            if (tf === 'day') return DAY_1_STEPS.includes(item.id);
                            if (tf === 'week') return WEEK_1_STEPS.includes(item.id);
                            if (tf === 'month') return MONTH_1_STEPS.includes(item.id);
                            return false;
                          });

                        const isDimmed = !matchesQuery || !matchesTeam || !matchesTime;

                        return (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            style={{ scale: !isDimmed && (activeTimeFilters.length > 0 || activeTeamFilters.length > 0) ? 1.005 : 1 }}
                            className="transition-transform duration-300"
                          >
                            <FAQAccordion 
                              item={item} 
                              isOpen={openCardId === item.id}
                              onToggle={() => {
                                const newValue = openCardId === item.id ? null : item.id;
                                setOpenCardId(newValue);
                                if (newValue) {
                                  trackCardOpen(item.id, activeSection);
                                }
                              }}
                              onNavigate={handleNavigate}
                              isDimmed={isDimmed}
                              isOpenedBefore={openedCards.includes(item.id)}
                              initialVote={userVotes[item.id]}
                              onVote={(vote) => submitVote(item.id, activeSection, vote)}
                            />
                          </motion.div>
                        );
                      })}
                  </div>
                </>
              ) : (
                <VideoLibrarySection 
                  watchedVideos={watchedVideos}
                  onWatch={trackVideoView}
                  onAsk={(prefill) => {
                    setChatInput(prefill);
                    setShowChat(true);
                    // We don't auto-submit here as per instructions "opens the AI chat panel and pre-fills... and auto-submits it."
                    // Wait, the user said "auto-submits it". Okay, I should call handleSendMessage too.
                    setTimeout(() => {
                      document.dispatchEvent(new CustomEvent('auto-submit-chat', { detail: { query: prefill } }));
                    }, 500);
                  }} 
                />
              )}
            </div>
          </div>

          {/* Bottom Tab Bar (Mobile Only) */}
          <div className="lg:hidden h-16 border-t border-border bg-white/80 glass-backdrop flex items-center justify-around px-2 pb-safe">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setOpenCardId(null); scrollRef.current?.scrollTo(0, 0); }}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  activeSection === item.id ? 'text-teal' : 'text-text-tertiary hover:text-navy'
                }`}
              >
                <item.icon size={20} />
                <span className="text-[10px] font-bold uppercase tracking-tighter truncate max-w-[50px]">{item.label.split(' ')[0]}</span>
              </button>
            ))}
            <button 
              onClick={() => setShowChat(true)}
              className="flex flex-col items-center justify-center gap-1 text-teal"
            >
              <Sparkles size={20} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">AI</span>
            </button>
          </div>
        </main>

        {/* Overlays */}

        {/* Quick Start Modal */}
        <AnimatePresence>
          {showQuickStart && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowQuickStart(false)}
                className="absolute inset-0 bg-navy/80 glass-backdrop"
              />
              <motion.div
                layoutId="modal"
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="h-1 bg-surface w-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-orange"
                    initial={{ width: 0 }}
                    animate={{ width: `${((quickStartStep + 1) / currentGuideSteps.length) * 100}%` }}
                  />
                </div>

                <div className="p-8 md:p-12">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex gap-2">
                      {Array.from({ length: currentGuideSteps.length }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            i === quickStartStep ? 'bg-orange w-6' : i < quickStartStep ? 'bg-teal-dark' : 'bg-surface'
                          }`}
                        />
                      ))}
                    </div>
                    <button onClick={() => setShowQuickStart(false)} className="text-text-tertiary hover:text-navy transition-colors">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="min-h-[280px]">
                    <p className="text-[12px] font-bold text-orange uppercase tracking-widest mb-2">
                      {activeGuideType === 'day' ? 'Day 1' : activeGuideType === 'week' ? 'Week 1' : 'Month 1'} Checklist
                    </p>
                    <p className="text-[10px] text-text-tertiary font-medium uppercase tracking-wider mb-6">
                      Step {quickStartStep + 1} of {currentGuideSteps.length}: {FAQ_CONTENT.find(s => s.items.some(i => i.id === currentGuideSteps[quickStartStep]))?.title}
                    </p>
                    
                    <h3 className="text-2xl font-display text-navy tracking-tight leading-tight mb-4">
                      {currentQuickStartItem?.question}
                    </h3>
                    
                    <p className="text-[15px] text-text-secondary leading-relaxed mb-10">
                      {currentQuickStartItem?.answer.split('.').slice(0, 3).join('.')}.
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-border">
                    <button 
                      onClick={() => {
                        setOpenCardId(currentGuideSteps[quickStartStep]);
                        setShowQuickStart(false);
                        handleNavigate(currentGuideSteps[quickStartStep]);
                      }}
                      className="text-orange font-bold text-sm border-b border-orange/20 hover:border-orange transition-all"
                    >
                      Go to full answer
                    </button>

                    <div className="flex gap-4">
                      <button 
                        disabled={quickStartStep === 0}
                        onClick={() => setQuickStartStep(prev => prev - 1)}
                        className="p-3 rounded-xl border border-border text-navy disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface transition-all"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <button 
                        onClick={() => quickStartStep === currentGuideSteps.length - 1 ? setShowQuickStart(false) : setQuickStartStep(prev => prev + 1)}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-orange text-white font-bold hover:bg-orange-hover transition-all shadow-lg shadow-orange/10"
                      >
                        {quickStartStep === currentGuideSteps.length - 1 ? 'Done' : 'Next'}
                        <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* AI Chat Panel */}
        <AnimatePresence>
          {showChat && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowChat(false)}
                className="absolute inset-0 bg-navy/40 glass-backdrop"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
              >
                <div className="p-6 border-b border-border bg-white flex items-center justify-between sticky top-0 z-10">
                  <div>
                    <h3 className="text-lg font-display text-navy tracking-tight">Ask Internal Knowledge</h3>
                    <div className="flex items-center gap-1.5">
                      <p className="text-[11px] text-text-tertiary">Powered by internal Knowledge Base</p>
                      <a 
                        href={NOTEBOOK_URL} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] text-orange hover:underline font-bold flex items-center gap-0.5"
                      >
                        <ExternalLink size={10} /> View Source
                      </a>
                    </div>
                  </div>
                  <button onClick={() => setShowChat(false)} className="text-text-tertiary hover:text-navy p-2 hover:bg-surface rounded-full transition-all">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                  {chatMessages.length === 0 && (
                    <div className="space-y-6">
                      <p className="text-sm text-text-tertiary leading-relaxed text-center py-10">
                        Ask anything about TechNova's teams, processes, or what to expect in your first 90 days.
                      </p>
                      <div className="space-y-3">
                        {[
                          "What happened with the previous SM on Pulsar?",
                          "How should I handle the James Thorn dynamic?",
                          "What does Priya Nair actually want from an SM?",
                          "What are Vega's known resistance patterns?",
                          "What should I do in my first week?"
                        ].map(q => (
                          <button 
                            key={q} 
                            onClick={() => { setChatInput(q); }}
                            className="w-full text-left p-4 rounded-2xl border border-border text-[13px] text-text-secondary hover:border-orange hover:bg-orange/5 transition-all text-pretty"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {chatMessages.map((msg, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                        msg.role === 'user' 
                        ? 'bg-orange text-white rounded-tr-none shadow-md shadow-orange/10' 
                        : 'bg-white text-navy border border-border rounded-tl-none shadow-sm'
                      }`}>
                        {msg.role === 'model' && <div className="w-5 h-5 bg-teal-dark flex items-center justify-center rounded-sm text-orange text-[8px] mb-2 uppercase font-bold">TN</div>}
                        <div className="text-[14px] leading-relaxed prose prose-sm prose-navy max-w-none">
                          <Markdown>{msg.text}</Markdown>
                        </div>
                        
                        {msg.role === 'model' && (
                          <div className="mt-2 pt-2 border-t border-border flex items-center gap-2">
                            {msg.text.toLowerCase().includes('vibhor') || msg.text.toLowerCase().includes('transcript') || msg.text.toLowerCase().includes('video') ? (
                              <>
                                <div className="w-1.5 h-1.5 rounded-full bg-[#FF0000]" />
                                <div className="flex items-center gap-1">
                                  <div className="w-3 h-3 flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" fill="#FF0000" className="w-full h-full">
                                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                  </div>
                                  <span className="text-[11px] text-text-tertiary font-sans font-normal">From Vibhor Chandel · YouTube</span>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                                <div className="flex items-center gap-1">
                                  <div className="w-3 h-3 flex items-center justify-center text-navy">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                                      <path d="M12 8V4H8" />
                                      <rect width="16" height="12" x="4" y="8" rx="2" />
                                      <path d="M2 14h2" />
                                      <path d="M20 14h2" />
                                      <path d="M15 13v2" />
                                      <path d="M9 13v2" />
                                    </svg>
                                  </div>
                                  <span className="text-[11px] text-text-tertiary font-sans font-normal">From internal knowledge base</span>
                                </div>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      {msg.role === 'model' && !msg.feedbackSubmitted && (
                        <div className="mt-2 flex flex-col items-start gap-2 w-full max-w-[85%]">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleFeedback(i, 'up')}
                              className={`p-1.5 rounded-lg border transition-all ${
                                msg.feedback === 'up' 
                                ? 'bg-teal/10 border-teal text-teal' 
                                : 'bg-white border-border text-text-tertiary hover:border-teal hover:text-teal'
                              }`}
                            >
                              <ThumbsUp size={12} />
                            </button>
                            <button 
                              onClick={() => handleFeedback(i, 'down')}
                              className={`p-1.5 rounded-lg border transition-all ${
                                msg.feedback === 'down' 
                                ? 'bg-red-50 border-red-400 text-red-500' 
                                : 'bg-white border-border text-text-tertiary hover:border-red-400 hover:text-red-500'
                              }`}
                            >
                              <ThumbsDown size={12} />
                            </button>
                            <span className="text-[10px] text-text-tertiary font-medium">Was this helpful?</span>
                          </div>

                          {msg.feedback && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="w-full space-y-2 mt-1"
                            >
                              <textarea
                                value={feedbackInput[i] || ''}
                                onChange={(e) => setFeedbackInput(prev => ({ ...prev, [i]: e.target.value }))}
                                placeholder="Any context? (Optional)"
                                className="w-full bg-surface border border-border rounded-xl p-3 text-[12px] focus:outline-none focus:ring-1 focus:ring-teal/30 focus:bg-white transition-all h-20 resize-none"
                              />
                              <button 
                                onClick={() => submitFeedback(i)}
                                className="px-3 py-1.5 bg-navy text-white text-[11px] font-bold rounded-lg hover:bg-teal transition-all flex items-center gap-1.5"
                              >
                                Submit feedback
                              </button>
                            </motion.div>
                          )}
                        </div>
                      )}

                      {msg.feedbackSubmitted && (
                        <div className="mt-2 flex items-center gap-1.5 text-teal/80">
                          <CheckCircle2 size={12} />
                          <span className="text-[10px] font-medium italic">Feedback logged. Thanks for helping us improve.</span>
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-off-white border border-border px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
                        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-text-tertiary rounded-full" />
                      </div>
                    </motion.div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-6 border-t border-border bg-white">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Type your question..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="w-full bg-surface border border-border rounded-xl py-4 l-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:bg-white transition-all"
                    />
                    <button 
                      onClick={() => handleSendMessage()}
                      disabled={!chatInput.trim() || isTyping}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-orange text-white rounded-lg disabled:opacity-50 transition-all font-bold"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
