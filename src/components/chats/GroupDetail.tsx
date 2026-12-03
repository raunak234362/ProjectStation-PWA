/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import type { User } from "../../interface";
import Service from "../../api/Service";

interface Props {
  group: { id: string; name: string };
  onClose: () => void;
}

const GroupDetail: React.FC<Props> = ({ group, onClose }) => {
  const [groupMembers, setGroupMembers] = useState<User[]>([]);

  useEffect(() => {
    const fetchGroupMembers = async () => {
      try {
        const response = await Service.GetGroupMembers(group.id);
        const data = response?.data || response;
        if (data && Array.isArray(data.members)) {
          const members = data.members
            .map((item: any) => item.members || item)
            .filter(Boolean);
          setGroupMembers(members);
        }
      } catch (error) {
        console.error("Failed to fetch group members", error);
      }
    };

    fetchGroupMembers();
  }, [group.id]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/70">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-gray-900 uppercase tracking-tight truncate">
              {group.name}
            </h2>
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5 mt-0.5">
              <Users className="w-3.5 h-3.5 text-[#6bbd45]" />
              Members ({groupMembers.length})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 bg-red-50 text-black border border-red-300 rounded-lg hover:bg-red-100 transition-all font-bold text-xs uppercase tracking-tight shadow-2xs cursor-pointer shrink-0"
          >
            Close
          </button>
        </div>

        {/* Members List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {groupMembers.length === 0 ? (
            <div className="text-center text-gray-500 py-8 text-sm">
              No members found.
            </div>
          ) : (
            groupMembers.map((member, index) => (
              <div
                key={member.id || index}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-200/80 bg-gray-50/70"
              >
                <div className="w-9 h-9 rounded-lg bg-[#6bbd45]/15 border border-[#6bbd45]/30 flex items-center justify-center text-[#3a8a1a] font-bold text-xs shrink-0">
                  {member.firstName?.[0] || ""}
                  {member.lastName?.[0] || ""}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {member.firstName} {member.lastName}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupDetail;
