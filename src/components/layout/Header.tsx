'use client';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import { Fab, Avatar } from '@mui/material';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full border-b border-gray-300 bg-white">
      <nav className="w-full flex items-center justify-between px-4 md:px-10 py-4">
        
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link href="/dashboard">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-blue-400 font-bold text-lg">
            SW
          </div>
          </Link>

          {/* Title (can hide on very small screens if needed) */}
          <h1 className="hidden sm:block text-lg font-bold text-gray-800">
            Smile White
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 text-sm text-gray-600 cursor-pointer">
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/patients">Patients</Link></li>
            <li><Link href="/appointments">Appointments</Link></li>
            <li><Link href="/billing">Billing</Link></li>
            <li><Link href="/reports">Reports</Link></li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Icon */}
          <button
            aria-label="Open Menu"
            className="md:hidden text-2xl"
          >
            ☰
          </button>

          {/* Notification */}
          <Fab size="small" className='bg-gray-500 hover:bg-gray-100' aria-label="notifications">
            <NotificationsNoneOutlinedIcon />
          </Fab>

          {/* Avatar */}
          <Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>
        </div>
      </nav>
    </header>
  );
}
