// src/components/chat/ChatHead.tsx
import { ArrowLeft, MoreVertical } from "lucide-react";
import { useState } from "react";
import type { ChatItem } from "../../interface";
import GroupDetail from "./GroupDetail";

interface Props {
  contact: ChatItem | null;
  onBack?: () => void;
}

const ChatHead: React.FC<Props> = ({ contact, onBack }) => {
  const [detailOpen, setDetailOpen] = useState(false);
  const group = contact?.group;
  const groupName = group?.name || "Project Chat";
  const initials = groupName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");

  return (
    <div className="px-5 py-3.5 border-b border-gray-200 bg-white flex justify-between items-center shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="md:hidden inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold uppercase tracking-wide cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
        )}
        <div className="w-8 h-8 rounded-lg bg-[#6bbd45]/15 border border-[#6bbd45]/30 text-[#3a8a1a] font-bold text-xs flex items-center justify-center shrink-0">
          {initials || "CH"}
        </div>
        <h2
          className="font-bold text-sm sm:text-base text-gray-900 cursor-pointer hover:text-[#3a8a1a] transition-colors truncate uppercase tracking-tight"
          onClick={() => setDetailOpen(true)}
          title={groupName}
        >
          {groupName}
        </h2>
      </div>

      <button
        type="button"
        onClick={() => setDetailOpen(true)}
        aria-label="Group details"
        className="w-9 h-9 rounded-lg bg-gray-50 hover:bg-[#6bbd45]/15 text-gray-700 hover:text-[#3a8a1a] border border-gray-200 hover:border-[#6bbd45]/40 flex items-center justify-center transition-colors cursor-pointer shrink-0"
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {detailOpen && group && (
        <GroupDetail group={group} onClose={() => setDetailOpen(false)} />
      )}
    </div>
  );
};

export default ChatHead;
