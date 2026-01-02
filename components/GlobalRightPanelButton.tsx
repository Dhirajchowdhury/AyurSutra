// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import {
//   MoreVertical,
//   X,
//   Home,
//   Heart,
//   Leaf,
//   Compass,
//   Brain,
//   User,
// } from "lucide-react"

// export default function GlobalRightPanelButton() {
//   const [isOpen, setIsOpen] = useState(false)
//   const pathname = usePathname()

//   const navItems = [
//     { href: "/", label: "Home", icon: Home },
//     { href: "/about-yoga", label: "Yoga", icon: Heart },
//     { href: "/panchkarma", label: "Panchkarma", icon: Leaf },
//     { href: "/about-ayurveda", label: "Ayurveda", icon: Compass },
//     { href: "/history-culture", label: "Culture", icon: Brain },
//     { href: "/wellness-dashboard", label: "Dashboard", icon: User },
//   ]

//   return (
//     <>
//       {/* Toggle Button - top-left, styled to match navbar */}
//       <button
//         onClick={() => setIsOpen(true)}
//         aria-label="Open menu"
//         className="fixed top-4 left-4 z-50 bg-pink-100/40 hover:bg-pink-200/50 rounded-full p-3 shadow-md transform hover:scale-110 transition-all duration-200"
//       >
//         <MoreVertical size={20} className="text-gray-700" />
//       </button>

//       {/* Overlay (dim + blur, navbar color theme) */}
//       {isOpen && (
//         <div
//           onClick={() => setIsOpen(false)}
//           className="fixed inset-0 z-50 bg-white/60 backdrop-blur-md shadow-lg/40"
//         />
//       )}

//       {/* Left Drawer */}
//       <aside
//         role="dialog"
//         aria-modal="true"
//         className={`fixed top-0 left-0 h-full w-72 z-60 transform transition-transform duration-300 ease-in-out
//           ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className="h-full bg-white/80 backdrop-blur-md shadow-xl flex flex-col">
//           {/* Header */}
//           <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
//             <div className="flex items-center gap-3">
//               <div className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-400 to-amber-200 flex items-center justify-center overflow-hidden">
//                 <img src="/final_logo[1].jpg" alt="logo" className="w-full h-full object-cover" />
//               </div>
//               <h3 className="text-lg font-semibold">Menu</h3>
//             </div>

//             <button
//               onClick={() => setIsOpen(false)}
//               aria-label="Close menu"
//               className="p-2 rounded-full hover:bg-pink-100/50 transition"
//             >
//               <X size={18} className="text-gray-700" />
//             </button>
//           </div>

//           {/* Menu items (same theme as navbar) */}
//           <nav className="px-2 py-4 flex-1 overflow-y-auto">
//             <div className="flex flex-col gap-2">
//               {navItems.map((item, index) => {
//                 const Icon = item.icon
//                 const isActive = pathname === item.href

//                 return (
//                   <Link
//                     key={item.href}
//                     href={item.href}
//                     onClick={() => setIsOpen(false)}
//                     className={`flex items-center gap-3 px-4 py-2 rounded-md transition-all duration-300
//                       ${isActive
//                         ? "bg-gradient-to-r from-pink-400 to-amber-200 text-white shadow-md"
//                         : "text-gray-700 hover:text-pink-600 hover:bg-pink-100/50"}`}
//                     style={{ transitionDelay: `${index * 60}ms` }}
//                   >
//                     <Icon size={18} />
//                     <span className="font-medium">{item.label}</span>
//                   </Link>
//                 )
//               })}
//             </div>
//           </nav>

//           {/* Footer action */}
//           <div className="px-5 py-4 border-t border-gray-100">
//             <button
//               onClick={() => setIsOpen(false)}
//               className="w-full bg-gradient-to-r from-pink-400 to-amber-200 text-white px-4 py-2 rounded-md shadow-sm hover:from-pink-400/90 hover:to-amber-200/90 transition"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       </aside>
//     </>
//   )
// }





"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Menu,   // 🍔 Hamburger icon
  X,
  Home,
  Heart,
  Leaf,
  Compass,
  Brain,
  User,
} from "lucide-react"

export default function GlobalRightPanelButton() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about-yoga", label: "Yoga", icon: Heart },
    { href: "/panchkarma", label: "Panchkarma", icon: Leaf },
    { href: "/about-ayurveda", label: "Ayurveda", icon: Compass },
    { href: "/history-culture", label: "Culture", icon: Brain },
    { href: "/wellness-dashboard", label: "Dashboard", icon: User },
  ]

  return (
    <>
      {/* Toggle Button - slightly away from left, bigger size */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="fixed top-4 left-8 z-50 bg-pink-100/50 hover:bg-pink-200/60 rounded-full p-4 shadow-md transform hover:scale-110 transition-all duration-200"
      >
        <Menu size={26} className="text-gray-700" /> {/* Hamburger menu */}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-white/60 backdrop-blur-md shadow-lg/40"
        />
      )}

      {/* Left Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        className={`fixed top-0 left-0 h-full w-72 z-60 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-full bg-white/80 backdrop-blur-md shadow-xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-400 to-amber-200 flex items-center justify-center overflow-hidden">
                <img src="/final_logo[1].jpg" alt="logo" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-semibold">Menu</h3>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-pink-100/50 transition"
            >
              <X size={20} className="text-gray-700" />
            </button>
          </div>

          {/* Menu items */}
          <nav className="px-2 py-4 flex-1 overflow-y-auto">
            <div className="flex flex-col gap-2">
              {navItems.map((item, index) => {
                const Icon = item.icon
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2 rounded-md transition-all duration-300
                      ${isActive
                        ? "bg-gradient-to-r from-pink-400 to-amber-200 text-white shadow-md"
                        : "text-gray-700 hover:text-pink-600 hover:bg-pink-100/50"}`}
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Footer action */}
          <div className="px-5 py-4 border-t border-gray-100">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-gradient-to-r from-pink-400 to-amber-200 text-white px-4 py-2 rounded-md shadow-sm hover:from-pink-400/90 hover:to-amber-200/90 transition"
            >
              Close
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
