import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/shared/ui/Button';

interface State {
  hasError: boolean;
  message?: string;
}

export class RootErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-bg flex items-center justify-center p-6">
          <div className="bg-surface border border-border rounded-xl max-w-md w-full p-8 text-center flex flex-col items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-error-bg text-error flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </span>
            <h1 className="text-xl font-bold text-navy">Something went wrong</h1>
            <p className="text-sm text-muted">
              {this.state.message || 'An unexpected application error occurred.'}
            </p>
            <Button onClick={() => window.location.reload()}>
              <RefreshCw className="w-4 h-4" />
              Reload Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
