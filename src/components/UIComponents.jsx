import React from "react";
import { Clock, Check, AlertCircle, User, Lock, Zap } from "lucide-react";

// Enhanced Animated Card Component
export const AnimatedCard = ({ children, className = "", glow = false }) => (
  <div
    className={`
      bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700
      rounded-2xl p-8 shadow-2xl transition-all duration-500 hover:shadow-cyan-500/20
      ${glow ? 'shadow-cyan-500/30 border-cyan-500/50' : ''}
      ${className}
    `}
  >
    {children}
  </div>
);

// Recording Visualizer Component
export const AudioVisualizer = ({ isRecording, audioLevel = 50 }) => (
  <div className="flex items-end justify-center gap-1 h-20">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className={`rounded-sm transition-all duration-100 ${
          isRecording ? 'bg-red-500' : 'bg-cyan-500'
        }`}
        style={{
          height: isRecording ? `${Math.sin(i / 5 + Date.now() / 100) * audioLevel + 20}px` : '8px',
          width: '4px',
        }}
      />
    ))}
  </div>
);

// Security Badge Component
export const SecurityBadge = ({ encrypted = true, level = "AES-256-GCM" }) => (
  <div className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
    <Lock className="w-4 h-4 text-emerald-400" />
    <span className="text-xs font-mono text-emerald-400">
      {encrypted ? "Secure" : "Unencrypted"} • {level}
    </span>
  </div>
);

// Ticket Status Badge Component
export const TicketBadge = ({ status }) => {
  const statusConfig = {
    "assigned": { color: "bg-blue-500/10 text-blue-400 border-blue-500/30", icon: User },
    "in-progress": { color: "bg-amber-500/10 text-amber-400 border-amber-500/30", icon: Zap },
    "resolved": { color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", icon: Check },
    "on-hold": { color: "bg-slate-500/10 text-slate-400 border-slate-500/30", icon: Clock },
    "error": { color: "bg-red-500/10 text-red-400 border-red-500/30", icon: AlertCircle },
  };

  const config = statusConfig[status] || statusConfig["assigned"];
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border ${config.color}`}>
      <Icon className="w-4 h-4" />
      <span className="text-xs font-semibold">{status.toUpperCase()}</span>
    </div>
  );
};

// Timer Component for Recording
export const RecordingTimer = ({ seconds = 0 }) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return (
    <div className="text-center text-sm font-mono text-cyan-400">
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
    </div>
  );
};

// Progress Step Component
export const ProcessStep = ({ step, label, completed = false, current = false, error = false }) => (
  <div className="flex items-center gap-3">
    <div
      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
        completed
          ? "bg-emerald-500 text-white"
          : current
          ? "bg-cyan-500 text-white animate-pulse"
          : error
          ? "bg-red-500 text-white"
          : "bg-slate-700 text-slate-400"
      }`}
    >
      {completed ? "✓" : error ? "!" : step}
    </div>
    <span className={`font-medium ${completed ? "text-emerald-400" : current ? "text-cyan-400" : "text-slate-400"}`}>
      {label}
    </span>
  </div>
);

// Developer Card
export const DeveloperCard = ({ developer, isActive = false, onClick }) => (
  <div
    onClick={onClick}
    className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
      isActive
        ? "bg-cyan-500/20 border-cyan-500 shadow-cyan-500/50 shadow-lg"
        : "bg-slate-800 border-slate-700 hover:border-cyan-500/50"
    }`}
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white">
        {developer.avatar}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-white text-sm">{developer.name}</h4>
        <p className="text-xs text-slate-400">{developer.title}</p>
      </div>
      <div className="text-right">
        <div className={`w-3 h-3 rounded-full ${developer.status === "online" ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`} />
        <p className="text-xs text-slate-400">{developer.responseTime}</p>
      </div>
    </div>
  </div>
);

// Message Bubble Component
export const MessageBubble = ({ message, sender, timestamp, isUser = false }) => (
  <div
    className={`flex gap-3 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
      isUser ? "flex-row-reverse" : ""
    }`}
  >
    <div
      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
        isUser
          ? "bg-cyan-600 text-white"
          : "bg-slate-700 text-slate-200"
      }`}
    >
      {sender[0]}
    </div>
    <div
      className={`max-w-xs px-4 py-2 rounded-lg ${
        isUser
          ? "bg-cyan-600 text-white rounded-tr-none"
          : "bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700"
      }`}
    >
      <p className="text-sm">{message}</p>
      {timestamp && (
        <p className={`text-xs mt-1 ${isUser ? "text-cyan-100" : "text-slate-500"}`}>
          {timestamp}
        </p>
      )}
    </div>
  </div>
);

// Loading Spinner
export const LoadingSpinner = ({ size = "md" }) => {
  const sizeClass = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }[size];

  return (
    <div
      className={`${sizeClass} border-2 border-slate-700 border-t-cyan-500 rounded-full animate-spin`}
    />
  );
};

// Success Animation Component
export const SuccessAnimation = () => (
  <div className="flex flex-col items-center justify-center gap-4">
    <div className="relative w-20 h-20">
      <div className="absolute inset-0 bg-emerald-500 rounded-full opacity-20 animate-pulse" />
      <div className="absolute inset-2 bg-emerald-500 rounded-full opacity-30 animate-ping" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Check className="w-10 h-10 text-emerald-400" />
      </div>
    </div>
    <p className="text-emerald-400 font-bold text-lg">Ticket Successfully Created</p>
  </div>
);
