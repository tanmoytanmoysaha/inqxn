import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getRouteApi } from "@tanstack/react-router";
import {
  Eye,
  Mic,
  MicOff,
  Radio,
  Send,
  Signal,
  StopCircle,
  Video,
  VideoOff,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  useLiveChatMessages,
  useLiveSessions,
  useSendLiveChat,
} from "../hooks/useBackend";
import type { LiveChatMessage } from "../types";

const routeApi = getRouteApi("/live/$id");

const DEMO_CHAT: LiveChatMessage[] = [
  {
    id: "c1",
    senderName: "Priya S.",
    text: "Amazing insights! 🔥",
    sentAt: Date.now() - 120000,
  },
  {
    id: "c2",
    senderName: "Rohit M.",
    text: "Which tools do you recommend for early-stage startups?",
    sentAt: Date.now() - 90000,
  },
  {
    id: "c3",
    senderName: "Kavya N.",
    text: "Love this, so valuable!",
    sentAt: Date.now() - 60000,
  },
  {
    id: "c4",
    senderName: "Arjun K.",
    text: "👏👏👏",
    sentAt: Date.now() - 45000,
  },
  {
    id: "c5",
    senderName: "Sneha I.",
    text: "Can we get the slides after?",
    sentAt: Date.now() - 30000,
  },
];

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LiveRoom() {
  const { id: sessionId } = routeApi.useParams();

  const { data: sessions } = useLiveSessions();
  const session = sessions?.find((s) => s.id === sessionId);

  const { data: serverMessages } = useLiveChatMessages(sessionId);
  const { mutateAsync: sendChat } = useSendLiveChat();

  const videoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [chatInput, setChatInput] = useState("");
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [viewerCount, setViewerCount] = useState(session?.viewerCount ?? 342);
  const [cameraError, setCameraError] = useState(false);
  const [localMessages, setLocalMessages] =
    useState<LiveChatMessage[]>(DEMO_CHAT);
  const [sending, setSending] = useState(false);

  // Merge server messages with local fallback
  const allMessages =
    serverMessages && serverMessages.length > 0
      ? serverMessages
      : localMessages;

  // Camera access
  useEffect(() => {
    let active = true;
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((stream) => {
        if (!active) {
          for (const t of stream.getTracks()) t.stop();
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(() => {
        if (active) setCameraError(true);
      });
    return () => {
      active = false;
      if (streamRef.current) {
        for (const t of streamRef.current.getTracks()) t.stop();
      }
    };
  }, []);

  // Animate viewer count
  useEffect(() => {
    const id = setInterval(() => {
      setViewerCount((v) => v + Math.floor(Math.random() * 3));
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Scroll chat to bottom
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }); // intentionally run after every render to track new messages

  function toggleMic() {
    if (streamRef.current) {
      for (const t of streamRef.current.getAudioTracks()) t.enabled = !isMicOn;
    }
    setIsMicOn((m) => !m);
  }

  function toggleCam() {
    if (streamRef.current) {
      for (const t of streamRef.current.getVideoTracks()) t.enabled = !isCamOn;
    }
    setIsCamOn((c) => !c);
  }

  async function handleSendChat(e: React.FormEvent) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatInput("");
    setSending(true);

    const localMsg: LiveChatMessage = {
      id: `local_${Date.now()}`,
      senderName: "You",
      text,
      sentAt: Date.now(),
    };
    setLocalMessages((prev) => [...prev, localMsg]);

    try {
      await sendChat({ sessionId, senderName: "Demo User", text });
    } catch {
      // already added locally
    } finally {
      setSending(false);
    }
  }

  function handleEndBroadcast() {
    if (streamRef.current) {
      for (const t of streamRef.current.getTracks()) t.stop();
    }
    toast.success("Broadcast ended", {
      description: "Your live session has been saved.",
    });
    window.history.back();
  }

  const title = session?.title ?? "Live Broadcast";
  const host = session?.hostName ?? "You";

  return (
    <div
      data-ocid="live_room.page"
      className="fixed inset-0 z-50 flex flex-col md:flex-row"
      style={{ background: "#040815" }}
    >
      {/* ── Video Area ─────────────────────────────────────────────────────── */}
      <div className="flex-1 relative flex flex-col min-h-0">
        {/* Video */}
        <div className="flex-1 relative bg-black overflow-hidden">
          {cameraError ? (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-4"
              style={{
                background: "linear-gradient(135deg, #0a1628, #060e1f)",
              }}
            >
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                }}
              >
                <Video className="w-10 h-10 text-white" />
              </div>
              <p className="text-white/60 text-sm">
                Camera unavailable — using demo preview
              </p>
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
              data-ocid="live_room.camera_preview"
              style={{ transform: "scaleX(-1)" }}
            />
          )}

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(4,8,21,0.95) 0%, transparent 40%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(4,8,21,0.7) 0%, transparent 30%)",
            }}
          />

          {/* Top bar */}
          <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              {/* LIVE badge */}
              <span
                data-ocid="live_room.live_badge"
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
                style={{
                  background: "rgba(255,30,60,0.9)",
                  color: "#fff",
                  boxShadow: "0 0 12px rgba(255,30,60,0.6)",
                }}
              >
                <Radio className="w-3 h-3 animate-pulse" />
                LIVE
              </span>
              {/* Signal quality */}
              <span
                className="flex items-center gap-1 text-[10px] font-medium text-white/60 px-2 py-0.5 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <Signal className="w-3 h-3 text-[#00C9A7]" /> HD
              </span>
            </div>
            {/* Viewer count */}
            <div
              data-ocid="live_room.viewer_count"
              className="flex items-center gap-1.5 text-xs font-semibold text-white px-3 py-1 rounded-full"
              style={{
                background: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <Eye className="w-3.5 h-3.5 text-[#FFD43B]" />
              {viewerCount.toLocaleString("en-IN")} watching
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 inset-x-0 px-4 pb-4">
            <p className="text-white font-display font-bold text-lg leading-tight drop-shadow-lg">
              {title}
            </p>
            <p className="text-white/60 text-xs mt-0.5 drop-shadow">{host}</p>

            {/* Controls */}
            <div
              data-ocid="live_room.controls"
              className="flex items-center gap-2 mt-3"
            >
              <button
                type="button"
                onClick={toggleMic}
                data-ocid="live_room.mic_toggle"
                aria-label={isMicOn ? "Mute mic" : "Unmute mic"}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: isMicOn
                    ? "rgba(255,255,255,0.15)"
                    : "rgba(239,68,68,0.3)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {isMicOn ? (
                  <Mic className="w-4 h-4 text-white" />
                ) : (
                  <MicOff className="w-4 h-4 text-red-400" />
                )}
              </button>
              <button
                type="button"
                onClick={toggleCam}
                data-ocid="live_room.cam_toggle"
                aria-label={isCamOn ? "Turn off camera" : "Turn on camera"}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: isCamOn
                    ? "rgba(255,255,255,0.15)"
                    : "rgba(239,68,68,0.3)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {isCamOn ? (
                  <Video className="w-4 h-4 text-white" />
                ) : (
                  <VideoOff className="w-4 h-4 text-red-400" />
                )}
              </button>
              <button
                type="button"
                onClick={handleEndBroadcast}
                data-ocid="live_room.end_broadcast_button"
                aria-label="End broadcast"
                className="flex items-center gap-2 px-4 h-10 rounded-full font-semibold text-sm text-white transition-all duration-200 ml-auto"
                style={{
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  boxShadow: "0 4px 16px rgba(239,68,68,0.4)",
                }}
              >
                <StopCircle className="w-4 h-4" />
                End Broadcast
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Chat Sidebar ───────────────────────────────────────────────────── */}
      <div
        data-ocid="live_room.chat_panel"
        className="w-full md:w-80 lg:w-96 flex flex-col border-t md:border-t-0 md:border-l"
        style={{
          background: "rgba(8,14,32,0.95)",
          backdropFilter: "blur(20px)",
          borderColor: "rgba(255,255,255,0.08)",
          maxHeight: "40vh",
          minHeight: "200px",
          flexShrink: 0,
        }}
      >
        {/* Chat header */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-[#00C9A7] animate-pulse" />
            <span className="text-sm font-bold text-white">Live Chat</span>
            <span className="text-xs text-white/40">{allMessages.length}</span>
          </div>
          <button
            type="button"
            onClick={() => window.history.back()}
            data-ocid="live_room.close_button"
            aria-label="Leave room"
            className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div
          data-ocid="live_room.chat_messages"
          className="flex-1 overflow-y-auto px-3 py-3 space-y-2 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.1)_transparent]"
          style={{ maxHeight: "calc(100% - 100px)" }}
        >
          {allMessages.map((msg, i) => (
            <div
              key={msg.id}
              data-ocid={`live_room.chat.item.${i + 1}`}
              className="flex gap-2"
            >
              <div
                className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[9px] font-bold text-white mt-0.5"
                style={{
                  background: `hsl(${(msg.senderName.charCodeAt(0) * 37) % 360}, 70%, 45%)`,
                }}
              >
                {msg.senderName.slice(0, 1)}
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[11px] font-semibold text-[#00C9A7]">
                    {msg.senderName}
                  </span>
                  <span className="text-[9px] text-white/25">
                    {formatTime(msg.sentAt)}
                  </span>
                </div>
                <p className="text-xs text-white/70 leading-snug break-words">
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSendChat}
          className="px-3 py-3 border-t flex gap-2"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
          data-ocid="live_room.chat_form"
        >
          <Input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Say something..."
            maxLength={200}
            data-ocid="live_room.chat_input"
            className="flex-1 h-9 text-xs bg-white/[0.06] border-white/10 text-white placeholder:text-white/30 focus:border-[#00C9A7]/50"
          />
          <Button
            type="submit"
            disabled={!chatInput.trim() || sending}
            size="sm"
            data-ocid="live_room.chat_send_button"
            aria-label="Send message"
            className="h-9 w-9 p-0 shrink-0 border-0"
            style={{
              background: chatInput.trim()
                ? "linear-gradient(135deg, #00C9A7, #0099FF)"
                : "rgba(255,255,255,0.07)",
            }}
          >
            <Send className="w-3.5 h-3.5 text-white" />
          </Button>
        </form>
      </div>

      <style>{`
        @media (min-width: 768px) {
          [data-ocid="live_room.chat_panel"] {
            max-height: 100vh;
            min-height: 0;
          }
        }
      `}</style>
    </div>
  );
}
