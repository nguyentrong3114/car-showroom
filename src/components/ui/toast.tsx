"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ToastType = "success" | "error" | "info";

type Toast = {
  id: number;
  type: ToastType;
  title: string;
  description?: string;
};

type ToastContextValue = {
  show: (toast: Omit<Toast, "id">) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((toast: Omit<Toast, "id">) => {
    setToasts((prev) => {
      const id = Date.now() + prev.length;
      return [...prev, { ...toast, id }];
    });
    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 4000);
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-120 space-y-2 max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`rounded-xl px-4 py-3 shadow-lg border text-sm bg-white/95 backdrop-blur-sm flex flex-col gap-1 ${
              toast.type === "success"
                ? "border-emerald-200 text-emerald-800"
                : toast.type === "error"
                ? "border-red-200 text-red-800"
                : "border-neutral-200 text-neutral-800"
            }`}
          >
            <span className="font-semibold">{toast.title}</span>
            {toast.description && (
              <span className="text-[12px] text-neutral-500">{toast.description}</span>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

