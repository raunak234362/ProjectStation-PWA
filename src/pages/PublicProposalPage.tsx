import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Download, FileText } from "lucide-react";
import { toast } from "react-toastify";
import Service from "../api/Service";

const getMetadata = (response: any) =>
  response?.proposal ||
  response?.data?.proposal ||
  response?.data?.data ||
  response?.data ||
  response;

const getFileName = (proposal: any) =>
  proposal?.fileName ||
  proposal?.proposalFile?.originalName ||
  proposal?.proposalFile?.fileName ||
  proposal?.file?.originalName ||
  proposal?.file?.fileName ||
  "proposal";

const getStatus = (proposal: any) =>
  String(
    proposal?.status ||
      proposal?.proposalStatus ||
      proposal?.recipient?.status ||
      "PENDING",
  ).toUpperCase();

const inputClass =
  "mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

const PublicProposalPage = () => {
  const { token } = useParams();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [proposal, setProposal] = useState<any>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewType, setPreviewType] = useState("");
  const [previewHtml, setPreviewHtml] = useState("");
  const [loading, setLoading] = useState(true);
  const [fileError, setFileError] = useState("");
  const [action, setAction] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [signatureMode, setSignatureMode] = useState<"draw" | "type">("draw");
  const [typedSignature, setTypedSignature] = useState("");
  const [outcome, setOutcome] = useState("");
  const [acceptanceSignature, setAcceptanceSignature] = useState("");
  const [acceptanceDate, setAcceptanceDate] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);
  const [signForm, setSignForm] = useState({ email: "" });
  const [declineForm, setDeclineForm] = useState({
    email: "",
    name: "",
    reason: "",
  });
  const [permissionForm, setPermissionForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    designation: "",
    email: "",
    company: "",
    phone: "",
    fabName: "",
    remarks: "",
  });

  useEffect(() => {
    let active = true;
    let objectUrl = "";

    const load = async () => {
      setLoading(true);
      setProposal(null);
      setPreviewUrl("");
      setPreviewType("");
      setPreviewHtml("");
      setFileError("");
      setOutcome("");
      setAcceptanceSignature("");
      setAcceptanceDate("");

      try {
        const response = await Service.getPublicProposal(token || "");
        const metadata = getMetadata(response);
        if (!metadata || typeof metadata !== "object") {
          throw new Error("The proposal link returned invalid details.");
        }
        if (!active) return;

        setProposal(metadata);
        const existingSignature =
          metadata.signatureDataUrl ||
          metadata.signature?.dataUrl ||
          metadata.acceptanceSignature?.dataUrl ||
          "";
        const existingSignedAt =
          metadata.signedAt ||
          metadata.signedDate ||
          metadata.acceptedAt ||
          metadata.acceptanceSignature?.date ||
          "";
        if (typeof existingSignature === "string") {
          setAcceptanceSignature(existingSignature);
        }
        if (existingSignedAt) {
          setAcceptanceDate(String(existingSignedAt));
        }
        const recipient = metadata.recipient || metadata.proposalRecipient || {};
        const email =
          recipient.email || metadata.recipientEmail || metadata.email || "";
        const name = [
          recipient.firstName,
          recipient.middleName,
          recipient.lastName,
        ]
          .filter(Boolean)
          .join(" ");
        setSignForm({ email });
        setDeclineForm({ email, name, reason: "" });
        setPermissionForm((current) => ({
          ...current,
          firstName: recipient.firstName || "",
          middleName: recipient.middleName || "",
          lastName: recipient.lastName || "",
          designation: recipient.designation || "",
          email,
          company: recipient.company || metadata.company || "",
          phone: recipient.phone || "",
          fabName: recipient.fabName || metadata.fabName || "",
        }));

        const fallbackHtml =
          metadata?.rfqResponse?.description ||
          metadata?.response?.description ||
          metadata?.description ||
          metadata?.proposalHtml ||
          metadata?.html ||
          "";

        try {
          const fileBlob = await Service.viewPublicProposalFile(token || "");
          if (!(fileBlob instanceof Blob)) throw new Error("Invalid proposal file.");
          const mime = String(fileBlob.type || "").toLowerCase();
          const fileName = getFileName(metadata).toLowerCase();
          const isHtml =
            mime.includes("html") ||
            fileName.endsWith(".html") ||
            fileName.endsWith(".htm");

          if (isHtml) {
            const html = await fileBlob.text();
            if (active) {
              setPreviewHtml(html);
              setPreviewType("text/html");
            }
          } else {
            objectUrl = URL.createObjectURL(fileBlob);
            if (active) {
              setPreviewUrl(objectUrl);
              setPreviewType(fileBlob.type || "");
              if (
                !mime.includes("pdf") &&
                !mime.startsWith("image/") &&
                fallbackHtml
              ) {
                setPreviewHtml(fallbackHtml);
              }
            }
          }
        } catch (error) {
          console.error("Could not load public proposal file:", error);
          if (active) {
            if (typeof fallbackHtml === "string" && fallbackHtml.trim()) {
              setPreviewHtml(fallbackHtml);
              setPreviewType("text/html");
            } else {
              setFileError(
                "The proposal preview is unavailable. You can still download the file.",
              );
            }
          }
        }
      } catch (error: any) {
        if (active) {
          setProposal(null);
          setOutcome(
            error?.response?.data?.message ||
              error?.message ||
              "This proposal link is invalid or unavailable.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (token) load();
    else {
      setOutcome("This proposal link is missing its access token.");
      setLoading(false);
    }

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [token]);

  const drawTypedSignature = (value: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (!value.trim()) return;
    context.fillStyle = "#111827";
    context.font = 'italic 56px "Brush Script MT", "Segoe Script", cursive';
    context.textBaseline = "middle";
    context.fillText(value.trim(), 24, canvas.height / 2, canvas.width - 48);
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const blob = await Service.downloadPublicProposalFile(token || "");
      if (!(blob instanceof Blob)) throw new Error("Invalid download.");
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = getFileName(proposal);
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Could not download the proposal.",
      );
    } finally {
      setDownloading(false);
    }
  };

  const submitSign = async (event: React.FormEvent) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas || !hasSignature) {
      toast.error("Add your signature before confirming.");
      return;
    }
    setSubmitting(true);
    try {
      const signatureDataUrl = canvas.toDataURL("image/png");
      const signedAt = new Date().toISOString();
      await Service.signPublicProposal(token || "", {
        email: signForm.email.trim(),
        signatureDataUrl,
        signedAt,
      });
      setAcceptanceSignature(signatureDataUrl);
      setAcceptanceDate(signedAt);
      setOutcome("The proposal has been signed successfully.");
      setProposal((current: any) => ({ ...current, status: "SIGNED" }));
      setAction("");
      toast.success("Proposal signed successfully.");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Could not sign the proposal.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const submitDecline = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await Service.declinePublicProposal(token || "", {
        email: declineForm.email.trim(),
        name: declineForm.name.trim(),
        reason: declineForm.reason.trim(),
      });
      setOutcome("Your response was submitted. The proposal has been declined.");
      setProposal((current: any) => ({ ...current, status: "DECLINED" }));
      setAction("");
      toast.success("Proposal declined.");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Could not submit the decline.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const submitPermission = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await Service.requestProposalSigningPermission(token || "", {
        ...permissionForm,
        firstName: permissionForm.firstName.trim(),
        middleName: permissionForm.middleName.trim(),
        lastName: permissionForm.lastName.trim(),
        email: permissionForm.email.trim(),
      });
      setOutcome("Your signing permission request was sent for internal review.");
      setAction("");
      toast.success("Signing permission request submitted.");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Could not submit your permission request.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const getCanvasPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startSignature = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const point = getCanvasPoint(event);
    canvas.setPointerCapture(event.pointerId);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.strokeStyle = "#111827";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.lineJoin = "round";
    setIsDrawing(true);
  };

  const drawSignature = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const point = getCanvasPoint(event);
    context.lineTo(point.x, point.y);
    context.stroke();
    setHasSignature(true);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    setTypedSignature("");
    setHasSignature(false);
  };

  const changeSignatureMode = (mode: "draw" | "type") => {
    setSignatureMode(mode);
    setIsDrawing(false);
    if (mode === "type") {
      drawTypedSignature(typedSignature);
      setHasSignature(Boolean(typedSignature.trim()));
    } else {
      clearSignature();
    }
  };

  const status = proposal ? getStatus(proposal) : "";
  const expiresAt = proposal?.expiresAt || proposal?.expiryDate;
  const expired = expiresAt && Date.parse(expiresAt) <= Date.now();
  const terminal = ["SIGNED", "DECLINED", "EXPIRED", "REVOKED", "COMPLETED"];
  const canRespond = !expired && !terminal.includes(status);
  const proposalName = getFileName(proposal || {});
  const recipient = proposal?.recipient || proposal?.proposalRecipient || {};
  const projectName = proposal?.projectName || proposal?.project?.name;
  const fabricatorName =
    proposal?.fabricatorName || proposal?.fabricator?.name || recipient.fabName;

  return (
    <main className="h-screen h-dvh overflow-y-auto bg-slate-50 px-4 py-8 pb-12 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
              TaskMatrix proposal review
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Proposal and approval
            </h1>
          </div>
          {proposal && (
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm ring-1 ring-slate-200">
              {status.replaceAll("_", " ")}
            </span>
          )}
        </header>

        {loading ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            Loading proposal details…
          </div>
        ) : !proposal ? (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-lg font-bold text-red-800">Proposal unavailable</h2>
            <p className="mt-2 text-sm text-slate-600">{outcome}</p>
          </div>
        ) : (
          <>
            <section className="mb-5 grid gap-4 rounded-xl bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Proposal file
                </p>
                <p className="mt-1 truncate font-semibold">{proposalName}</p>
              </div>
              {projectName && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Project</p>
                  <p className="mt-1 font-semibold">{projectName}</p>
                </div>
              )}
              {fabricatorName && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Fabricator</p>
                  <p className="mt-1 font-semibold">{fabricatorName}</p>
                </div>
              )}
              {expiresAt && (
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Link expires</p>
                  <p className="mt-1 font-semibold">
                    {new Date(expiresAt).toLocaleString()}
                  </p>
                </div>
              )}
            </section>

            {outcome && (
              <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900">
                {outcome}
              </div>
            )}

            <section className="mb-5 rounded-xl bg-white p-5 shadow-sm">
              <h2 className="font-bold">Your response</h2>
              <p className="mt-1 text-sm text-slate-600">
                Review the proposal document below, then sign, decline, or request
                permission to sign on behalf of your organization.
              </p>
              {!canRespond ? (
                <p className="mt-4 rounded-md bg-slate-100 p-3 text-sm font-medium text-slate-700">
                  This link can no longer accept a response.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setAction("sign")} className="rounded-md bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800">
                    Sign and confirm
                  </button>
                  <button type="button" onClick={() => setAction("decline")} className="rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">
                    Decline proposal
                  </button>
                  <button type="button" onClick={() => setAction("permission")} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                    Request signing permission
                  </button>
                </div>
              )}
            </section>

            <section className="overflow-hidden rounded-xl bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2">
                  <FileText size={18} className="text-green-700" />
                  <h2 className="font-bold">Proposal document</h2>
                </div>
                <button type="button" onClick={handleDownload} disabled={downloading} className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60">
                  <Download size={16} />
                  {downloading ? "Preparing…" : "Download"}
                </button>
              </div>
              {fileError ? (
                <div className="p-8 text-center text-sm text-amber-800">{fileError}</div>
              ) : previewHtml ? (
                <div className="w-full overflow-x-auto bg-slate-100 p-2 sm:p-4">
                  <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>
              ) : previewUrl && previewType.includes("pdf") ? (
                <iframe title="Proposal document preview" src={previewUrl} className="h-[70vh] w-full" />
              ) : previewUrl && previewType.startsWith("image/") ? (
                <div className="flex max-h-[75vh] justify-center overflow-auto bg-slate-100 p-4">
                  <img src={previewUrl} alt="Proposal preview" className="h-auto max-w-full object-contain" />
                </div>
              ) : previewUrl ? (
                <div className="p-8 text-center text-sm text-slate-600">
                  Inline preview is unavailable. Use Download to review the proposal.
                </div>
              ) : (
                <div className="p-8 text-center text-sm text-slate-600">
                  Loading document preview…
                </div>
              )}
            </section>
            {status === "SIGNED" && (
              <section className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="font-bold">Acceptance signature</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Signature
                    </p>
                    {acceptanceSignature ? (
                      <img
                        src={acceptanceSignature}
                        alt="Acceptance signature"
                        className="mt-2 h-24 max-w-full border-b border-slate-300 object-contain object-left"
                      />
                    ) : (
                      <p className="mt-2 text-sm text-slate-600">
                        Signature recorded.
                      </p>
                    )}
                  </div>
                  {acceptanceDate && (
                    <div>
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        Date signed
                      </p>
                      <p className="mt-2 font-semibold">
                        {new Date(acceptanceDate).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {action && proposal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="my-auto max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">
                  {action === "sign" ? "Sign proposal" : action === "decline" ? "Decline proposal" : "Request signing permission"}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{proposalName}</p>
              </div>
              <button type="button" onClick={() => setAction("")} className="rounded px-2 py-1 text-sm text-slate-600 hover:bg-slate-100">
                Close
              </button>
            </div>

            {action === "sign" && (
              <form onSubmit={submitSign} className="space-y-4">
                <label className="block text-sm font-semibold">
                  Authorized email
                  <input required type="email" autoComplete="email" value={signForm.email} onChange={(event) => setSignForm({ email: event.target.value })} className={inputClass} />
                </label>
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="text-sm font-semibold">Signature</label>
                    <button type="button" onClick={clearSignature} className="text-xs font-semibold text-slate-600 underline">Clear</button>
                  </div>
                  <div className="mb-3 inline-flex rounded-md border border-slate-300 p-1">
                    {(["draw", "type"] as const).map((mode) => (
                      <button key={mode} type="button" onClick={() => changeSignatureMode(mode)} className={`rounded px-3 py-1.5 text-xs font-semibold ${signatureMode === mode ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>
                        {mode === "draw" ? "Draw" : "Type"}
                      </button>
                    ))}
                  </div>
                  {signatureMode === "type" && (
                    <label className="mb-3 block text-sm font-semibold">
                      Type your full name
                      <input required value={typedSignature} onChange={(event) => { setTypedSignature(event.target.value); drawTypedSignature(event.target.value); setHasSignature(Boolean(event.target.value.trim())); }} className={inputClass} />
                    </label>
                  )}
                  <canvas ref={canvasRef} width={900} height={190} aria-label="Signature" onPointerDown={signatureMode === "draw" ? startSignature : undefined} onPointerMove={signatureMode === "draw" ? drawSignature : undefined} onPointerUp={() => setIsDrawing(false)} onPointerCancel={() => setIsDrawing(false)} className={`h-40 w-full rounded-md border border-slate-300 bg-white ${signatureMode === "draw" ? "touch-none" : ""}`} />
                </div>
                <button disabled={submitting} className="w-full rounded-md bg-green-700 px-4 py-3 text-sm font-bold text-white disabled:opacity-60">
                  {submitting ? "Submitting…" : "Sign and confirm"}
                </button>
              </form>
            )}

            {action === "decline" && (
              <form onSubmit={submitDecline} className="space-y-4">
                <label className="block text-sm font-semibold">
                  Authorized email
                  <input required type="email" value={declineForm.email} onChange={(event) => setDeclineForm({ ...declineForm, email: event.target.value })} className={inputClass} />
                </label>
                <label className="block text-sm font-semibold">
                  Your name
                  <input required value={declineForm.name} onChange={(event) => setDeclineForm({ ...declineForm, name: event.target.value })} className={inputClass} />
                </label>
                <label className="block text-sm font-semibold">
                  Reason for declining
                  <textarea required rows={4} value={declineForm.reason} onChange={(event) => setDeclineForm({ ...declineForm, reason: event.target.value })} className={inputClass} />
                </label>
                <button disabled={submitting} className="w-full rounded-md bg-red-700 px-4 py-3 text-sm font-bold text-white disabled:opacity-60">
                  {submitting ? "Submitting…" : "Submit decline"}
                </button>
              </form>
            )}

            {action === "permission" && (
              <form onSubmit={submitPermission} className="grid gap-4 sm:grid-cols-2">
                {([
                  ["firstName", "First name", true],
                  ["middleName", "Middle name", false],
                  ["lastName", "Last name", true],
                  ["designation", "Designation", true],
                  ["email", "Email", true],
                  ["company", "Company", true],
                  ["phone", "Phone", true],
                  ["fabName", "Fabricator", true],
                ] as [keyof typeof permissionForm, string, boolean][]).map(([key, label, required]) => (
                  <label key={key} className="block text-sm font-semibold">
                    {label}
                    <input required={required} type={key === "email" ? "email" : "text"} value={permissionForm[key]} onChange={(event) => setPermissionForm({ ...permissionForm, [key]: event.target.value })} className={inputClass} />
                  </label>
                ))}
                <label className="block text-sm font-semibold sm:col-span-2">
                  Remarks
                  <textarea rows={3} value={permissionForm.remarks} onChange={(event) => setPermissionForm({ ...permissionForm, remarks: event.target.value })} className={inputClass} />
                </label>
                <button disabled={submitting} className="rounded-md bg-green-700 px-4 py-3 text-sm font-bold text-white disabled:opacity-60 sm:col-span-2">
                  {submitting ? "Submitting…" : "Request permission"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};

export default PublicProposalPage;
