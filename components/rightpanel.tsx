"use client"

import Link from "next/link"
import { X } from "lucide-react"

interface RightPanelProps {
  isOpen: boolean
  onClose: () => void
  navItems: { href: string; label: string; icon: any }[]
}

export default function RightPanel({ isOpen, onClose, navItems }: RightPanelProps) {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-64 bg-white/90 backdrop-blur-lg shadow-lg z-50 transform transition-transform duration-500
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold">Menu</h2>
        <button
          onClick={onClose}
          className="text-gray-700 hover:text-pink-600 p-2 rounded-full"
        >
          <X size={50} />
        </button>
      </div>

      {/* Menu Items */}
      <div className="flex flex-col mt-4">
        {navItems.map((item, index) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center space-x-3 px-6 py-3 transition-all duration-300`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <Icon size={25} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
