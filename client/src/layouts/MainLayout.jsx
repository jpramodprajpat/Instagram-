import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import BottomNav from '../components/Navbar/BottomNav';
import Sidebar from '../components/Sidebar/Sidebar';
import CreatePostModal from '../components/Modal/CreatePostModal';

/**
 * Shell for every authenticated page: sidebar on desktop, top+bottom
 * bars on mobile, and the shared Create Post modal that any nav
 * entry point can open.
 */
export default function MainLayout() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar onCreateClick={() => setIsCreateOpen(true)} />
      <Sidebar onCreateClick={() => setIsCreateOpen(true)} />

      <div className="md:pl-64">
        <main className="mx-auto max-w-[630px] px-0 pt-4 pb-16 md:px-4 md:pb-8">
          <Outlet />
        </main>
      </div>

      <BottomNav onCreateClick={() => setIsCreateOpen(true)} />

      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </div>
  );
}
