import { createContext, useContext, useState } from "react";
import type { User, WalletTransaction } from "../types";

interface DemoAuthContextValue {
  isDemoMode: boolean;
  demoUser: User | null;
  setDemoMode: (active: boolean, user?: User) => void;
  logout: () => void;
  walletBalance: number;
  updateWalletBalance: (amount: number) => void;
  walletTransactions: WalletTransaction[];
  addWalletTransaction: (tx: WalletTransaction) => void;
}

const DemoAuthContext = createContext<DemoAuthContextValue>({
  isDemoMode: false,
  demoUser: null,
  setDemoMode: () => {},
  logout: () => {},
  walletBalance: 124500,
  updateWalletBalance: () => {},
  walletTransactions: [],
  addWalletTransaction: () => {},
});

const DEFAULT_DEMO_USER: User = {
  id: 1n,
  name: "Arjun Mehta",
  bio: "Serial entrepreneur & angel investor. Building the future of Indian SaaS. Previously founded 2 startups (1 exit). Passionate about fintech, edtech, and deep tech.",
  avatar: "AM",
  skills: [
    "Product Strategy",
    "Fundraising",
    "Go-to-Market",
    "SaaS",
    "Fintech",
  ],
  earnings: 142500n,
  isVerified: true,
  role: "Founder & CEO",
  company: "Meshwork Labs",
  sector: "B2B SaaS",
  location: "Bengaluru, India",
};

const SEED_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 1n,
    txType: "earning",
    amount: 18200n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 1),
    description: "Advisory session — Priya Sharma",
  },
  {
    id: 2n,
    txType: "topup",
    amount: 50000n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 3),
    description: "Wallet top-up via UPI",
  },
  {
    id: 3n,
    txType: "earning",
    amount: 12500n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 5),
    description: "Collab Hub milestone payout",
  },
  {
    id: 4n,
    txType: "withdrawal",
    amount: 30000n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 8),
    description: "Withdrawal to SBI xxxxxxx4521",
  },
  {
    id: 5n,
    txType: "earning",
    amount: 8400n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 10),
    description: "Know-How course revenue share",
  },
  {
    id: 6n,
    txType: "topup",
    amount: 20000n,
    status: "completed",
    timestamp: BigInt(Date.now() - 86400000 * 14),
    description: "Wallet top-up via Razorpay",
  },
  {
    id: 7n,
    txType: "withdrawal",
    amount: 10000n,
    status: "pending",
    timestamp: BigInt(Date.now() - 86400000 * 0.5),
    description: "Withdrawal to HDFC xxxxxxx7823",
  },
  {
    id: 8n,
    txType: "earning",
    amount: 5600n,
    status: "pending",
    timestamp: BigInt(Date.now() - 3600000 * 2),
    description: "Advisory session — Ravi Kumar (pending clearance)",
  },
];

export function DemoAuthProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoUser, setDemoUser] = useState<User | null>(null);
  const [walletBalance, setWalletBalance] = useState(124500);
  const [walletTransactions, setWalletTransactions] =
    useState<WalletTransaction[]>(SEED_TRANSACTIONS);

  const setDemoMode = (active: boolean, user?: User) => {
    setIsDemoMode(active);
    setDemoUser(active ? (user ?? DEFAULT_DEMO_USER) : null);
  };

  const logout = () => {
    setIsDemoMode(false);
    setDemoUser(null);
  };

  const updateWalletBalance = (amount: number) => {
    setWalletBalance((prev) => prev + amount);
  };

  const addWalletTransaction = (tx: WalletTransaction) => {
    setWalletTransactions((prev) => [tx, ...prev]);
  };

  return (
    <DemoAuthContext.Provider
      value={{
        isDemoMode,
        demoUser,
        setDemoMode,
        logout,
        walletBalance,
        updateWalletBalance,
        walletTransactions,
        addWalletTransaction,
      }}
    >
      {children}
    </DemoAuthContext.Provider>
  );
}

export function useDemoAuth() {
  return useContext(DemoAuthContext);
}

export { DEFAULT_DEMO_USER };
