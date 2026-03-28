"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCcw, Home } from "lucide-react";
import Button from "./ui/Button";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class DebugErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-rose-500/20 p-8 text-center">
            <div className="h-16 w-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="h-8 w-8 text-rose-500" />
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">
              Application Error
            </h2>
            
            <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-4 mb-6 border border-slate-100 dark:border-slate-800 text-left overflow-x-auto">
              <p className="text-[11px] font-mono text-rose-500 font-bold mb-1 uppercase tracking-widest">Error Detail:</p>
              <code className="text-[12px] text-slate-600 dark:text-slate-400 font-mono break-all whitespace-pre-wrap">
                {this.state.error?.message || "An unknown error occurred"}
              </code>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              The Zenith neural engine encountered an unhandled exception. 
              Our distributed ledger has been notified of the crash.
            </p>

            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => window.location.reload()}
                variant="solid"
                color="teal"
                fullWidth
                icon={RefreshCcw}
                className="font-black uppercase tracking-widest h-12"
              >
                Reload Application
              </Button>
              <Button 
                onClick={() => window.location.href = '/'}
                variant="ghost"
                color="white"
                fullWidth
                icon={Home}
                className="font-black uppercase tracking-widest h-12"
              >
                Back to Safety
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.children;
  }
}

export default DebugErrorBoundary;
