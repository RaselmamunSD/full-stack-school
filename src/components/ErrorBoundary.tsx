"use client";

import { Component, ErrorInfo, ReactNode } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Props {
  children: ReactNode;
  className?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={`p-8 text-center bg-white rounded-lg shadow-lg max-w-md mx-auto ${this.props.className || ''}`}>
          <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
          <p className="text-gray-600 mb-4">
            {this.state.error ? this.state.error.message : 'An unexpected error occurred.'}
          </p>
          <button 
            onClick={() => this.setState({ hasError: false, error: undefined })}
            className="bg-lamaSky hover:bg-lamaSky/90 text-white px-6 py-2 rounded-md transition-colors"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

