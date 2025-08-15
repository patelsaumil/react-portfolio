import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props){ super(props); this.state = { error: null } }
  static getDerivedStateFromError(error){ return { error } }
  componentDidCatch(error, info){ console.error('Render error:', error, info) }

  render(){
    if(this.state.error){
      return (
        <div className="min-h-screen bg-red-50 text-red-900 p-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
            <pre className="bg-white border border-red-200 rounded p-3 overflow-auto">
{String(this.state.error?.message || this.state.error)}
            </pre>
            <p className="mt-3 text-sm">Check the browser console for a stack trace.</p>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
