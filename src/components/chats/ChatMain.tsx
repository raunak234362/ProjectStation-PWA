/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/chat/ChatMain.tsx
import { Loader2, MessageSquare, Send } from "lucide-react";
import ChatHead from "./ChatHead";
import socket from "../../socket";
import { useSelector } from "react-redux";
import { useCallback, useEffect, useRef, useState } from "react";
import Service from "../../api/Service";
import type { ChatItem, Message, User } from "../../interface";
import "./chatMain.css";

interface Props {
  activeChat: ChatItem | null;
  setActiveChat: (chat: ChatItem | null) => void;
  recentChats: ChatItem[];
  onMessageSent?: (content: string, groupId: string) => void;
}

interface DisplayMessage {
  id: string;
  text: string;
  time: string;
  sender: "me" | "other";
  senderName?: string;
}

const ChatMain: React.FC<Props> = ({
  activeChat,
  setActiveChat,
  onMessageSent,
}) => {
  const userInfo = useSelector(
    (s: any) => (s.userData?.userData ?? s.userInfo?.userDetail ?? {}) as User,
  );
  const staffData = useSelector(
    (s: any) =>
      (s.userData?.staffData ?? s.userInfo?.staffData ?? []) as User[],
  );

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [oldestId, setOldestId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const groupId = activeChat?.group?.id ?? null;

  useEffect(() => {
    console.log("[ChatMain] Component State:", {
      groupId,
      userId: userInfo?.id,
      socketConnected: socket.connected,
      activeChatId: activeChat?.id,
    });
  }, [groupId, userInfo?.id, activeChat]);

  const sendMessage = () => {
    const content = input.trim();
    if (!content || !groupId) return;

    const payload = {
      groupId,
      content,
      taggedUserIds: [] as string[],
    };
    console.log("[ChatMain] Emitting groupMessages:", payload);
    socket.emit("groupMessages", payload);
   
    // Optimistic update
    const tempMsg: DisplayMessage = {
      id: Date.now().toString(), // Temporary ID
      text: content,
      time: new Date().toISOString(),
      sender: "me",
      senderName: `${userInfo?.firstName} ${userInfo?.lastName}`,
    };
    setMessages((prev) => [...prev, tempMsg]);
    onMessageSent?.(content, groupId);

    setInput("");
  };

  const fetchMessages = useCallback(
    async (lastId: string | null = null) => {
      if (!groupId) return;
      console.log("[ChatMain] Fetching messages...", { groupId, lastId });
      setLoading(true);
      try {
        const res = await Service.ChatByGroupID(groupId, lastId ?? undefined);
        console.log("[ChatMain] Fetch result:", res);
        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
            ? res.data
            : [];
        const newMsgs: DisplayMessage[] = list.map((m: Message) => ({
          id: m.id,
          text: m.content,
          time: m.createdAt,
          sender: m.senderId === userInfo?.id ? "me" : "other",
          senderName:
            m.senderId !== userInfo?.id
              ? `${m.sender?.firstName ?? ""} ${m.sender?.lastName ?? ""}`.trim()
              : undefined,
        }));

        if (newMsgs.length === 0) {
          setHasMore(false);
          return;
        }

        const reversed = newMsgs.reverse();
        setMessages((prev) => {
          const existing = new Set(prev.map((m) => m.id));
          const filtered = reversed.filter((m) => !existing.has(m.id));
          return [...filtered, ...prev];
        });

        setOldestId(reversed[0].id);
        if (newMsgs.length < 20) setHasMore(false);
      } catch (err) {
        console.error("[ChatMain] Fetch error:", err);
      } finally {
        setLoading(false);
      }
    },
    [groupId, userInfo.id],
  );

  // Load initial
  useEffect(() => {
    if (!groupId) return;
    setMessages([]);
    setOldestId(null);
    setHasMore(true);
    fetchMessages();
  }, [groupId, fetchMessages]);

  // Real‑time incoming
  useEffect(() => {
    const handler = (msg: any) => {
      console.log("[ChatMain] Socket received 'receiveGroupMessage':", msg);
      if (!groupId || msg.groupId !== groupId) {
        console.warn(
          "[ChatMain] Message ignored - Group mismatch or no GroupID",
          {
            currentGroupId: groupId,
            msgGroupId: msg.groupId,
          },
        );
        return;
      }

      // Check if message already exists to prevent duplicates
      setMessages((prev) => {
        if (prev.some((m) => m.id === msg.id)) {
          console.log("[ChatMain] Duplicate message ignored:", msg.id);
          return prev;
        }

        const sender = staffData.find((s) => s?.id === msg.senderId);
        const newMsg: DisplayMessage = {
          id: msg.id,
          text: msg.content,
          time: msg.createdAt,
          sender: msg.senderId === userInfo?.id ? "me" : "other",
          senderName: sender
            ? `${sender.firstName} ${sender.lastName}`
            : undefined,
        };
        console.log("[ChatMain] Adding new real-time message:", newMsg);
        return [...prev, newMsg];
      });
    };
    console.log("[ChatMain] Setting up 'receiveGroupMessage' listener");
    socket.on("receiveGroupMessage", handler);
    console.log("[ChatMain] Setting up 'customNotification' listener");
    socket.on("customNotification", handler);
    return () => {
      console.log("[ChatMain] Removing 'receiveGroupMessage' listener");
      socket.off("receiveGroupMessage", handler);
      socket.off("customNotification", handler);
    };
  }, [groupId, userInfo?.id, staffData]);

  // Scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Infinite scroll
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const onScroll = () => {
      if (container.scrollTop < 100 && hasMore && !loading) {
        fetchMessages(oldestId);
      }
    };
    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, [oldestId, hasMore, loading, groupId, fetchMessages]);

  const formatMessage = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      const words = line.split(" ");
      return (
        <p key={i} className="wrap-break-word">
          {words.map((w, j) =>
            w.startsWith("@") ? (
              <span key={j} className="text-blue-600 font-medium">
                {w}{" "}
              </span>
            ) : (
              w + " "
            ),
          )}
        </p>
      );
    });
  };

  if (!groupId || !activeChat?.group) {
    return (
      <div className="flex flex-col h-full bg-slate-50/50 items-center justify-center gap-2 text-gray-500 text-sm">
        <div className="p-3 rounded-full bg-white border border-gray-200 shadow-2xs">
          <MessageSquare className="w-6 h-6 text-[#6bbd45]" />
        </div>
        <p className="font-semibold text-gray-700">
          Select a chat to start messaging
        </p>
      </div>
    );
  }

  return (
    <div className="chat-main-bg flex flex-col h-full min-h-0">
      <ChatHead contact={activeChat} onBack={() => setActiveChat(null)} />

      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 custom-scrollbar"
      >
        {loading && (
          <div className="flex items-center justify-center gap-2 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6bbd45]" />
            Loading messages...
          </div>
        )}

        {!loading && messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center py-10 px-4">
            <div className="p-3.5 rounded-full bg-white border border-gray-200 shadow-xs mb-3">
              <MessageSquare className="w-6 h-6 text-[#6bbd45]" />
            </div>
            <p className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              No messages yet
            </p>
            <p className="text-xs text-gray-500 mt-1 normal-case">
              Start the conversation with your project team below.
            </p>
          </div>
        )}

        {messages.map((msg) => {
          const time = new Date(msg.time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={msg?.id}
              className={`flex ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              } mb-3`}
            >
              <div
                className={`max-w-[80%] sm:max-w-md px-3.5 py-2.5 rounded-2xl shadow-2xs ${
                  msg.sender === "me"
                    ? "bg-[#6bbd45]/15 border border-[#6bbd45]/30 text-gray-900 rounded-tr-sm"
                    : "bg-white border border-gray-200 text-gray-900 rounded-tl-sm"
                }`}
              >
                {msg.sender === "other" && msg.senderName && (
                  <p className="text-[11px] font-bold text-[#3a8a1a] mb-1">
                    {msg.senderName}
                  </p>
                )}
                <div className="text-sm leading-relaxed normal-case">
                  {formatMessage(msg.text)}
                </div>
                <p className="text-right text-[10px] font-medium text-gray-500 mt-1">
                  {time}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="px-4 py-3 bg-white border-t border-gray-200 shrink-0">
        <div className="flex items-end gap-2.5">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 resize-none bg-gray-50 focus:bg-white border border-gray-300 focus:border-[#6bbd45] rounded-xl px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6bbd45]/20 max-h-32 transition-colors normal-case"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!input.trim()}
            aria-label="Send message"
            className="h-10 px-4 rounded-xl bg-[#6bbd45] hover:bg-[#5aa838] disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center gap-1.5 font-semibold text-xs uppercase tracking-wide shadow-2xs transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatMain;
