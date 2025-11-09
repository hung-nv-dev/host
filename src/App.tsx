import { Suspense, lazy } from 'react'
import { Spin } from 'antd'
import ErrorBoundary from './components/ErrorBoundary'
import './App.css'

// Lazy load the remote App
const RemoteApp = lazy(() => import('remote/App'))

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          flexDirection: 'column'
        }}>
          <Spin size="large" />
          <p style={{ marginTop: '16px' }}>Loading Remote Application...</p>
        </div>
      }>
        <RemoteApp />
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
