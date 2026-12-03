// src/components/chat/ChatSidebar.tsx
import { useEffect } from "react";
import { MdGroupAdd } from "react-icons/md";
import { TiUserAdd } from "react-icons/ti";
import Button from "../fields/Button";
import type { ChatItem } from "../../interface";
import Service from "../../api/Service";

type RawChatPayload = {
  id?: string;
  group?: ChatItem["group"] & { createdAt?: string; updatedAt?: string };
  lastMessage?: string | null;
  updatedAt?: string | null;
  timestamp?: string | null;
  createdAt?: string | null;
  unread?: number | null;
  unreadCount?: number | null;
};

interface Props {
  recentChats: ChatItem[];
  activeChat: ChatItem | null;
  unreadChatIds: string[];
  setActiveChat: (chat: ChatItem) => void;
  setUnreadChatIds: React.Dispatch<React.SetStateAction<string[]>>;
  onAddGroupClick: () => void;
  setRecentChats: React.Dispatch<React.SetStateAction<ChatItem[]>>;
  refreshKey: number;
  projectName?: string;
}

const ChatSidebar: React.FC<Props> = ({
  recentChats,
  activeChat,
  unreadChatIds,
  setActiveChat,
  setUnreadChatIds,
  onAddGroupClick,
  setRecentChats,
  refreshKey,
  projectName,
}) => {
  const normalizedProjectName = projectName?.trim().toLocaleLowerCase();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await Service.AllChats();
        const rawList: unknown = Array.isArray(response)
          ? response
          : response?.data;
        const normalized = (Array.isArray(rawList) ? rawList : [])
          .map((chat: RawChatPayload): ChatItem | null => {
            if (!chat?.group?.id || !chat?.group?.name) {
              return null;
            }
            const fallbackTimestamp =
              chat?.updatedAt ||
              chat?.timestamp ||
              chat?.createdAt ||
              chat?.group?.updatedAt ||
              chat?.group?.createdAt ||
              new Date().toISOString();
            const unread =
              typeof chat?.unread === "number"
                ? chat.unread
                : typeof chat?.unreadCount === "number"
                ? chat.unreadCount
                : undefined;

            return {
              id: chat?.id ?? chat.group.id,
              group: {
                id: chat.group.id,
                name: chat.group.name,
              },
              lastMessage: chat?.lastMessage ?? undefined,
              unread,
              updatedAt: fallbackTimestamp,
            };
          })
          .filter(
            (chat): chat is ChatItem =>
              chat !== null &&
              (!normalizedProjectName ||
                chat.group.name.trim().toLocaleLowerCase() ===
                  normalizedProjectName),
          )
          .sort(
            (a, b) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );

        setRecentChats(normalized);
      } catch (error) {
        console.error("Failed to fetch chats", error);
      }
    };

    fetchChats();
  }, [setRecentChats, refreshKey, normalizedProjectName]);

  const selectChat = (chat: ChatItem) => {
    setActiveChat(chat);
    setUnreadChatIds((prev) => prev.filter((id) => id !== chat.group.id));
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-gray-200 bg-gray-50/70 flex justify-between items-center shrink-0">
        <h2 className="font-bold text-sm uppercase tracking-wider text-gray-800">
          Chats
        </h2>
        <span className="text-[11px] font-semibold text-gray-500 tabular-nums">
          {recentChats.length}
        </span>
      </div>

      {/* Chat List */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2.5 space-y-1.5 custom-scrollbar">
        {recentChats.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-400 italic">
            No conversations found
          </div>
        ) : (
          recentChats.map((chat) => {
            const isActive = activeChat?.group?.id === chat.group.id;
            const hasUnread =
              unreadChatIds.includes(chat.group.id) || (chat.unread ?? 0) > 0;

            return (
              <div
                key={chat.id}
                onClick={() => selectChat(chat)}
                className={`p-3 rounded-xl cursor-pointer transition-colors border ${
                  isActive
                    ? "bg-[#6bbd45]/12 border-[#6bbd45]/30"
                    : "border-transparent hover:bg-gray-50 hover:border-gray-200"
                }`}
              >
                <div className="flex justify-between items-center gap-2">
                  <h3 className="font-semibold text-xs sm:text-sm text-gray-900 truncate">
                    {chat.group.name}
                  </h3>
                  <span className="text-[11px] text-gray-500 shrink-0 tabular-nums">
                    {new Date(chat.updatedAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-1 gap-2">
                  <p className="text-xs text-gray-500 truncate normal-case">
                    {chat.lastMessage || "No messages"}
                  </p>
                  {hasUnread && !isActive && (
                    <span className="w-2 h-2 bg-[#6bbd45] rounded-full shrink-0" />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Buttons */}
      <div className="p-3 border-t flex gap-2">
        <Button
        //   onClick={() => setPrivateChatOpen(true)}
        >
          <TiUserAdd className="w-5 h-5" />
        </Button>
        <Button onClick={onAddGroupClick}>
          <MdGroupAdd className="w-5 h-5" />
        </Button>
      </div>

      {/* Modals */}
      {/* {addGroupOpen && <AddGroupModal onClose={() => setAddGroupOpen(false)} />}
      {privateChatOpen && (
        <AddGroupModal onClose={() => setPrivateChatOpen(false)} isPrivate />
      )} */}
    </div>
  );
};

export default ChatSidebar;
