import React, { Component, type ReactNode } from 'react';
import { Alert, Button } from 'antd';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          message="Failed to Load Remote Component"
          description={
            <div>
              <p>There was an error loading the remote component. Please ensure:</p>
              <ul>
                <li>The remote application is running on port 5001</li>
                <li>Run: <code>cd remote && npm run dev</code></li>
              </ul>
              <p>Error: {this.state.error?.message}</p>
              <Button type="primary" onClick={() => window.location.reload()}>
                Reload Page
              </Button>
            </div>
          }
          type="error"
          showIcon
          style={{ margin: '20px' }}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
