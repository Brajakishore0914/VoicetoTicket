import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  LayoutDashboard,
  Globe,
  Activity,
  Database,
  User,
  Terminal,
  Shield,
  Lock,
  MessageSquare,
  Send,
  Cpu,
  CheckCircle,
  AlertTriangle,
  Clock,
  Zap,
  Upload,
} from "lucide-react";
import VoiceRecorderService from "./services/VoiceRecorderService";
import DatabaseService from "./services/DatabaseService";
import DeveloperAssignmentService from "./services/DeveloperAssignmentService";
import LanguageDetectionService from "./services/LanguageDetectionService";
import {
  AnimatedCard,
  AudioVisualizer,
  SecurityBadge,
  TicketBadge,
  RecordingTimer,
  ProcessStep,
  DeveloperCard,
  MessageBubble,
  LoadingSpinner,
  SuccessAnimation,
} from "./components/UIComponents";

// --- THEME ---
const THEME = {
  bg: "bg-slate-950",
  card: "bg-slate-900",
  border: "border-slate-800",
  text: "text-slate-200",
  accent: "text-cyan-400",
};

// --- SERVICE INSTANCES ---
const voiceRecorder = new VoiceRecorderService();
const database = new DatabaseService();
const developerAssigner = new DeveloperAssignmentService();
const languageDetector = new LanguageDetectionService();

// HealthBar Component
const HealthBar = ({ label, value, color }) => (
  <div className="mb-3">
    <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono">
      <span>{label}</span>
      <span>{value.toFixed(0)}%</span>
    </div>
    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-500`}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

// --- MAIN APP ---
export default function App() {
  const [activeTab, setActiveTab] = useState("voice");
  const [recordingState, setRecordingState] = useState("idle"); // idle, recording, encrypting, analyzing, complete
  const [recordingTime, setRecordingTime] = useState(0);
  const [ticket, setTicket] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [detectedLanguage, setDetectedLanguage] = useState(null);
  const [assignedDeveloper, setAssignedDeveloper] = useState(null);
  const [cpu, setCpu] = useState(45);
  const [ram, setRam] = useState(55);
  const [allTickets, setAllTickets] = useState([]);
  const recordingIntervalRef = useRef(null);
  const [audioLevel, setAudioLevel] = useState(50);

  // Simulate system stats
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu((p) => Math.max(10, Math.min(100, p + (Math.random() - 0.5) * 15)));
      setRam((p) => Math.max(20, Math.min(100, p + (Math.random() - 0.5) * 12)));
      setAudioLevel(Math.floor(Math.random() * 70 + 20));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // Handle recording timer
  useEffect(() => {
    if (recordingState === "recording") {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((t) => t + 1);
      }, 1000);
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, [recordingState]);

  // Start voice recording
  const startRecording = async () => {
    setRecordingState("recording");
    setRecordingTime(0);
    setChatOpen(false);
    setTicket(null);

    const success = await voiceRecorder.startRecording();
    if (!success) {
      alert("Unable to access microphone. Please check permissions.");
      setRecordingState("idle");
    }
  };

  // Stop recording and process
  const stopRecording = async () => {
    if (recordingState !== "recording") return;

    setRecordingState("encrypting");

    const recordedAudio = await voiceRecorder.stopRecording();

    if (recordedAudio) {
      // Simulate processing delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setRecordingState("analyzing");

      // Simulate language detection and transcription
      const mockTranscription =
        recordingTime > 10
          ? "The server is down and no one can access it. Please respond immediately."
          : "I cannot log into my account. It keeps showing an error.";

      const language = languageDetector.detectLanguage(mockTranscription);
      setDetectedLanguage(language);

      // Simulate analysis
      await new Promise((resolve) => setTimeout(resolve, 1200));

      // Determine category based on content
      let category = "Backend";
      if (mockTranscription.toLowerCase().includes("login")) {
        category = "Frontend";
      } else if (mockTranscription.toLowerCase().includes("data")) {
        category = "Database";
      }

      // Assign developer
      const developer = developerAssigner.assignDeveloper(category, language.code);
      setAssignedDeveloper(developer);

      // Create ticket
      const newTicket = database.storeTicket({
        audioUrl: recordedAudio.url,
        transcription: mockTranscription,
        language: language.name,
        category: category,
        developerId: developer.id,
        developer: developer.name,
        status: "assigned",
        priority: "high",
        createdAt: new Date().toISOString(),
      });

      setTicket(newTicket);
      setAllTickets((prev) => [...prev, newTicket]);
      setChatMessages([
        {
          sender: developer.name.split(" ")[0],
          text: `Hi, I received your issue about "${category}". Let me investigate this for you.`,
          timestamp: new Date().toLocaleTimeString(),
          isUser: false,
        },
      ]);
      setRecordingState("complete");
    }
  };

  // Send chat message
  const sendChatMessage = () => {
    if (!chatInput.trim() || !ticket || !assignedDeveloper) return;

    const userMessage = {
      sender: "You",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString(),
      isUser: true,
    };

    setChatMessages((prev) => [...prev, userMessage]);
    database.addMessage(ticket.id, userMessage);
    setChatInput("");

    // Simulate developer response
    setTimeout(() => {
      const responses = [
        "I'm looking into this. Can you tell me when this started?",
        "Have you tried restarting the service?",
        "I found the issue. Let me fix it now.",
        "The fix is being deployed. It should be live in a few minutes.",
        "All resolved! Please test and let me know.",
      ];

      const response = {
        sender: assignedDeveloper.name.split(" ")[0],
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString(),
        isUser: false,
      };

      setChatMessages((prev) => [...prev, response]);
      database.addMessage(ticket.id, response);
    }, 1000);
  };

  return (
    <div className={`flex h-screen ${THEME.bg} text-slate-200 font-sans`}>
      {/* --- SIDEBAR --- */}
      <div className="w-80 bg-gradient-to-b from-slate-900 to-slate-950 border-r border-slate-800 flex flex-col backdrop-blur-xl overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 sticky top-0 bg-slate-900/50 backdrop-blur">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Terminal className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-white text-lg tracking-wide">
                VOICEFIX <span className="text-cyan-400">360</span>
              </h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                Enterprise Voice Support
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: "voice", icon: Mic, label: "🎙️ Voice Ticket" },
            { id: "analytics", icon: LayoutDashboard, label: "📊 Analytics" },
            { id: "tickets", icon: Database, label: "🎫 My Tickets" },
            { id: "developers", icon: User, label: "👥 Developers" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                activeTab === item.id
                  ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
              }`}
            >
              <span className="text-lg">{item.label.split(" ")[0]}</span>
              <span className="font-medium text-sm">
                {item.label.split(" ").slice(1).join(" ")}
              </span>
              {activeTab === item.id && (
                <div className="ml-auto w-2 h-2 rounded-full bg-cyan-400 shadow-lg shadow-cyan-500/50" />
              )}
            </button>
          ))}
        </nav>

        {/* System Status */}
        <div className="p-6 border-t border-slate-800 bg-slate-900/80">
          <div className="flex items-center gap-2 mb-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Cpu className="w-3 h-3" /> System Health
          </div>
          <HealthBar label="VOICE ENGINE" value={cpu} color="bg-cyan-500" />
          <HealthBar label="DB LATENCY" value={ram} color="bg-pink-500" />

          <div className="mt-4 p-3 bg-slate-950/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 text-emerald-400 text-xs mb-2">
              <Lock className="w-3 h-3" />
              <span className="font-semibold">Encryption Status</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">AES-256-GCM Active</p>
            <p className="text-[11px] text-slate-400 font-mono">All data secured</p>
          </div>

          <div className="mt-3 flex items-center gap-2 text-emerald-400 text-xs">
            <CheckCircle className="w-3 h-3" />
            <span>Secure Connection</span>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 overflow-auto flex flex-col relative">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/5 to-transparent pointer-events-none" />

        {/* Header */}
        <header className="sticky top-0 z-20 backdrop-blur-md bg-slate-950/50 border-b border-slate-800 px-8 py-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {activeTab === "voice" && "🎙️ Voice to Ticket"}
              {activeTab === "analytics" && "📊 System Analytics"}
              {activeTab === "tickets" && "🎫 Support Tickets"}
              {activeTab === "developers" && "👥 Development Team"}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {activeTab === "voice" && "Record issues in your language"}
              {activeTab === "analytics" && "Real-time system performance"}
              {activeTab === "tickets" && `Total tickets: ${allTickets.length}`}
              {activeTab === "developers" &&
                `Online: ${developerAssigner.getAllDevelopers().filter((d) => d.status === "online").length}/${developerAssigner.getAllDevelopers().length}`}
            </p>
          </div>
          <SecurityBadge />
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto relative z-10">
          {activeTab === "voice" && (
            <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
              {!ticket ? (
                // Recording Interface
                <div className="flex flex-col items-center justify-center min-h-[600px]">
                  {/* Recording Orb */}
                  <div className="relative mb-12">
                    {recordingState !== "idle" && (
                      <div className="absolute inset-0 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    )}

                    <button
                      onClick={recordingState === "recording" ? stopRecording : startRecording}
                      disabled={
                        recordingState === "encrypting" ||
                        recordingState === "analyzing"
                      }
                      className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-500 ${
                        recordingState === "recording"
                          ? "border-red-500 bg-red-500/10 shadow-[0_0_60px_rgba(239,68,68,0.5)]"
                          : recordingState === "encrypting"
                          ? "border-amber-500 bg-amber-500/10 shadow-[0_0_60px_rgba(251,146,60,0.4)]"
                          : recordingState === "analyzing"
                          ? "border-blue-500 bg-blue-500/10 shadow-[0_0_60px_rgba(59,130,246,0.4)]"
                          : recordingState === "complete"
                          ? "border-emerald-500 bg-emerald-500/10 shadow-[0_0_60px_rgba(16,185,129,0.4)]"
                          : "border-cyan-500/40 bg-slate-900 hover:border-cyan-400 hover:scale-110 shadow-[0_0_40px_rgba(6,182,212,0.2)] cursor-pointer"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-3">
                        {recordingState === "idle" || recordingState === "complete" ? (
                          <>
                            <Mic className="w-20 h-20 text-cyan-400" />
                            <p className="text-sm text-slate-400 font-mono">
                              {recordingState === "complete" ? "Record Again" : "Click to Record"}
                            </p>
                          </>
                        ) : recordingState === "recording" ? (
                          <>
                            <AudioVisualizer isRecording audioLevel={audioLevel} />
                            <RecordingTimer seconds={recordingTime} />
                          </>
                        ) : recordingState === "encrypting" ? (
                          <>
                            <Lock className="w-20 h-20 text-amber-400 animate-pulse" />
                            <p className="text-sm text-amber-400 font-mono">Encrypting...</p>
                          </>
                        ) : (
                          <>
                            <Activity className="w-20 h-20 text-blue-400 animate-spin" />
                            <p className="text-sm text-blue-400 font-mono">Analyzing...</p>
                          </>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Status Info */}
                  <div className="text-center mb-12">
                    <h3 className="text-3xl font-bold text-white mb-3">
                      {recordingState === "idle" && "Ready to Listen"}
                      {recordingState === "recording" && "Listening to Your Issue"}
                      {recordingState === "encrypting" && "Securing Your Data"}
                      {recordingState === "analyzing" && "Analyzing & Assigning"}
                      {recordingState === "complete" && "Processing Complete"}
                    </h3>
                    {detectedLanguage && (
                      <p className="text-lg text-cyan-400 font-mono">
                        🌐 Detected: {detectedLanguage.name} ({detectedLanguage.flag})
                      </p>
                    )}
                    {assignedDeveloper && (
                      <p className="text-lg text-emerald-400 font-mono mt-2">
                        ✓ Assigned to: {assignedDeveloper.name}
                      </p>
                    )}
                  </div>

                  {/* Process Steps */}
                  {recordingState !== "idle" && (
                    <AnimatedCard className="max-w-2xl w-full mb-8" glow>
                      <h4 className="text-lg font-bold text-white mb-6">Processing Workflow</h4>
                      <div className="space-y-4">
                        <ProcessStep
                          step="1"
                          label="Voice Recording"
                          completed={recordingState !== "recording"}
                          current={recordingState === "recording"}
                        />
                        <ProcessStep
                          step="2"
                          label="Data Encryption (AES-256)"
                          completed={recordingState === "analyzing" || recordingState === "complete"}
                          current={recordingState === "encrypting"}
                        />
                        <ProcessStep
                          step="3"
                          label="Language Detection & Analysis"
                          completed={recordingState === "complete"}
                          current={recordingState === "analyzing"}
                        />
                        <ProcessStep
                          step="4"
                          label="Developer Assignment"
                          completed={recordingState === "complete"}
                          current={false}
                        />
                      </div>
                    </AnimatedCard>
                  )}
                </div>
              ) : (
                // Ticket Created View
                <div className="animate-in fade-in duration-500">
                  {!chatOpen ? (
                    <div className="space-y-6">
                      <SuccessAnimation />

                      {/* Ticket Summary Card */}
                      <AnimatedCard glow>
                        <div className="flex justify-between items-start mb-8">
                          <div>
                            <div className="flex items-center gap-3 mb-4">
                              <TicketBadge status="assigned" />
                              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 text-xs border border-slate-700">
                                {ticket.category}
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-white">Support Ticket Created</h3>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-slate-400 font-mono">
                              {ticket.id}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Created: {new Date(ticket.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                          {/* Left: Issue Details */}
                          <div className="space-y-4">
                            <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                              <label className="text-xs text-slate-400 uppercase font-bold block mb-2">
                                Your Issue (Transcribed)
                              </label>
                              <p className="text-slate-300 text-sm leading-relaxed">
                                "{ticket.transcription}"
                              </p>
                            </div>

                            <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                              <label className="text-xs text-slate-400 uppercase font-bold block mb-2">
                                🌐 Detected Language
                              </label>
                              <p className="text-cyan-400 font-semibold">
                                {ticket.language}
                              </p>
                            </div>
                          </div>

                          {/* Right: Developer Assignment */}
                          <div className="space-y-4">
                            <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-lg border border-cyan-500/30">
                              <label className="text-xs text-slate-400 uppercase font-bold block mb-4">
                                Assigned Developer
                              </label>
                              {assignedDeveloper && (
                                <div className="space-y-3">
                                  <DeveloperCard developer={assignedDeveloper} isActive />
                                  <div className="pt-4 border-t border-slate-700 space-y-2">
                                    <p className="text-xs text-slate-400">
                                      <span className="text-emerald-400">●</span> Online & Available
                                    </p>
                                    <p className="text-xs text-slate-400">
                                      Expected Response: {assignedDeveloper.responseTime}
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => setChatOpen(true)}
                          className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/30 transition-all flex items-center justify-center gap-3 text-lg"
                        >
                          <MessageSquare className="w-5 h-5" />
                          Connect with {assignedDeveloper?.name.split(" ")[0]}
                        </button>
                      </AnimatedCard>

                      {/* Additional Info */}
                      <AnimatedCard>
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-emerald-400" />
                          Security & Privacy
                        </h4>
                        <div className="space-y-3 text-sm text-slate-300">
                          <p>
                            ✓ Your voice recording is encrypted with AES-256-GCM
                          </p>
                          <p>
                            ✓ All data is stored securely in our database
                          </p>
                          <p>
                            ✓ Only assigned developer has access to your information
                          </p>
                          <p>
                            ✓ Communication is end-to-end encrypted
                          </p>
                        </div>
                      </AnimatedCard>
                    </div>
                  ) : (
                    // Chat Interface
                    <AnimatedCard className="h-[650px] flex flex-col p-0 border-cyan-500/50 overflow-hidden">
                      {/* Chat Header */}
                      <div className="sticky top-0 p-6 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 flex justify-between items-center z-10">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white text-lg border border-cyan-500/50">
                            {assignedDeveloper?.avatar}
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-lg">
                              {assignedDeveloper?.name}
                            </h4>
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                              <span className="text-xs text-emerald-400">
                                Online • Secure Encrypted Line
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => setChatOpen(false)}
                          className="text-slate-400 hover:text-white transition text-2xl"
                        >
                          ×
                        </button>
                      </div>

                      {/* Chat Messages */}
                      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-950/50">
                        {chatMessages.map((msg, idx) => (
                          <MessageBubble
                            key={idx}
                            message={msg.text}
                            sender={msg.sender}
                            timestamp={msg.timestamp}
                            isUser={msg.isUser}
                          />
                        ))}
                      </div>

                      {/* Input Area */}
                      <div className="sticky bottom-0 bg-slate-900 border-t border-slate-700 p-6 flex gap-3">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyPress={(e) =>
                            e.key === "Enter" && sendChatMessage()
                          }
                          placeholder="Type your message securely..."
                          className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-6 py-3 text-sm focus:border-cyan-500 focus:outline-none text-white placeholder-slate-500 transition"
                        />
                        <button
                          onClick={sendChatMessage}
                          className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full text-white transition-all shadow-lg shadow-cyan-500/30"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </AnimatedCard>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "tickets" && (
            <div className="max-w-5xl mx-auto">
              <div className="grid gap-4">
                {allTickets.length === 0 ? (
                  <AnimatedCard className="text-center py-12">
                    <Database className="w-16 h-16 mx-auto text-slate-600 mb-4" />
                    <p className="text-slate-400 text-lg">No tickets yet</p>
                    <p className="text-slate-500 text-sm">
                      Create your first support ticket by recording your issue
                    </p>
                  </AnimatedCard>
                ) : (
                  allTickets.map((t) => (
                    <AnimatedCard key={t.id} className="border-l-4 border-l-cyan-500">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <TicketBadge status={t.status} />
                            <span className="text-xs text-slate-400 font-mono">
                              {t.id}
                            </span>
                          </div>
                          <p className="text-white font-semibold">"{t.transcription}"</p>
                          <p className="text-sm text-slate-400 mt-2">
                            Assigned to: <span className="text-cyan-400">{t.developer}</span>
                          </p>
                        </div>
                        <div className="text-right text-sm text-slate-400">
                          <p>{new Date(t.createdAt).toLocaleDateString()}</p>
                          <p className="text-xs text-slate-500">
                            {t.language}
                          </p>
                        </div>
                      </div>
                    </AnimatedCard>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === "developers" && (
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
              {developerAssigner.getAllDevelopers().map((dev) => (
                <AnimatedCard
                  key={dev.id}
                  className={dev.status === "online" ? "border-emerald-500/50" : ""}
                >
                  <DeveloperCard developer={dev} />
                  <div className="mt-4 pt-4 border-t border-slate-700 space-y-2 text-sm text-slate-300">
                    <p>
                      <span className="text-slate-500">Expertise:</span>{" "}
                      {dev.expertise.join(", ")}
                    </p>
                    <p>
                      <span className="text-slate-500">Response Time:</span>{" "}
                      {dev.responseTime}
                    </p>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="max-w-5xl mx-auto space-y-6">
              <AnimatedCard>
                <h3 className="text-2xl font-bold text-white mb-6">
                  System Performance
                </h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm mb-2">Total Tickets</p>
                    <p className="text-3xl font-bold text-cyan-400">
                      {allTickets.length}
                    </p>
                  </div>
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm mb-2">Active Developers</p>
                    <p className="text-3xl font-bold text-emerald-400">
                      {developerAssigner
                        .getAllDevelopers()
                        .filter((d) => d.status === "online").length}
                    </p>
                  </div>
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm mb-2">Avg Response</p>
                    <p className="text-3xl font-bold text-amber-400">2-5 min</p>
                  </div>
                  <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm mb-2">Encryption</p>
                    <p className="text-lg font-bold text-emerald-400">
                      AES-256-GCM
                    </p>
                  </div>
                </div>
              </AnimatedCard>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
