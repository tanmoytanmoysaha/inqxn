import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MailSearch,
  MessageSquare,
  MoreHorizontal,
  Phone,
  Search,
  Send,
  Video,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "../components/Avatar";
import { GradientText } from "../components/GradientText";
import { useDemoAuth } from "../contexts/DemoAuthContext";
import {
  useConversations,
  useMessages,
  useSendMessage,
} from "../hooks/useBackend";
import type { Conversation } from "../types";

function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts / 1_000_000n);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

// Live polling indicator dot
function LiveDot({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <span
      className="relative flex items-center gap-1.5 text-[10px] text-primary/80 font-mono"
      title="Live — refreshing every 2.5s"
    >
      <span className="relative flex w-2 h-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
        <span className="relative inline-flex rounded-full w-2 h-2 bg-primary" />
      </span>
      Live
    </span>
  );
}

export default function Messages() {
  const { data: conversations, isLoading } = useConversations();
  const { demoUser } = useDemoAuth();
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Resolve selected conversation
  const selected: Conversation | undefined =
    selectedId != null
      ? (conversations?.find((c) => c.id === selectedId) ?? undefined)
      : undefined;

  // Polling messages for the active thread
  const { data: liveMessages, isFetching: isPolling } = useMessages(selectedId);

  const sendMutation = useSendMessage();

  // Merge live polled messages over conversation messages
  const displayMessages =
    liveMessages && liveMessages.length > 0
      ? liveMessages
      : (selected?.messages ?? []);

  // Auto-scroll to bottom whenever messages change
  const scrollToBottom = useRef(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  useEffect(() => {
    scrollToBottom.current();
  });

  const filteredConvs = (conversations ?? []).filter((c) =>
    c.participantName.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelectConv(id: bigint) {
    setSelectedId(id);
    setMobileShowThread(true);
  }

  function handleBackToList() {
    setMobileShowThread(false);
  }

  async function handleSend() {
    const trimmed = message.trim();
    if (!trimmed || selectedId === null) return;
    setMessage("");
    await sendMutation.mutateAsync({
      conversationId: selectedId,
      text: trimmed,
    });
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* ─── Left panel: conversation list ─── */}
      <div
        className={cn(
          "flex flex-col border-r border-border/40 bg-card/20 shrink-0 transition-all duration-300",
          "sm:flex sm:w-[300px] lg:w-[340px]",
          mobileShowThread ? "hidden sm:flex" : "flex w-full",
        )}
      >
        {/* Header */}
        <div className="px-4 pt-5 pb-3 border-b border-border/30 shrink-0">
          <h1 className="font-display font-bold text-xl mb-3">
            <GradientText>Messages</GradientText>
          </h1>

          {/* Qmail callout banner */}
          <Link
            to="/qmail"
            data-ocid="messages.qmail_banner.link"
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl mb-3 group transition-smooth hover:opacity-90"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,201,167,0.10), rgba(255,212,59,0.07))",
              border: "1px solid rgba(0,201,167,0.22)",
            }}
          >
            <MailSearch
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: "#00C9A7" }}
            />
            <span className="text-xs text-foreground/80 flex-1 font-medium">
              Want to reach anyone?{" "}
              <span style={{ color: "#00C9A7" }} className="font-bold">
                Try Qmail →
              </span>
            </span>
            <ArrowRight className="w-3 h-3 text-muted-foreground/50 group-hover:text-muted-foreground transition-smooth" />
          </Link>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              data-ocid="messages.search_input"
              className="pl-9 bg-muted/20 border-border/40 focus:bg-muted/30"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div
              className="p-4 space-y-3"
              data-ocid="messages.list.loading_state"
            >
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-3 px-2">
                  <Skeleton className="w-9 h-9 rounded-full shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-2/3 rounded" />
                    <Skeleton className="h-2.5 w-full rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredConvs.length === 0 ? (
            <div
              className="p-8 flex flex-col items-center justify-center gap-3"
              data-ocid="messages.list.empty_state"
            >
              <MessageSquare className="w-10 h-10 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground text-center">
                No conversations found
              </p>
            </div>
          ) : (
            filteredConvs.map((conv, i) => {
              const isActive = selected?.id === conv.id;
              const hasUnread = Number(conv.unreadCount) > 0;
              return (
                <button
                  key={String(conv.id)}
                  type="button"
                  data-ocid={`messages.conversation.item.${i + 1}`}
                  onClick={() => handleSelectConv(conv.id)}
                  className={cn(
                    "w-full text-left px-4 py-3.5 border-b border-border/15 transition-smooth",
                    "hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    isActive &&
                      "glass-card bg-primary/[0.08] border-l-[3px] border-l-primary",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative shrink-0">
                      <Avatar name={conv.participantName} size="sm" />
                      {/* Live dot on active conversation */}
                      {isActive && selectedId !== null && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-background">
                          <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-70" />
                          <span className="relative block w-full h-full rounded-full bg-primary" />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <p
                          className={cn(
                            "text-sm font-semibold truncate",
                            isActive ? "text-primary" : "text-foreground",
                          )}
                        >
                          {conv.participantName}
                        </p>
                        <span className="text-[10px] text-muted-foreground shrink-0">
                          {timeAgo(conv.lastMessageTime)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground/70 truncate mb-0.5">
                        {conv.participantRole}
                      </p>
                      <p
                        className={cn(
                          "text-xs truncate",
                          hasUnread
                            ? "text-foreground/80 font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {conv.lastMessage}
                      </p>
                    </div>
                    {hasUnread && (
                      <span
                        className="shrink-0 mt-0.5 min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center text-[10px] font-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, #FFD43B 0%, #FFA500 100%)",
                          color: "#1a1a1a",
                        }}
                      >
                        {String(conv.unreadCount)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ─── Right panel: conversation thread ─── */}
      {selected ? (
        <div
          className={cn(
            "flex-1 flex flex-col min-w-0 overflow-hidden",
            mobileShowThread ? "flex" : "hidden sm:flex",
          )}
        >
          {/* Thread header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 bg-card/30 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Back button — mobile only */}
              <button
                type="button"
                className="sm:hidden p-1.5 rounded-lg hover:bg-muted/60 transition-smooth text-muted-foreground"
                onClick={handleBackToList}
                aria-label="Back to conversations"
                data-ocid="messages.back_button"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <Avatar name={selected.participantName} size="md" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-foreground text-sm leading-tight">
                    {selected.participantName}
                  </p>
                  <LiveDot active={isPolling || true} />
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {selected.participantRole}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="Voice call"
                data-ocid="messages.audio_call_button"
              >
                <Phone className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="Video call"
                data-ocid="messages.video_call_button"
              >
                <Video className="w-4 h-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="More options"
                data-ocid="messages.more_options_button"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages scroll area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {displayMessages.map((msg, i) => (
              <div
                key={String(msg.id)}
                data-ocid={`messages.message.item.${i + 1}`}
                className={cn(
                  "flex items-end gap-2",
                  msg.isOwn ? "flex-row-reverse" : "flex-row",
                )}
              >
                {/* Avatar */}
                {!msg.isOwn && (
                  <Avatar
                    name={msg.senderName}
                    size="xs"
                    className="mb-5 shrink-0"
                  />
                )}
                {msg.isOwn && demoUser && (
                  <Avatar
                    name={demoUser.name}
                    size="xs"
                    className="mb-5 shrink-0"
                  />
                )}

                {/* Bubble + timestamp */}
                <div
                  className={cn(
                    "flex flex-col max-w-[68%] gap-0.5",
                    msg.isOwn ? "items-end" : "items-start",
                  )}
                >
                  {msg.isOwn ? (
                    <div
                      className="px-4 py-2.5 text-sm leading-relaxed text-white rounded-2xl rounded-br-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, #00C9A7 0%, #0099FF 100%)",
                      }}
                    >
                      {msg.text}
                    </div>
                  ) : (
                    <div className="glass-card px-4 py-2.5 text-sm leading-relaxed text-foreground rounded-2xl rounded-bl-sm">
                      {msg.text}
                    </div>
                  )}
                  <div className="flex items-center gap-1 px-1">
                    <Clock className="w-2.5 h-2.5 text-muted-foreground/60" />
                    <span className="text-[10px] text-muted-foreground/60">
                      {timeAgo(msg.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Optimistic sending indicator */}
            {sendMutation.isPending && (
              <div
                className="flex items-end gap-2 flex-row-reverse"
                data-ocid="messages.send.loading_state"
              >
                {demoUser && (
                  <Avatar
                    name={demoUser.name}
                    size="xs"
                    className="mb-5 shrink-0"
                  />
                )}
                <div className="flex flex-col max-w-[68%] gap-0.5 items-end">
                  <div
                    className="px-4 py-2.5 text-sm leading-relaxed text-white/70 rounded-2xl rounded-br-sm opacity-60"
                    style={{
                      background:
                        "linear-gradient(135deg, #00C9A7 0%, #0099FF 100%)",
                    }}
                  >
                    Sending…
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div className="px-4 pb-4 pt-2 flex items-center gap-2 border-t border-border/30 bg-card/10 shrink-0">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Message ${selected.participantName}…`}
              data-ocid="messages.compose.input"
              className="flex-1 bg-muted/20 border-border/40 focus:bg-muted/30"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void handleSend();
                }
              }}
            />
            <Button
              type="button"
              size="icon"
              data-ocid="messages.send.button"
              disabled={!message.trim() || sendMutation.isPending}
              onClick={() => void handleSend()}
              className="border-0 hover:opacity-90 transition-smooth shrink-0 disabled:opacity-40"
              style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #0099FF 100%)",
                color: "#fff",
              }}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ) : (
        // Empty state — desktop only (mobile hides this panel)
        <div
          className="flex-1 hidden sm:flex items-center justify-center"
          data-ocid="messages.empty_state"
        >
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MessageSquare className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground">
              Select a conversation
            </h3>
            <p className="text-sm text-muted-foreground max-w-[200px]">
              Choose a conversation from the left to start chatting
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
