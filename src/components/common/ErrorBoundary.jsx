import React from 'react';
import { FaExclamationTriangle, FaRedo, FaHome } from 'react-icons/fa';
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught runtime exception:', error, errorInfo);
    this.setState({ errorInfo });
  }
  handleReload = () => {
    window.location.reload();
  };
  handleGoHome = () => {
    window.location.href = '/';
  };
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl p-8 max-w-lg w-full text-center space-y-5">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-xs">
              <FaExclamationTriangle />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Application Error Encountered</h2>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                An unexpected component rendering exception occurred. You can reload the portal or return to the main dashboard.
              </p>
            </div>
            {this.state.error && (
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-left overflow-x-auto max-h-32 text-[11px] font-mono text-rose-700">
                {this.state.error.toString()}
              </div>
            )}
            <div className="flex justify-center space-x-3 pt-2">
              <button
                onClick={this.handleReload}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl flex items-center space-x-2 shadow-md shadow-teal-600/20"
              >
                <FaRedo />
                <span>Reload Portal Page</span>
              </button>
              <button
                onClick={this.handleGoHome}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center space-x-2"
              >
                <FaHome />
                <span>Return to Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;