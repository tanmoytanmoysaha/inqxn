import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { Button } from "@/components/ui/button";
import { useDemoAuth } from "@/contexts/DemoAuthContext";
import type { WalletTransaction } from "@/types";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  PlusCircle,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatINR(n: number | bigint): string {
  const num = typeof n === "bigint" ? Number(n) : n;
  return `₹${num.toLocaleString("en-IN")}`;
}

function formatDate(ts: bigint): string {
  const d = new Date(Number(ts));
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function relativeDate(ts: bigint): string {
  const diff = Date.now() - Number(ts);
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

type TxFilter = "all" | "topup" | "withdrawal" | "earning";

const PRESET_AMOUNTS = [500, 1000, 2000, 5000, 10000];

// ── Sub-components ────────────────────────────────────────────────────────────

function TxIcon({ type }: { type: WalletTransaction["txType"] }) {
  if (type === "topup")
    return (
      <span
        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: "rgba(0,201,167,0.12)",
          border: "1px solid rgba(0,201,167,0.25)",
        }}
      >
        <ArrowDownLeft size={16} style={{ color: "#00C9A7" }} />
      </span>
    );
  if (type === "withdrawal")
    return (
      <span
        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
        style={{
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.2)",
        }}
      >
        <ArrowUpRight size={16} className="text-red-400" />
      </span>
    );
  return (
    <span
      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
      style={{
        background: "rgba(245,158,11,0.12)",
        border: "1px solid rgba(245,158,11,0.25)",
      }}
    >
      <Sparkles size={16} className="text-amber-400" />
    </span>
  );
}

function StatusBadge({ status }: { status: WalletTransaction["status"] }) {
  if (status === "completed")
    return (
      <span
        className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: "rgba(0,201,167,0.1)",
          color: "#00C9A7",
          border: "1px solid rgba(0,201,167,0.2)",
        }}
      >
        <CheckCircle2 size={10} /> Completed
      </span>
    );
  if (status === "pending")
    return (
      <span
        className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: "rgba(245,158,11,0.1)",
          color: "#f59e0b",
          border: "1px solid rgba(245,158,11,0.2)",
        }}
      >
        <Clock size={10} /> Pending
      </span>
    );
  return (
    <span
      className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
      style={{
        background: "rgba(239,68,68,0.1)",
        color: "#ef4444",
        border: "1px solid rgba(239,68,68,0.2)",
      }}
    >
      <XCircle size={10} /> Failed
    </span>
  );
}

function TxAmountDisplay({ tx }: { tx: WalletTransaction }) {
  const amount = formatINR(tx.amount);
  if (tx.txType === "topup" || tx.txType === "earning") {
    return (
      <span className="text-sm font-bold" style={{ color: "#00C9A7" }}>
        +{amount}
      </span>
    );
  }
  return <span className="text-sm font-bold text-red-400">−{amount}</span>;
}

// ── Input border helper (avoid inline assignment) ─────────────────────────────

function focusBorder(color: string) {
  return (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = color;
  };
}
const blurBorder = focusBorder("rgba(255,255,255,0.12)");

// ── Add Funds Modal ───────────────────────────────────────────────────────────

function AddFundsModal({
  balance,
  onClose,
  onSuccess,
}: {
  balance: number;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);

  const effectiveAmount =
    selected ?? (custom ? Number.parseInt(custom, 10) : 0);

  const handleProceed = async () => {
    if (!effectiveAmount || effectiveAmount < 1) {
      toast.error("Please select or enter a valid amount");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    onSuccess(effectiveAmount);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
      data-ocid="wallet.add_funds.dialog"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md rounded-2xl p-6 relative"
        style={{
          background: "oklch(0.13 0.022 280)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #00C9A7, #10b981)",
              boxShadow: "0 4px 16px rgba(0,201,167,0.35)",
            }}
          >
            <PlusCircle size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-display font-bold text-foreground">
              Add Funds
            </h2>
            <p className="text-xs text-muted-foreground">
              Current balance: {formatINR(balance)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="wallet.add_funds.close_button"
            className="ml-auto text-muted-foreground hover:text-foreground transition-colors text-lg leading-none"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Preset chips */}
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Select Amount
        </p>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              data-ocid={`wallet.add_funds.preset.${amt}`}
              onClick={() => {
                setSelected(amt);
                setCustom("");
              }}
              className="py-2 rounded-xl text-xs font-bold transition-all duration-150"
              style={
                selected === amt
                  ? {
                      background: "linear-gradient(135deg, #00C9A7, #10b981)",
                      color: "white",
                      boxShadow: "0 2px 12px rgba(0,201,167,0.4)",
                    }
                  : {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "oklch(0.75 0.05 280)",
                    }
              }
            >
              {amt >= 1000 ? `₹${amt / 1000}K` : `₹${amt}`}
            </button>
          ))}
        </div>

        {/* Custom amount */}
        <div className="mb-5">
          <label
            htmlFor="add-funds-custom"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block"
          >
            Or enter custom amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-sm">
              ₹
            </span>
            <input
              id="add-funds-custom"
              type="number"
              min="1"
              placeholder="Enter amount"
              value={custom}
              data-ocid="wallet.add_funds.custom_input"
              onChange={(e) => {
                setCustom(e.target.value);
                setSelected(null);
              }}
              className="w-full pl-8 pr-4 py-2.5 rounded-xl text-sm text-foreground transition-all outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              onFocus={focusBorder("rgba(0,201,167,0.5)")}
              onBlur={blurBorder}
            />
          </div>
        </div>

        {effectiveAmount > 0 && (
          <div
            className="mb-4 px-3 py-2 rounded-xl text-xs flex items-center gap-2"
            style={{
              background: "rgba(0,201,167,0.07)",
              border: "1px solid rgba(0,201,167,0.15)",
            }}
          >
            <CheckCircle2 size={13} style={{ color: "#00C9A7" }} />
            <span className="text-muted-foreground">
              You will add{" "}
              <span className="font-bold" style={{ color: "#00C9A7" }}>
                {formatINR(effectiveAmount)}
              </span>{" "}
              to your wallet
            </span>
          </div>
        )}

        <button
          type="button"
          data-ocid="wallet.add_funds.submit_button"
          disabled={loading || !effectiveAmount}
          onClick={handleProceed}
          className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #00C9A7 0%, #3B82F6 100%)",
            boxShadow: effectiveAmount
              ? "0 4px 20px rgba(0,201,167,0.35)"
              : "none",
          }}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Proceed to Pay {effectiveAmount ? formatINR(effectiveAmount) : ""}
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}

// ── Withdraw Modal ────────────────────────────────────────────────────────────

function WithdrawModal({
  balance,
  onClose,
  onSuccess,
}: {
  balance: number;
  onClose: () => void;
  onSuccess: (amount: number) => void;
}) {
  const [amount, setAmount] = useState("");
  const [upi, setUpi] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const numAmount = Number.parseInt(amount, 10);

  const validate = () => {
    if (!numAmount || numAmount < 100) return "Minimum withdrawal is ₹100";
    if (numAmount > balance) return "Amount exceeds available balance";
    if (!upi.trim()) return "UPI ID is required";
    if (!/^[\w.\-]+@[\w]+$/.test(upi.trim()))
      return "Enter a valid UPI ID (e.g. name@upi)";
    return "";
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
    onSuccess(numAmount);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
      data-ocid="wallet.withdraw.dialog"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md rounded-2xl p-6 relative"
        style={{
          background: "oklch(0.13 0.022 280)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
            }}
          >
            <Wallet size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-display font-bold text-foreground">
              Withdraw Funds
            </h2>
            <p className="text-xs text-muted-foreground">
              Available: {formatINR(balance)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="wallet.withdraw.close_button"
            className="ml-auto text-muted-foreground hover:text-foreground transition-colors text-lg leading-none"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 mb-5">
          <div>
            <label
              htmlFor="withdraw-amount"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block"
            >
              Amount to Withdraw
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-sm">
                ₹
              </span>
              <input
                id="withdraw-amount"
                type="number"
                min="100"
                max={balance}
                placeholder="Enter amount (min ₹100)"
                value={amount}
                data-ocid="wallet.withdraw.amount_input"
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError("");
                }}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl text-sm text-foreground transition-all outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
                onFocus={focusBorder("rgba(99,102,241,0.5)")}
                onBlur={blurBorder}
              />
            </div>
            <div className="flex gap-2 mt-2">
              {[1000, 5000, 10000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(String(Math.min(preset, balance)));
                    setError("");
                  }}
                  className="text-[10px] px-2 py-1 rounded-lg transition-colors"
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    color: "#818cf8",
                    border: "1px solid rgba(99,102,241,0.2)",
                  }}
                >
                  {preset >= 1000 ? `₹${preset / 1000}K` : `₹${preset}`}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setAmount(String(balance));
                  setError("");
                }}
                className="text-[10px] px-2 py-1 rounded-lg transition-colors ml-auto"
                style={{
                  background: "rgba(99,102,241,0.1)",
                  color: "#818cf8",
                  border: "1px solid rgba(99,102,241,0.2)",
                }}
              >
                Max
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="withdraw-upi"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block"
            >
              UPI ID
            </label>
            <input
              id="withdraw-upi"
              type="text"
              placeholder="yourname@upi"
              value={upi}
              data-ocid="wallet.withdraw.upi_input"
              onChange={(e) => {
                setUpi(e.target.value);
                setError("");
              }}
              className="w-full px-4 py-2.5 rounded-xl text-sm text-foreground transition-all outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              onFocus={focusBorder("rgba(99,102,241,0.5)")}
              onBlur={blurBorder}
            />
          </div>
        </div>

        {error && (
          <div
            className="mb-4 px-3 py-2 rounded-xl text-xs flex items-center gap-2"
            style={{
              background: "rgba(239,68,68,0.07)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
            data-ocid="wallet.withdraw.error_state"
          >
            <XCircle size={13} className="text-red-400 shrink-0" />
            <span className="text-red-400">{error}</span>
          </div>
        )}

        <button
          type="button"
          data-ocid="wallet.withdraw.submit_button"
          disabled={loading}
          onClick={handleSubmit}
          className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
          }}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Withdrawal Request"
          )}
        </button>
      </motion.div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function WalletPage() {
  const {
    walletBalance,
    updateWalletBalance,
    walletTransactions,
    addWalletTransaction,
  } = useDemoAuth();
  const [addOpen, setAddOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [filter, setFilter] = useState<TxFilter>("all");

  const handleAddSuccess = (amount: number) => {
    setAddOpen(false);
    updateWalletBalance(amount);
    const newTx: WalletTransaction = {
      id: BigInt(Date.now()),
      txType: "topup",
      amount: BigInt(amount),
      status: "completed",
      timestamp: BigInt(Date.now()),
      description: "Wallet top-up via UPI",
    };
    addWalletTransaction(newTx);
    toast.success(`${formatINR(amount)} added to your wallet!`);
  };

  const handleWithdrawSuccess = (amount: number) => {
    setWithdrawOpen(false);
    updateWalletBalance(-amount);
    const newTx: WalletTransaction = {
      id: BigInt(Date.now()),
      txType: "withdrawal",
      amount: BigInt(amount),
      status: "pending",
      timestamp: BigInt(Date.now()),
      description: "Withdrawal request submitted",
    };
    addWalletTransaction(newTx);
    toast.info(
      "Withdrawal request submitted. Processing in 1–2 business days.",
    );
  };

  // Stats
  const totalAdded = walletTransactions
    .filter((t) => t.txType === "topup" && t.status === "completed")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const totalEarned = walletTransactions
    .filter((t) => t.txType === "earning" && t.status === "completed")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const totalWithdrawn = walletTransactions
    .filter((t) => t.txType === "withdrawal" && t.status === "completed")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const pendingWithdrawals = walletTransactions
    .filter((t) => t.txType === "withdrawal" && t.status === "pending")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const filtered = walletTransactions.filter((t) => {
    if (filter === "all") return true;
    if (filter === "topup") return t.txType === "topup";
    if (filter === "withdrawal") return t.txType === "withdrawal";
    if (filter === "earning") return t.txType === "earning";
    return true;
  });

  const FILTER_TABS: { id: TxFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "topup", label: "Top-ups" },
    { id: "withdrawal", label: "Withdrawals" },
    { id: "earning", label: "Earnings" },
  ];

  return (
    <div className="min-h-screen pb-12" data-ocid="wallet.page">
      <AnimatePresence>
        {addOpen && (
          <AddFundsModal
            balance={walletBalance}
            onClose={() => setAddOpen(false)}
            onSuccess={handleAddSuccess}
          />
        )}
        {withdrawOpen && (
          <WithdrawModal
            balance={walletBalance}
            onClose={() => setWithdrawOpen(false)}
            onSuccess={handleWithdrawSuccess}
          />
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto px-4 pt-8 space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-display font-bold text-foreground">
            My Wallet
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage your funds, track earnings and withdrawals
          </p>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <div
            className="relative rounded-2xl p-6 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.22 0.12 270 / 0.9), oklch(0.18 0.15 285 / 0.9), oklch(0.20 0.18 300 / 0.9))",
              border: "1px solid rgba(255,255,255,0.12)",
              boxShadow:
                "0 16px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
            data-ocid="wallet.balance.card"
          >
            {/* Decorative blobs */}
            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.75 0.22 270), transparent 70%)",
              }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-15 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.8 0.24 290), transparent 70%)",
              }}
            />

            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "rgba(0,201,167,0.2)",
                    border: "1px solid rgba(0,201,167,0.3)",
                  }}
                >
                  <Wallet size={15} style={{ color: "#00C9A7" }} />
                </div>
                <span className="text-xs font-semibold text-white/60 uppercase tracking-widest">
                  Available Balance
                </span>
              </div>

              <GradientText className="text-4xl md:text-5xl font-display font-bold mb-5">
                {formatINR(walletBalance)}
              </GradientText>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  data-ocid="wallet.add_funds_button"
                  onClick={() => setAddOpen(true)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C9A7 0%, #10b981 100%)",
                    boxShadow: "0 4px 20px rgba(0,201,167,0.4)",
                  }}
                >
                  <PlusCircle size={16} /> Add Funds
                </button>
                <button
                  type="button"
                  data-ocid="wallet.withdraw_button"
                  onClick={() => setWithdrawOpen(true)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "white",
                  }}
                >
                  <Wallet size={16} /> Withdraw Funds
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3"
          data-ocid="wallet.stats.section"
        >
          {[
            {
              label: "Total Added",
              value: formatINR(totalAdded),
              icon: ArrowDownLeft,
              color: "#00C9A7",
              bg: "rgba(0,201,167,0.08)",
              border: "rgba(0,201,167,0.15)",
              ocid: "wallet.stats.total_added",
            },
            {
              label: "Total Earned",
              value: formatINR(totalEarned),
              icon: Sparkles,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.08)",
              border: "rgba(245,158,11,0.15)",
              ocid: "wallet.stats.total_earned",
            },
            {
              label: "Withdrawn",
              value: formatINR(totalWithdrawn),
              icon: TrendingUp,
              color: "#ef4444",
              bg: "rgba(239,68,68,0.06)",
              border: "rgba(239,68,68,0.12)",
              ocid: "wallet.stats.total_withdrawn",
            },
            {
              label: "Pending",
              value: formatINR(pendingWithdrawals),
              icon: Clock,
              color: "#f59e0b",
              bg: "rgba(245,158,11,0.06)",
              border: "rgba(245,158,11,0.12)",
              ocid: "wallet.stats.pending",
            },
          ].map(({ label, value, icon: Icon, color, bg, border, ocid }) => (
            <GlassCard key={label} className="p-4" data-ocid={ocid}>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: bg, border: `1px solid ${border}` }}
                >
                  <Icon size={12} style={{ color }} />
                </span>
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide leading-tight">
                  {label}
                </span>
              </div>
              <p className="text-base font-display font-bold text-foreground">
                {value}
              </p>
            </GlassCard>
          ))}
        </motion.div>

        {/* Transaction History */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <GlassCard className="p-5" data-ocid="wallet.transactions.section">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-display font-bold text-foreground">
                Transaction History
              </h2>
              <span className="text-xs text-muted-foreground">
                {walletTransactions.length} transactions
              </span>
            </div>

            {/* Filter Tabs */}
            <div
              className="flex gap-1 mb-4 p-1 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              data-ocid="wallet.transactions.filter"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  data-ocid={`wallet.transactions.filter.${tab.id}`}
                  onClick={() => setFilter(tab.id)}
                  className="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                  style={
                    filter === tab.id
                      ? {
                          background:
                            "linear-gradient(135deg, rgba(0,201,167,0.2), rgba(59,130,246,0.2))",
                          color: "white",
                          border: "1px solid rgba(0,201,167,0.25)",
                        }
                      : { color: "oklch(0.6 0.04 280)" }
                  }
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Transaction List */}
            {filtered.length === 0 ? (
              <div
                className="py-12 flex flex-col items-center gap-3"
                data-ocid="wallet.transactions.empty_state"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <TrendingDown size={20} className="text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  No transactions yet
                </p>
                <p className="text-xs text-muted-foreground text-center max-w-xs">
                  Add funds to get started. Your transaction history will appear
                  here.
                </p>
                <Button
                  size="sm"
                  data-ocid="wallet.transactions.empty_add_button"
                  onClick={() => setAddOpen(true)}
                  className="mt-1 gap-1.5"
                  style={{
                    background: "linear-gradient(135deg, #00C9A7, #3B82F6)",
                    border: "none",
                    color: "white",
                  }}
                >
                  <PlusCircle size={13} /> Add Funds
                </Button>
              </div>
            ) : (
              <div className="space-y-1" data-ocid="wallet.transactions.list">
                <AnimatePresence initial={false}>
                  {filtered.map((tx, idx) => (
                    <motion.div
                      key={tx.id.toString()}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      data-ocid={`wallet.transactions.item.${idx + 1}`}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl transition-colors hover:bg-white/[0.04]"
                    >
                      <TxIcon type={tx.txType} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {tx.description}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <StatusBadge status={tx.status} />
                          <span className="text-[10px] text-muted-foreground">
                            {relativeDate(tx.timestamp)}
                          </span>
                          <span className="text-[10px] text-muted-foreground hidden sm:inline">
                            {formatDate(tx.timestamp)}
                          </span>
                        </div>
                      </div>
                      <TxAmountDisplay tx={tx} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </GlassCard>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <GlassCard className="p-4">
            <div className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  background: "rgba(245,158,11,0.12)",
                  border: "1px solid rgba(245,158,11,0.2)",
                }}
              >
                <Sparkles size={14} className="text-amber-400" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground mb-1">
                  Boost your earnings
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Host advisory sessions, share Know-How content, or list
                  services in the Marketplace to earn directly into your INQXN
                  wallet.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
