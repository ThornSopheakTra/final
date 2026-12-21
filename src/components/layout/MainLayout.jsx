import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="shell">
      <Sidebar open={open} onNavigate={() => setOpen(false)} />
      <div className="content">
        <Navbar onMenu={() => setOpen(true)} />
        <main className="main"><Outlet /></main>
      </div>
    </div>
  );
}
