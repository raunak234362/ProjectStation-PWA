import React, { useEffect, useState } from "react";
import {
  Loader2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
  ClipboardList,
  User,
  Tag,
  Edit,
  Plus,
} from "lucide-react";
import Service from "../../../api/Service";
import { toast } from "react-toastify";
import { Button } from "../../ui/button";
import EditMileStone from "./EditMileStone";
import UpdateCompletionPer from "./UpdateCompletionPer";
import DataTable from "../../ui/table";
import MilestoneResponseModal from "./MilestoneResponseModal";
import MilestoneResponseDetailsModal from "./MilestoneResponseDetailsModal";
import { formatDateTime } from "../../../utils/dateUtils";
import AddSubmittal from "../../submittals/AddSubmittals";
import { useDispatch } from "react-redux";
import { setMilestonesForProject } from "../../../store/milestoneSlice";
import {
  getMilestoneDelayDetails,
  resolveMilestoneSchedule,
} from "../../../utils/calculateTaskSchedule";
import TaskScheduleProgress from "../TaskScheduleProgress";

const InfoCard = ({
  icon,
  label,
  value,
  color,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  bg: string;
}) => (
  <div className="flex flex-col gap-1">
    <span className="text-sm font-semibold text-black uppercase tracking-wider">
      {label}
    </span>
    <div className="flex items-center gap-2 mt-1">
      <div className={`p-2 ${bg} ${color} rounded-xl shadow-sm`}>{icon}</div>
      <span className="text-sm font-bold text-gray-800">{value}</span>
    </div>
  </div>
);

interface Milestone {
  id: string | number;
  subject: string;
  subSubject?: string;
  description: string;
  approvalDate: string;
  CDApprovalDate?: string;
  status: string;
  date: string;
  startDate?: string;
  createdAt?: string;
  updatedAt?: string;
  project?: {
    name: string;
    id?: string | number;
    approvalDateChangeReason?: string | null;
    fabricationDateChangeReason?: string | null;
  };
  project_id?: string | number;
  Tasks?: Array<any>;
  tasks?: Array<any>;
  percentage?: string | number;
  completionPercentage?: string | number;
  completeionPercentage?: string | number;
  reason?: string;
  responses?: any[];
  currentVersionId?: string | number;
  versions?: {
    id: string | number;
    versionNumber?: number;
    createdAt?: string;
    approvalDate?: string;
    description?: string;
    reason?: string | null;
    approvalDateChangeReason?: string | null;
    fabricationDateChangeReason?: string | null;
    responses?: any[];
  }[];
}

interface GetMilestoneByIDProps {
  row: any;
  close: () => void;
  onUpdate?: () => void;
}

const GetMilestoneByID: React.FC<GetMilestoneByIDProps> = ({
  row,
  close,
  onUpdate,
}) => {
  const dispatch = useDispatch();
  const [milestone, setMilestone] = useState<Milestone | null>(null);
  const [expandedVersionId, setExpandedVersionId] = useState<
    string | number | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUpdateProgressModalOpen, setIsUpdateProgressModalOpen] =
    useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState<any | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isAddSubmittalOpen, setIsAddSubmittalOpen] = useState(false);
  const [showTasksModal, setShowTasksModal] = useState(false);

  const id = row?.id;
  const userRole = sessionStorage.getItem("userRole")?.toUpperCase() || "";
  const isClient = userRole === "CLIENT" || userRole === "CLIENT_ADMIN";
  const isConnectionDesigner =
    userRole === "CONNECTION_DESIGNER_ENGINEER" ||
    userRole === "CONNECTION_DESIGNER_ADMIN";

  const fetchMilestone = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await Service.GetMilestoneById(id.toString());
      const milestoneData = response?.data || null;
      if (!milestoneData) {
        setMilestone(null);
        return;
      }

      const projectId = milestoneData.project_id || milestoneData.project?.id;
      const project = milestoneData.project;
      const hasProjectReasons =
        project?.approvalDateChangeReason !== undefined &&
        project?.fabricationDateChangeReason !== undefined;

      if (projectId && !hasProjectReasons) {
        const projectResponse = await Service.GetProjectById(
          projectId.toString(),
        );
        milestoneData.project = {
          ...project,
          ...projectResponse?.data,
        };
      }

      setMilestone(milestoneData);
    } catch (error) {
      console.error("Error fetching milestone:", error);
      toast.error("Failed to load milestone details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMilestone();
  }, [id]);

  const refreshReduxStore = async (projId: string) => {
    if (!projId) return;
    try {
      const response = await Service.GetProjectMilestoneById(projId);
      if (response && response.data) {
        dispatch(
          setMilestonesForProject({
            projectId: projId,
            milestones: response.data,
          }),
        );
      }
    } catch (error) {
      console.error("Error refreshing milestones in Redux:", error);
    }
  };

  const handleSuccess = async () => {
    await fetchMilestone();
    const projId =
      milestone?.project_id || milestone?.project?.id || row?.project_id;
    if (projId) {
      await refreshReduxStore(projId.toString());
    }
    if (onUpdate) onUpdate();
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await Service.DeleteMilestoneById(id.toString());
      toast.success("Milestone deleted successfully");
      const projId =
        milestone?.project_id || milestone?.project?.id || row?.project_id;
      if (projId) {
        await refreshReduxStore(projId.toString());
      }
      if (onUpdate) onUpdate();
      close();
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete milestone");
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "—";
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  };

  const getStatusConfig = (status?: string) => {
    const configs: Record<
      string,
      { label: string; bg: string; text: string; border: string }
    > = {
      APPROVED: {
        label: "Approved",
        bg: "bg-emerald-100",
        text: "text-emerald-700",
        border: "border-emerald-300",
      },
      PENDING: {
        label: "Pending",
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        border: "border-yellow-300",
      },
      REJECTED: {
        label: "Rejected",
        bg: "bg-red-100",
        text: "text-red-700",
        border: "border-red-300",
      },
    };
    return (
      configs[status?.toUpperCase() || ""] || {
        label: status || "Unknown",
        bg: "bg-gray-100",
        text: "text-gray-700",
        border: "border-gray-300",
      }
    );
  };

  const responseColumns = [
    {
      accessorKey: "description",
      header: "Message",
      cell: ({ row }: any) => {
        const plainText =
          row.original.description?.replace(/<[^>]*>?/gm, "") || "";
        return (
          <p className="truncate max-w-[300px] text-xs sm:text-sm">
            {plainText}
          </p>
        );
      },
    },
    {
      accessorKey: "user",
      header: "By",
      cell: ({ row }: any) => {
        const user = row.original.user;
        const name = user
          ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
          : null;
        return (
          <div className="flex items-center gap-1.5">
            <User className="w-3 h-3 text-gray-400 shrink-0" />
            <span className="text-xs font-semibold text-gray-700 truncate max-w-[120px]">
              {name || user?.username || "—"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const s = row.original.status;
        const cls =
          s === "ON_TIME"
            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : s === "DELAYED"
              ? "bg-red-50 text-red-700 border-red-200"
              : s === "NOT_STARTED"
                ? "bg-gray-50 text-gray-600 border-gray-200"
                : s === "CLARIFICATION_REQUIRED"
                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                  : s === "APPROVED"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : s === "REJECTED"
                      ? "bg-red-50 text-red-700 border-red-200"
                      : "bg-gray-50 text-gray-600 border-gray-200";
        return (
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-tight border ${cls}`}
          >
            {s?.replace(/_/g, " ") || "—"}
          </span>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "Date",
      cell: ({ row }: any) => (
        <span className="text-gray-500 text-[10px] sm:text-xs">
          {formatDateTime(row.original.createdAt)}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center">
          <Loader2 className="w-10 h-10 animate-spin text-green-600" />
          <p className="mt-4 text-sm font-medium text-gray-700">
            Loading milestone details...
          </p>
        </div>
      </div>
    );
  }

  if (!milestone) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-lg font-semibold text-gray-700">
          Milestone Not Found
        </p>
        <p className="text-gray-700 mt-1">
          This milestone may have been removed.
        </p>
        <Button
          onClick={close}
          className="mt-6 px-6 py-2 bg-green-600 text-white hover:bg-green-700 transition"
        >
          Go Back
        </Button>
      </div>
    );
  }

  const statusConfig = getStatusConfig(milestone.status);

  // Responses are nested inside versions — flatten + sort newest first
  const allResponses = (milestone.versions || [])
    .flatMap((v) => v.responses || [])
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200 project-component-container">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] border border-gray-200 overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className=" px-6 py-4 border-b flex justify-between items-center bg-gray-50/30 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black leading-tight">
                {milestone.subject}{milestone.subSubject ? ` - ${milestone.subSubject}` : ""}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!isClient && !isConnectionDesigner && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsAddSubmittalOpen(true)}
                  className="text-black border border-black bg-[#6bbd45]/10 hover:bg-[#6bbd45]/20 flex items-center gap-2 h-9"
                >
                  <Plus className="w-4 h-4" />
                  Create Submittal
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsUpdateProgressModalOpen(true)}
                  className="text-black border border-black bg-white hover:bg-green-50 flex items-center gap-2 h-9"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Update Progress
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditModalOpen(true)}
                  className="text-black border border-black bg-white hover:bg-green-50 flex items-center gap-2 h-9"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
              </>
            )}
            <button
              onClick={close}
              className="px-6 py-1.5 bg-red-50 text-black border-2 border-red-700/80 rounded-lg hover:bg-red-100 transition-all font-bold text-sm uppercase tracking-tight shadow-sm"
            >
              Close
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8 overflow-y-auto flex-1 custom-scrollbar">
          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard
              icon={<Calendar className="w-5 h-5" />}
              label="Submittal Date"
              value={formatDate(milestone.approvalDate)}
              color="text-blue-600"
              bg="bg-blue-50"
            />
            {!isClient && (
              <InfoCard
                icon={<Calendar className="w-5 h-5" />}
                label="CD Submittal Date"
                value={formatDate(milestone.CDApprovalDate)}
                color="text-blue-600"
                bg="bg-blue-50"
              />
            )}
            <InfoCard
              icon={<Clock className="w-5 h-5" />}
              label="Created On"
              value={formatDate(milestone.date)}
              color="text-purple-600"
              bg="bg-purple-50"
            />
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold text-black uppercase tracking-wider">
                Status
              </span>
              <div
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold border-2 ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border} w-fit mt-1`}
              >
                {statusConfig.label}
              </div>
            </div>
            <InfoCard
              icon={<Tag className="w-5 h-5" />}
              label="Project"
              value={milestone.project?.name || "—"}
              color="text-green-600"
              bg="bg-green-50"
            />
            <div className="flex flex-col gap-1 w-full col-span-1 md:col-span-2 lg:col-span-1">
              <span className="text-sm font-semibold text-black uppercase tracking-wider">
                Progress
              </span>
              <div className="mt-2 w-full">
                {(() => {
                  const schedule = resolveMilestoneSchedule(milestone);
                  return (
                    <TaskScheduleProgress
                      schedule={schedule}
                      showDayCounts={schedule.hasValidScheduleDates}
                    />
                  );
                })()}
              </div>
            </div>
          </div>

          {/* VERSION HISTORY */}
          {milestone?.versions && milestone.versions.length > 0 && (
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-black uppercase tracking-widest flex items-center gap-2">
                  <Clock className="w-4 h-4 text-green-600" /> Version History
                </h3>
                <span className="text-xs font-bold bg-gray-200 text-gray-600 px-3 py-1 rounded-md">
                  {milestone.versions.length} Versions
                </span>
              </div>

              <div className="space-y-3">
                {[...milestone.versions]
                  .sort(
                    (a, b) =>
                      (b.versionNumber || 0) - (a.versionNumber || 0),
                  )
                  .map((v, idx, sortedVersions) => {
                    const isCurrent =
                      String(v.id) === String(milestone.currentVersionId);
                    const isExpanded =
                      String(expandedVersionId) === String(v.id);
                    const prevVersion = sortedVersions[idx + 1];
                    const dateChangedFromPrev =
                      prevVersion?.approvalDate &&
                      v?.approvalDate &&
                      formatDate(prevVersion.approvalDate) !==
                        formatDate(v.approvalDate);
                    const versionReason = (
                      v.reason || (isCurrent ? milestone.reason : "")
                    )?.trim();
                    const approvalDateChangeReason = (
                      v.approvalDateChangeReason ||
                      (isCurrent
                        ? milestone.project?.approvalDateChangeReason
                        : "")
                    )?.trim();
                    const fabricationDateChangeReason = (
                      v.fabricationDateChangeReason ||
                      (isCurrent
                        ? milestone.project?.fabricationDateChangeReason
                        : "")
                    )?.trim();

                    return (
                      <div
                        key={v.id}
                        className={`rounded-xl border transition-all duration-200 ${isCurrent
                          ? "bg-green-50/50 border-green-200 shadow-sm"
                          : "bg-white border-gray-200 hover:border-gray-300"
                          }`}
                      >
                        <div
                          className="flex items-center justify-between gap-3 px-4 py-3 cursor-pointer flex-wrap"
                          onClick={() =>
                            setExpandedVersionId(isExpanded ? null : v.id)
                          }
                        >
                          <div className="flex items-center gap-3 flex-wrap">
                            <span
                              className={`text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-wider ${isCurrent
                                ? "bg-green-600 text-white"
                                : "bg-gray-100 text-gray-600"
                                }`}
                            >
                              V{v.versionNumber} {isCurrent && "· Current"}
                            </span>
                            <span className="text-[10px] text-gray-600 font-semibold flex items-center gap-1">
                              {formatDateTime(v.createdAt)}
                            </span>
                            {v.approvalDate && (
                              <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                                Submittal: {formatDate(v.approvalDate)}
                              </span>
                            )}
                            {dateChangedFromPrev && (
                              <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                                Changed from {formatDate(prevVersion.approvalDate)}
                              </span>
                            )}
                          </div>
                          <Plus
                            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isExpanded ? "rotate-45" : ""}`}
                          />
                        </div>

                        {isExpanded && (
                          <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-white/50 rounded-b-xl animate-in slide-in-from-top-1 duration-200">
                          
                            <div>
                              <p className="text-sm font-bold text-black uppercase tracking-widest mb-2 mt-1">
                                Submittal Date
                              </p>
                              <p className="text-sm text-gray-700 ">
                                {formatDate(v.approvalDate)}
                              </p>
                            </div>
                            {(versionReason ||
                              approvalDateChangeReason ||
                              fabricationDateChangeReason) && (
                              <div className="mt-4 space-y-3 border-t border-gray-100 pt-3">
                                {versionReason && (
                                  <div>
                                    <p className="text-sm font-bold text-gray-800 uppercase tracking-widest mb-1">
                                      {v.reason
                                        ? "Reason of Change"
                                        : "Milestone Reason"}
                                    </p>
                                    <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                                      {versionReason}
                                    </p>
                                  </div>
                                )}
                                {approvalDateChangeReason && (
                                  <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                                      Project Approval Date Change Reason
                                    </p>
                                    <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                                      {approvalDateChangeReason}
                                    </p>
                                  </div>
                                )}
                                {fabricationDateChangeReason && (
                                  <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                                      Project Fabrication Date Change Reason
                                    </p>
                                    <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                                      {fabricationDateChangeReason}
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8">
            <div className="space-y-8">
              {(() => {
                const delayInfo = getMilestoneDelayDetails([milestone])[0];
                const approvalDateChangeReason =
                  milestone.project?.approvalDateChangeReason?.trim();
                const fabricationDateChangeReason =
                  milestone.project?.fabricationDateChangeReason?.trim();
                const hasProjectReasons =
                  Boolean(approvalDateChangeReason) ||
                  Boolean(fabricationDateChangeReason);
                const showProjectReasonsHere =
                  hasProjectReasons && !milestone.versions?.length;
                if (!milestone.reason && !delayInfo && !showProjectReasonsHere)
                  return null;

                const heading = delayInfo?.hasDateChange && delayInfo?.isOverdue
                  ? "Date Change & Overdue Details"
                  : delayInfo?.hasDateChange
                    ? "Schedule / Date Change & Delay Reason"
                    : showProjectReasonsHere && !milestone.reason && !delayInfo
                      ? "Project Date Change Reasons"
                      : "Reason of Delay / Overdue";

                // return (
                //   <div className="bg-red-50/50 rounded-2xl p-6 border border-red-200/80 shadow-sm space-y-3">
                //     <div className="flex flex-wrap items-center justify-between gap-2">
                //       <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 uppercase tracking-widest">
                //         <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                //         {heading}
                //       </h3>
                //       <div className="flex flex-wrap items-center gap-2">
                //         {delayInfo?.latestVersionNumber && (
                //           <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-white text-gray-700 border border-gray-200">
                //             V{delayInfo.latestVersionNumber}
                //             {delayInfo.latestVersionUpdatedAt
                //               ? ` · ${formatDateTime(delayInfo.latestVersionUpdatedAt)}`
                //               : ""}
                //           </span>
                //         )}
                //         {delayInfo?.isOverdue && (
                //           <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-red-100 text-red-700 border border-red-200">
                //             +{delayInfo.plusDays} days overdue
                //           </span>
                //         )}
                //       </div>
                //     </div>

                //     {delayInfo?.hasDateChange && (
                //       <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide bg-white border border-amber-200 rounded-xl px-4 py-2.5 text-amber-900">
                //         <span className="text-gray-500">Submittal Date Changed:</span>
                //         <span className="line-through text-gray-500">
                //           {formatDate(delayInfo.previousApprovalDate || undefined)}
                //         </span>
                //         <span className="text-amber-600">&rarr;</span>
                //         <span className="font-bold text-black">
                //           {formatDate(delayInfo.currentApprovalDate || undefined)}
                //         </span>
                //         <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                //           {delayInfo.dateShiftDays > 0
                //             ? `+${delayInfo.dateShiftDays} days extended`
                //             : `${delayInfo.dateShiftDays} days shifted`}
                //         </span>
                //       </div>
                //     )}

                //     {milestone.reason && !milestone.versions?.length && (                      <div className="space-y-1">
                //         <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-600">
                //           Reason
                //         </span>
                //         <p className="text-sm text-red-700 font-semibold uppercase">
                //           {milestone.reason}
                //         </p>
                //       </div>
                //     )}
                //     {showProjectReasonsHere && approvalDateChangeReason && (
                //       <div className="space-y-1">
                //         <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-600">
                //           Project Approval Date Change Reason
                //         </span>
                //         <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
                //           {approvalDateChangeReason}
                //         </p>
                //       </div>
                //     )}
                //     {showProjectReasonsHere && fabricationDateChangeReason && (
                //       <div className="space-y-1">
                //         <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-600">
                //           Project Fabrication Date Change Reason
                //         </span>
                //         <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
                //           {fabricationDateChangeReason}
                //         </p>
                //       </div>
                //     )}
                //   </div>
                // );
              })()}

              {/* Tasks Button */}
              {!isClient && (() => {
                const msTasks = milestone.Tasks || milestone.tasks || [];
                return (
                  msTasks.length > 0 && (
                    <button
                      onClick={() => setShowTasksModal(true)}
                      className="w-full flex items-center justify-between px-5 py-4 bg-white border border-gray-200 rounded-2xl hover:border-[#6bbd45] hover:bg-[#6bbd45]/5 transition-all shadow-sm group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-50 rounded-xl group-hover:bg-green-100 transition-colors">
                          <ClipboardList className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-black text-black uppercase tracking-tight">
                            Associated Tasks
                          </p>
                          <p className="text-[10px] text-gray-400 font-semibold mt-0.5">
                            Click to view all tasks
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-black bg-[#6bbd45]/15 text-black border border-[#6bbd45]/30 px-3 py-1 rounded-full">
                        {msTasks.length} task{msTasks.length !== 1 ? "s" : ""}
                      </span>
                    </button>
                  )
                );
              })()}
            </div>

            {/* Responses */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-black flex items-center gap-2 uppercase tracking-normal border-l-4 border-[#6bbd45] pl-3">
                  Communication
                </h3>
                <Button
                  onClick={() => setShowResponseModal(true)}
                  size="sm"
                  className="bg-green-100 border border-black rounded-lg hover:bg-green-200 transition-all font-bold text-sm text-black"
                >
                  <Plus className="w-4 h-4" />
                  Add Conversation
                </Button>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[200px]">
                {allResponses.length > 0 ? (
                  <DataTable
                    columns={responseColumns}
                    data={allResponses}
                    onRowClick={(row: any) => setSelectedResponse(row)}
                  />
                ) : (
                  <div className="p-8 text-center text-gray-400 text-sm italic">
                    No responses yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Edit Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-2xl h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <EditMileStone
                milestoneId={id.toString()}
                initialData={milestone}
                mileStoneVersionId={milestone.currentVersionId}
                onClose={() => setIsEditModalOpen(false)}
                onSuccess={() => {
                  handleSuccess();
                  setIsEditModalOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Update Progress Modal */}
        {isUpdateProgressModalOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg h-auto bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <UpdateCompletionPer
                milestoneId={id.toString()}
                onClose={() => setIsUpdateProgressModalOpen(false)}
                onSuccess={() => {
                  handleSuccess();
                  setIsUpdateProgressModalOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Response Modal */}
        {showResponseModal && (
          <MilestoneResponseModal
            milestoneId={id.toString()}
            mileStoneVersionId={milestone.currentVersionId}
            onClose={() => setShowResponseModal(false)}
            onSuccess={fetchMilestone}
          />
        )}

        {/* Response Details Modal */}
        {selectedResponse && (
          <MilestoneResponseDetailsModal
            response={selectedResponse}
            milestoneId={milestone.id}
            mileStoneVersionId={milestone.currentVersionId}
            onClose={() => setSelectedResponse(null)}
            onSuccess={fetchMilestone}
          />
        )}

        {/* Tasks Popup Modal */}
        {showTasksModal && (
          <div className="fixed inset-0 z-110 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-150">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden border border-gray-200 animate-in zoom-in duration-150">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-xl">
                    <ClipboardList className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-black uppercase tracking-tight">
                      Associated Tasks
                    </h3>
                    <p className="text-[10px] text-gray-400 font-semibold tracking-widest uppercase mt-0.5">
                      {milestone?.subject} ·{" "}
                      {(milestone.Tasks || milestone.tasks || []).length} task
                      {(milestone.Tasks || milestone.tasks || []).length !== 1
                        ? "s"
                        : ""}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowTasksModal(false)}
                  className="px-5 py-1.5 bg-red-50 text-black border border-red-300 rounded-lg hover:bg-red-100 transition-all font-black text-[10px] uppercase tracking-widest"
                >
                  Close
                </button>
              </div>

              <div className="overflow-y-auto flex-1 p-5 space-y-2 custom-scrollbar">
                {(milestone.Tasks || milestone.tasks || []).map(
                  (task: any, index: number) => {
                    const statusColors: any = {
                      COMPLETE:
                        "bg-emerald-50 text-emerald-700 border-emerald-200",
                      VALIDATE_COMPLETE:
                        "bg-emerald-50 text-emerald-700 border-emerald-200",
                      COMPLETED:
                        "bg-emerald-50 text-emerald-700 border-emerald-200",
                      IN_REVIEW: "bg-blue-50 text-blue-700 border-blue-200",
                      IN_PROGRESS:
                        "bg-yellow-50 text-yellow-700 border-yellow-200",
                      ASSIGNED:
                        "bg-purple-50 text-purple-700 border-purple-200",
                      REWORK: "bg-orange-50 text-orange-700 border-orange-200",
                      USER_FAULT: "bg-red-50 text-red-700 border-red-200",
                      COMPLETE_OTHER:
                        "bg-teal-50 text-teal-700 border-teal-200",
                    };
                    const statusCls =
                      statusColors[task.status] ||
                      "bg-gray-50 text-gray-600 border-gray-200";

                    return (
                      <div
                        key={task.id}
                        className="flex items-center gap-4 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl hover:border-[#6bbd45]/40 hover:bg-[#6bbd45]/5 transition-all group"
                      >
                        <span className="shrink-0 w-6 h-6 flex items-center justify-center text-[10px] font-black text-gray-400 bg-white border border-gray-200 rounded-lg">
                          {index + 1}
                        </span>
                        <div className="shrink-0 w-8 h-8 rounded-xl bg-white border border-gray-200 flex items-center justify-center group-hover:border-[#6bbd45]/30 transition-colors">
                          <ClipboardList className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-black text-black truncate">
                              {task.name}
                            </p>
                            {task.serialNo && (
                              <span className="text-[9px] font-black text-gray-400 bg-white border border-gray-200 px-1.5 py-0.5 rounded-md uppercase tracking-wider shrink-0">
                                {task.serialNo}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1 flex-wrap">
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3 text-gray-400" />
                              <span className="text-[10px] text-gray-500 font-semibold">
                                {task.user
                                  ? `${task.user.firstName || ""} ${task.user.lastName || ""}`.trim()
                                  : "Unassigned"}
                              </span>
                            </div>
                            {task.due_date && (
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-gray-400" />
                                <span className="text-[10px] text-gray-500 font-semibold">
                                  {new Date(task.due_date).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    },
                                  )}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 text-[9px] font-black px-2.5 py-1 rounded-full border uppercase tracking-wider ${statusCls}`}
                        >
                          {task.status?.replace(/_/g, " ")}
                        </span>
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-120 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-md p-8 animate-in fade-in zoom-in duration-200 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-black uppercase tracking-tight mb-2">
                Delete Milestone
              </h3>
              <p className="text-sm text-gray-500 mb-8">
                Are you sure you want to delete this milestone? This action
                cannot be undone.
              </p>
              <div className="flex gap-4">
                <Button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 bg-gray-100 text-gray-700 rounded-xl font-bold h-12"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  variant="destructive"
                  className="flex-1 rounded-xl font-bold h-12 shadow-md"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Add Submittal Modal */}
        {isAddSubmittalOpen && (
          <div className="fixed inset-0 z-130 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col">
              <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                <h3 className="text-lg font-bold">Create New Submittal</h3>
                <button
                  onClick={() => setIsAddSubmittalOpen(false)}
                  className="p-1 hover:bg-gray-200 rounded-full"
                >
                  <Plus className="w-6 h-6 rotate-45" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <AddSubmittal
                  project={milestone.project || row.project}
                  initialData={{
                    subject: milestone.subject,
                    description: milestone.description,
                    mileStoneId: milestone.id,
                  }}
                  onSuccess={() => {
                    setIsAddSubmittalOpen(false);
                    fetchMilestone();
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GetMilestoneByID;
