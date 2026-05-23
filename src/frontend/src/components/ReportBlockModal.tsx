import { Button } from "@/components/ui/button";
import { MoreHorizontal, ShieldAlert, ShieldOff, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ReportBlockMode = "report" | "block";

interface ReportBlockModalProps {
  isOpen: boolean;
  mode: ReportBlockMode;
  userName: string;
  userId: string;
  onClose: () => void;
  onBlocked?: (userId: string) => void;
}

const REPORT_REASONS = [
  "Spam",
  "Fake Profile",
  "Inappropriate Content",
  "Scam/Fraud",
  "Harassment",
  "Other",
];

// ─── Modal ────────────────────────────────────────────────────────────────────

export function ReportBlockModal({
  isOpen,
  mode,
  userName,
  userId,
  onClose,
  onBlocked,
}: ReportBlockModalProps) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");

  function handleSubmitReport() {
    toast.success("Report submitted. Our team will review it.", {
      duration: 4000,
    });
    setReason(REPORT_REASONS[0]);
    setDetails("");
    onClose();
  }

  function handleBlock() {
    toast.success("User blocked.", { duration: 4000 });
    onBlocked?.(userId);
    onClose();
  }

  function handleOverlayKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            onKeyDown={handleOverlayKeyDown}
            role="presentation"
            data-ocid="report_block.modal"
          />

          {/* Modal positioner */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none"
          >
            {/* Modal card — stop propagation so clicks don't reach overlay */}
            <section
              className="glass-card rounded-2xl w-full max-w-md border border-white/15 shadow-2xl pointer-events-auto"
              style={{
                background:
                  "linear-gradient(135deg, rgba(20,14,44,0.98) 0%, rgba(12,12,28,0.98) 100%)",
              }}
              aria-modal="true"
              aria-label={
                mode === "report" ? "Report User" : `Block ${userName}`
              }
              data-ocid={
                mode === "report"
                  ? "report_block.report.dialog"
                  : "report_block.block.dialog"
              }
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  {mode === "report" ? (
                    <ShieldAlert className="w-5 h-5 text-orange-400" />
                  ) : (
                    <ShieldOff className="w-5 h-5 text-red-400" />
                  )}
                  <h2 className="font-display font-bold text-lg text-foreground">
                    {mode === "report" ? "Report User" : `Block ${userName}?`}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  data-ocid="report_block.close_button"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-smooth"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-5">
                {mode === "report" ? (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="report-reason"
                        className="text-sm font-semibold text-foreground"
                      >
                        Reason
                      </label>
                      <select
                        id="report-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        data-ocid="report_block.reason.select"
                        className="w-full px-3 py-2.5 rounded-xl text-sm bg-white/5 border border-white/15 text-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-smooth appearance-none cursor-pointer"
                      >
                        {REPORT_REASONS.map((r) => (
                          <option
                            key={r}
                            value={r}
                            className="bg-[#0d0b1a] text-foreground"
                          >
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="report-details"
                        className="text-sm font-semibold text-foreground"
                      >
                        Additional details{" "}
                        <span className="text-muted-foreground font-normal">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="report-details"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        data-ocid="report_block.details.textarea"
                        rows={3}
                        placeholder="Tell us more about what happened…"
                        className="w-full px-3 py-2.5 rounded-xl text-sm bg-white/5 border border-white/15 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-smooth resize-none"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    They won't be able to message you or see your profile. You
                    won't see them in your feed.
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 px-6 pb-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  data-ocid="report_block.cancel_button"
                  className="h-9 px-4 border-white/15 text-foreground hover:bg-white/5 rounded-xl"
                >
                  Cancel
                </Button>

                {mode === "report" ? (
                  <Button
                    type="button"
                    onClick={handleSubmitReport}
                    data-ocid="report_block.submit_button"
                    className="h-9 px-4 bg-orange-500/90 hover:bg-orange-500 text-white border-0 rounded-xl font-semibold"
                  >
                    Submit Report
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleBlock}
                    data-ocid="report_block.confirm_button"
                    className="h-9 px-4 bg-red-500/90 hover:bg-red-500 text-white border-0 rounded-xl font-semibold"
                  >
                    Block User
                  </Button>
                )}
              </div>
            </section>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Three-dot Menu ───────────────────────────────────────────────────────────

interface UserActionMenuProps {
  userId: string;
  userName: string;
  onBlock?: (userId: string) => void;
  className?: string;
}

export function UserActionMenu({
  userId,
  userName,
  onBlock,
  className = "",
}: UserActionMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ReportBlockMode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  function openModal(mode: ReportBlockMode) {
    setModalMode(mode);
    setMenuOpen(false);
  }

  function handleContainerKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setMenuOpen(false);
    e.stopPropagation();
  }

  function handleClickAwayKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setMenuOpen(false);
  }

  return (
    <>
      <div
        ref={containerRef}
        className={`relative ${className}`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleContainerKeyDown}
      >
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="More options"
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          data-ocid="report_block.open_modal_button"
          className="w-8 h-8 flex items-center justify-center rounded-full glass-card border border-white/15 text-muted-foreground hover:text-foreground hover:bg-white/15 transition-smooth"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Click-away capture */}
              <button
                type="button"
                className="fixed inset-0 z-[100] cursor-default"
                onClick={() => setMenuOpen(false)}
                onKeyDown={handleClickAwayKeyDown}
                aria-label="Close menu"
                tabIndex={-1}
              />
              <motion.div
                role="menu"
                initial={{ opacity: 0, scale: 0.92, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -6 }}
                transition={{ duration: 0.14 }}
                data-ocid="report_block.dropdown_menu"
                className="absolute top-full mt-1.5 right-0 z-[101] min-w-[160px] rounded-xl shadow-2xl border border-white/12 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(25,18,54,0.97) 0%, rgba(14,14,32,0.97) 100%)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => openModal("report")}
                  data-ocid="report_block.report_button"
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:bg-white/8 transition-smooth cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>Report User</span>
                </button>
                <div className="h-px bg-white/8 mx-3" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => openModal("block")}
                  data-ocid="report_block.block_button"
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-smooth cursor-pointer"
                >
                  <ShieldOff className="w-3.5 h-3.5 shrink-0" />
                  <span>Block User</span>
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <ReportBlockModal
        isOpen={modalMode !== null}
        mode={modalMode ?? "report"}
        userName={userName}
        userId={userId}
        onClose={() => setModalMode(null)}
        onBlocked={onBlock}
      />
    </>
  );
}

// ─── Hook for blocked users ───────────────────────────────────────────────────

export function useBlockedUsers() {
  const [blockedUsers, setBlockedUsers] = useState<Set<string>>(new Set());

  function blockUser(userId: string) {
    setBlockedUsers((prev) => new Set([...prev, userId]));
  }

  function isBlocked(userId: string) {
    return blockedUsers.has(userId);
  }

  return { blockedUsers, blockUser, isBlocked };
}

export { MoreHorizontal };
