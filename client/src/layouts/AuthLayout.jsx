import { Outlet } from 'react-router-dom';

/**
 * Centered single-column layout for unauthenticated pages
 * (Login, Register). No sidebar/navbar.
 */
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-[350px]">
        <Outlet />
      </div>
    </div>
  );
}
