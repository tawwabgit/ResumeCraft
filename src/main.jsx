import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    let componentName = 'Unknown';
    if (errorInfo?.componentStack) {
      const match = errorInfo.componentStack.match(/at\s+([A-Za-z0-9_]+)/);
      if (match && match[1]) {
        componentName = match[1];
      }
    }

    console.error(
      `ResumeCraft Render Error\nComponent: ${componentName}\nError: ${error?.message || error}\nStack: ${error?.stack || 'No stack trace available'}`
    );
    if (errorInfo?.componentStack) {
      console.error('Component Stack Trace:\n' + errorInfo.componentStack);
    }
  }

  render() {
    if (this.state.hasError) {
      let isBuilderView = false;
      try {
        const savedView = localStorage.getItem('resumecraft_current_view');
        isBuilderView = savedView === 'builder';
      } catch (e) {}

      const reloadButtonText = isBuilderView ? 'Reload Resume Builder' : 'Reload Application';

      const handleReload = () => {
        try {
          if (isBuilderView) {
            localStorage.setItem('resumecraft_current_view', 'builder');
          } else {
            localStorage.setItem('resumecraft_current_view', 'home');
          }
        } catch (e) {}
        window.location.reload();
      };

      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-slate-800">
          <div className="max-w-lg w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-xl text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto text-xl font-bold">
              !
            </div>
            
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 leading-snug">
                ResumeCraft encountered an issue while displaying your resume. Your saved data has been preserved.
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your entered information and progress remain protected in your browser's local storage. Reloading will safely restore your working session.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
              <button
                type="button"
                onClick={handleReload}
                className="w-full sm:w-auto px-6 py-2.5 bg-brand-600 text-white rounded-xl font-semibold text-xs hover:bg-brand-700 shadow-xs transition-colors cursor-pointer"
              >
                {reloadButtonText}
              </button>
            </div>

            {/* Clearly separated advanced option for exceptional recovery only */}
            <div className="pt-4 border-t border-slate-100 text-left">
              <details className="text-slate-400 group">
                <summary className="text-[11px] font-medium text-slate-500 hover:text-slate-700 cursor-pointer select-none">
                  Troubleshooting &amp; Advanced Options
                </summary>
                <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <p className="text-[11px] text-slate-600">
                    If this error persists upon reloading, you can reset your local workspace back to default sample data.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to reset to sample data? Only perform this if you cannot recover by reloading.')) {
                        try {
                          localStorage.removeItem('resumecraft_data');
                          localStorage.removeItem('resumecraft_data_backup');
                        } catch (e) {}
                        window.location.reload();
                      }
                    }}
                    className="text-xs text-rose-600 hover:text-rose-700 font-semibold underline cursor-pointer"
                  >
                    Reset to Sample Data &amp; Reload
                  </button>
                </div>
              </details>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>,
  );
}
