import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { 
  Bot, 
  Sparkles, 
  Send, 
  X, 
  Minimize2, 
  Maximize2, 
  RotateCcw, 
  Copy, 
  Check, 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Globe, 
  HelpCircle,
  Volume2,
  VolumeX,
  Users,
  ChevronRight,
  Sparkle
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
  source?: string;
}

interface StudentAIChatbotProps {
  onNavigate?: (view: string) => void;
  isOpenExternal?: boolean;
  onCloseExternal?: () => void;
}

const STARTER_PROMPTS = [
  {
    icon: Briefcase,
    label: 'bKash / BD Tech Hiring',
    prompt: 'How should a DIU student prepare for Software Trainee & Developer hiring at bKash, Brain Station 23, or Therap BD?'
  },
  {
    icon: BookOpen,
    label: 'Capstone / Thesis Ideas',
    prompt: 'Can you suggest innovative and faculty-approved Capstone Project / Thesis topics in Bengali NLP, Cybersecurity, or IoT for CSE/SWE?'
  },
  {
    icon: GraduationCap,
    label: 'DIU Faculty Advisors',
    prompt: 'Which DIU professors (FSIT Dean, SWE Head, CSE Associate Head) supervise research in Machine Learning, Cloud, and Software Architecture?'
  },
  {
    icon: Globe,
    label: 'Higher Studies & GRE',
    prompt: 'What is the step-by-step roadmap for DIU graduates applying for MS/PhD scholarships in USA, Germany, or Canada?'
  },
  {
    icon: Users,
    label: 'Alumni Mentorship Match',
    prompt: 'How can I connect with Tanvir Hasan (bKash) or other DIU alumni for 1-on-1 career guidance on AlumniCollab?'
  }
];

export const StudentAIChatbot: React.FC<StudentAIChatbotProps> = ({ 
  onNavigate,
  isOpenExternal,
  onCloseExternal 
}) => {
  const { user } = useAuth();
  const { info } = useToast();
  
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [selectedDept, setSelectedDept] = useState('Computer Science & Engineering');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  // Sync external open state
  useEffect(() => {
    if (typeof isOpenExternal === 'boolean') {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: `### 👋 Assalamu Alaikum & Welcome!
I am your **DIU Student AI Academic & Career Advisor**, powered by Gemini and trained on the Daffodil International University ecosystem.

Ask me anything about:
* 💼 **Company Prep:** Coding tests & interviews at bKash, Pathao, Brain Station 23, Therap BD
* 🎓 **Academics:** Final year capstone ideas, thesis supervisors, and CGPA strategies
* 👨‍🏫 **Faculty & Mentors:** Research areas of DIU professors and connecting with alumni
* 🚀 **Higher Studies:** GRE, IELTS, and graduate school applications abroad

How can I help you excel today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'How do I prepare for bKash Software Trainee interviews?',
        'What are the best final year capstone project topics?',
        'Which DIU professor leads Bengali NLP & AI research?'
      ]
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isLoading) return;

    const userMessageId = `user-${Date.now()}`;
    const newUserMessage: ChatMessage = {
      id: userMessageId,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Append user message immediately
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation history (convert to role & text)
      const history = updatedMessages
        .filter(m => m.id !== 'welcome-msg')
        .slice(-6)
        .map(m => ({
          role: m.role,
          text: m.text
        }));

      const res = await api.ai.chat({
        message: query,
        history,
        topic: 'student-advising',
        studentContext: {
          department: user?.profile?.department || selectedDept,
          semester: user?.profile?.graduationYear ? `Class of ${user.profile.graduationYear}` : 'Undergraduate',
          goal: 'Academic & Career Growth in Bangladesh & Global Tech'
        }
      });

      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: res.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: res.suggestedActions,
        source: res.source
      };

      setMessages(prev => [...prev, modelMessage]);
    } catch (err: any) {
      console.error('Failed to get AI response:', err);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'model',
        text: 'I encountered an issue retrieving the response. Please check your connection or browse the **Mentorship** directory to connect with a human mentor!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    info('Answer copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeakText = (id: string, text: string) => {
    if ('speechSynthesis' in window) {
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }
      window.speechSynthesis.cancel();
      // Clean markdown tags for clearer speech
      const plainText = text.replace(/[*#`_\[\]()]/g, '');
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    } else {
      info('Speech synthesis not supported in this browser.');
    }
  };

  const handleResetChat = () => {
    if (speakingId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
    setMessages([
      {
        id: 'welcome-msg',
        role: 'model',
        text: `### 🔄 Chat Reset
Hello ${user?.name ? user.name.split(' ')[0] : 'there'}! I am ready for your next question about DIU courses, capstone projects, or tech job preparations.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          'What are high-impact CSE / SWE thesis topics?',
          'How do I schedule a mock interview with Tanvir Hasan (bKash)?',
          'Guide for DIU students preparing for GSoC'
        ]
      }
    ]);
  };

  const handleClose = () => {
    if (speakingId && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
    setIsOpen(false);
    if (onCloseExternal) onCloseExternal();
  };

  return (
    <>
      {/* Floating Bottom-Right Launcher Badge */}
      {!isOpen && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
        >
          {/* Subtle Callout Bubble on First Load */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 shadow-xl text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            <span>Ask DIU AI Student Advisor</span>
          </motion.div>

          <button
            id="ai-chatbot-launcher-btn"
            onClick={() => setIsOpen(true)}
            className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-white shadow-xl shadow-indigo-500/35 hover:scale-105 active:scale-95 transition-all group"
            aria-label="Open DIU AI Student Advisor"
          >
            <Bot className="w-7 h-7 group-hover:rotate-6 transition-transform" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900 flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-white" />
            </span>
          </button>
        </motion.div>
      )}

      {/* Main Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed z-50 flex flex-col bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 ${
              isExpanded
                ? 'inset-4 sm:inset-10 sm:max-w-4xl sm:mx-auto sm:h-[88vh] rounded-3xl'
                : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[94vw] sm:w-[440px] h-[600px] max-h-[85vh] rounded-3xl'
            }`}
          >
            {/* Chatbot Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-white ring-1 ring-white/20">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-indigo-700" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm leading-tight text-white">DIU AI Student Advisor</h3>
                    <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-white/20 text-white tracking-wider">
                      Gemini 3.7
                    </span>
                  </div>
                  <p className="text-[11px] text-indigo-100/90 flex items-center gap-1">
                    <GraduationCap className="w-3 h-3" /> Daffodil Smart City & Bangladesh Tech Guide
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  title="Clear Chat History"
                  className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? 'Collapse' : 'Expand'}
                  className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition hidden sm:block"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleClose}
                  title="Close Advisor"
                  className="p-1.5 rounded-xl hover:bg-white/15 text-white/80 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Department Customizer Banner */}
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Personalized for:</span>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-semibold"
              >
                <option value="Computer Science & Engineering">CSE (Computer Science)</option>
                <option value="Software Engineering">SWE (Software Engineering)</option>
                <option value="Faculty of Science & IT">FSIT (Faculty of IT)</option>
                <option value="Data Science & AI">Data Science & AI</option>
                <option value="Electrical & Electronic Engineering">EEE (Electrical)</option>
                <option value="Business Administration">BBA (Business Admin)</option>
              </select>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] sm:max-w-[85%] rounded-3xl px-4 py-3 text-sm shadow-xs ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-xs'
                        : 'bg-slate-100/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 rounded-bl-xs border border-slate-200/60 dark:border-slate-700/60'
                    }`}
                  >
                    {msg.role === 'model' ? (
                      <div className="space-y-3">
                        <div className="markdown-body prose prose-sm dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 leading-relaxed [&>h3]:text-base [&>h3]:font-bold [&>h3]:mt-2 [&>h3]:mb-1 [&>h4]:text-sm [&>h4]:font-bold [&>h4]:mt-2 [&>h4]:mb-1 [&>p]:mb-2 [&>ul]:list-disc [&>ul]:pl-4 [&>ul]:space-y-1 [&>ol]:list-decimal [&>ol]:pl-4 [&>ol]:space-y-1 [&>pre]:bg-slate-900 [&>pre]:p-2.5 [&>pre]:rounded-xl [&>pre]:text-xs [&>code]:bg-slate-200 dark:[&>code]:bg-slate-700 [&>code]:px-1 [&>code]:rounded">
                          <Markdown>{msg.text}</Markdown>
                        </div>

                        {/* Model Footer Actions */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-slate-700/50 text-[11px] text-slate-400">
                          <span>{msg.timestamp}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleSpeakText(msg.id, msg.text)}
                              title={speakingId === msg.id ? 'Stop audio' : 'Listen to answer'}
                              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                            >
                              {speakingId === msg.id ? (
                                <VolumeX className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              title="Copy response"
                              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    )}
                  </div>

                  {/* Suggested Follow-up chips for Model responses */}
                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.suggestedActions.map((suggestion, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSendMessage(suggestion)}
                          className="text-[11px] text-left px-2.5 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800/80 transition flex items-center gap-1"
                        >
                          <Sparkle className="w-3 h-3 text-indigo-500 flex-shrink-0" />
                          <span>{suggestion}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 py-1">
                  <div className="w-7 h-7 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <span className="font-medium animate-pulse">DIU Advisor is analyzing & composing your answer...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Fast Starter Prompt Cards (Shown when minimal chat history) */}
            {messages.length <= 2 && !isLoading && (
              <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <p className="text-[11px] font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                  Popular DIU Questions:
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
                  {STARTER_PROMPTS.map((starter, idx) => {
                    const StarterIcon = starter.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(starter.prompt)}
                        className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-600 hover:text-indigo-600 transition shadow-2xs"
                      >
                        <StarterIcon className="w-3.5 h-3.5 text-indigo-500" />
                        <span>{starter.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Chat Input Bar */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-end gap-2">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about bKash interviews, capstones, DIU mentors..."
                  rows={1}
                  className="w-full resize-none px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm outline-none transition max-h-24"
                />
              </div>

              <button
                id="ai-chatbot-send-btn"
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="w-10 h-10 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 active:scale-95 transition"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
