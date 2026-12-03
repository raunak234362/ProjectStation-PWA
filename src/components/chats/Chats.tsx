// src/pages/Chats.tsx
import { MessageSquare } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import ChatMain from "./ChatMain";
import ChatSidebar from "./ChatSidebar";
import useGroupMessages from "../../hooks/userGroupMessages";
import type { ChatItem } from "../../interface";
import AddChatGroup from "./AddChatGroup";

interface ChatsProps {
  projectName?: string;
}

const Chats: React.FC<ChatsProps> = ({ projectName }) => {
  const [recentChats, setRecentChats] = useState<ChatItem[]>([]);
  const [activeChat, setActiveChat] = useState<ChatItem | null>(null);
  const [unreadIds, setUnreadIds] = useState<string[]>([]);
  const [isAddGroupOpen, setIsAddGroupOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Real‑time updates
  const handleGroupMessage = useCallback(
    (msg: any) => {
      setRecentChats((prev) => {
        const updated = prev.map((c) =>
          c.group.id === msg.groupId
            ? { ...c, lastMessage: msg.content, updatedAt: msg.createdAt }
            : c,
        );
        const target = updated.find((c) => c.group.id === msg.groupId);
        if (!target) return prev;

        const filtered = updated.filter((c) => c.group.id !== msg.groupId);
        return [target, ...filtered];
      });

      if (msg.groupId !== activeChat?.group?.id) {
        setUnreadIds((prev) =>
          prev.includes(msg.groupId) ? prev : [...prev, msg.groupId],
        );
      }
    },
    [activeChat?.group?.id, recentChats],
  );

  useGroupMessages(handleGroupMessage);

  useEffect(() => {
    if (!projectName) return;
    const projectChat = recentChats[0];
    if (projectChat && activeChat?.group?.id !== projectChat.group.id) {
      setActiveChat(projectChat);
    }
  }, [projectName, recentChats, activeChat?.group?.id]);

  const handleMessageSent = (content: string, groupId: string) => {
    setRecentChats((prev) => {
      const updated = prev.map((c) =>
        c.group.id === groupId
          ? { ...c, lastMessage: content, updatedAt: new Date().toISOString() }
          : c,
      );
      const target = updated.find((c) => c.group.id === groupId);
      if (!target) return prev;

      const filtered = updated.filter((c) => c.group.id !== groupId);
      return [target, ...filtered];
    });
  };

  const handleAddGroupClick = () => {
    setActiveChat(null);
    setIsAddGroupOpen(true);
  };

  const handleCloseAddGroup = () => setIsAddGroupOpen(false);
  const handleGroupCreated = () => {
    setRefreshKey((prev) => prev + 1);
    setIsAddGroupOpen(false);
  };

  return (
    <div
      className={`flex w-full ${
        projectName
          ? "h-[calc(100vh-210px)] min-h-[460px]"
          : "md:h-[90vh] h-[88vh]"
      } overflow-hidden bg-white border border-gray-200 rounded-2xl shadow-sm`}
    >
      {/* Desktop */}
      <div className="hidden md:flex w-full h-full min-h-0">
        <div className={projectName ? "hidden" : "w-80 shrink-0 h-full min-h-0"}>
          <ChatSidebar
            recentChats={recentChats}
            activeChat={activeChat}
            unreadChatIds={unreadIds}
            setActiveChat={setActiveChat}
            setUnreadChatIds={setUnreadIds}
            onAddGroupClick={handleAddGroupClick}
            setRecentChats={setRecentChats}
            refreshKey={refreshKey}
            projectName={projectName}
          />
        </div>
        <div className="flex-1 min-w-0 h-full min-h-0 flex flex-col">
          {isAddGroupOpen ? (
            <AddChatGroup
              onClose={handleCloseAddGroup}
              onCreated={handleGroupCreated}
            />
          ) : activeChat ? (
            <ChatMain
              activeChat={activeChat}
              setActiveChat={setActiveChat}
              recentChats={recentChats}
              onMessageSent={handleMessageSent}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-500 bg-slate-50/50">
              <div className="p-3 rounded-full bg-white border border-gray-200 shadow-2xs">
                <MessageSquare className="w-6 h-6 text-[#6bbd45]" />
              </div>
              <p className="text-sm font-semibold text-gray-700">
                {projectName
                  ? "No project chat group found"
                  : "Select a chat to start messaging"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden w-full h-full min-h-0 flex flex-col">
        {projectName ? (
          activeChat ? (
            <ChatMain
              activeChat={activeChat}
              setActiveChat={setActiveChat}
              recentChats={recentChats}
              onMessageSent={handleMessageSent}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-500 bg-slate-50/50">
              <div className="p-3 rounded-full bg-white border border-gray-200 shadow-2xs">
                <MessageSquare className="w-6 h-6 text-[#6bbd45]" />
              </div>
              <p className="text-sm font-semibold text-gray-700">
                No project chat group found
              </p>
            </div>
          )
        ) : isAddGroupOpen ? (
          <AddChatGroup
            onClose={handleCloseAddGroup}
            onCreated={handleGroupCreated}
          />
        ) : !activeChat ? (
          <ChatSidebar
            recentChats={recentChats}
            activeChat={activeChat}
            unreadChatIds={unreadIds}
            setActiveChat={setActiveChat}
            setUnreadChatIds={setUnreadIds}
            onAddGroupClick={handleAddGroupClick}
            setRecentChats={setRecentChats}
            refreshKey={refreshKey}
            projectName={projectName}
          />
        ) : (
          <ChatMain
            activeChat={activeChat}
            setActiveChat={setActiveChat}
            recentChats={recentChats}
            onMessageSent={handleMessageSent}
          />
        )}
      </div>
    </div>
  );
};

export default Chats;
