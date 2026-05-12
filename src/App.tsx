import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { EmailDashboardPage } from './pages/EmailDashboard/EmailDashboardPage'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-[#1a237e] text-white px-6 py-3 flex items-center gap-3 shadow-md">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-bold text-sm">ED</div>
        <div>
          <p className="font-bold text-base leading-tight">Email Dashboard</p>
          <p className="text-xs text-blue-200">NHQ Master Utility — Customer Care Analytics</p>
        </div>
      </header>

      {/* Main content */}
      <main className="px-6 py-6">
        <Routes>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="/*" element={<EmailDashboardPage />} />
        </Routes>
      </main>
    </div>
  )
}
