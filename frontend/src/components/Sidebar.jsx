import React from 'react'
import { FaChartBar, FaClipboardList, FaDollarSign, FaTasks, FaStream } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  const tabs = [
    { id: '/', label: 'Dashboard', icon: FaChartBar },
    { id: '/documents', label: 'Documenti', icon: FaClipboardList },
    { id: '/costs', label: 'Costi', icon: FaDollarSign },
    { id: '/tasks', label: 'Attività', icon: FaTasks },
    { id: '/timeline', label: 'Timeline', icon: FaStream }
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen sticky top-0">
      <nav className="p-6">
        <ul className="space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <li key={tab.id}>
                <Link
                  to={tab.id}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800"
                >
                  <Icon className="text-lg" />
                  {tab.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}
