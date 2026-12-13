import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import { LifeDropLogo } from './LifeDropLogo';
import { useLifeDrop } from '../context/LifeDropContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, isAdmin, logoutUser, logoutAdmin } = useLifeDrop();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#102A43] border-[#E53945]'
        : 'text-slate-600 border-transparent hover:text-[#102A43] hover:border-slate-300'
    }`;

  const handleLogout = () => {
    if (currentUser) logoutUser();
    if (isAdmin) logoutAdmin();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
          aria-label="LIFE DROP Home"
          onClick={() => setMobileOpen(false)}
        >
          <LifeDropLogo />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/find-donors" className={navLinkClass}>
            Find Donors
          </NavLink>
          <NavLink to="/emergency-request" className={navLinkClass}>
            Emergency Request
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink
            to={isAdmin ? '/admin/dashboard' : '/admin/login'}
            className={navLinkClass}
          >
            Admin Access
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {currentUser || isAdmin ? (
            <>
              {isAdmin ? (
                <Link
                  to="/admin/dashboard"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1565C0] hover:text-[#0F4FA0] whitespace-nowrap shrink-0"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Admin Panel</span>
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102A43] whitespace-nowrap shrink-0">
                  <User className="h-4 w-4 text-[#1565C0]" aria-hidden="true" />
                  <span className="max-w-[140px] truncate">{currentUser?.fullName}</span>
                </span>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#102A43] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[#1565C0]' : 'text-[#102A43] hover:text-[#1565C0]'
                  }`
                }
              >
                Login
              </NavLink>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-lg text-[#102A43] hover:bg-slate-100 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {[
            { to: '/', label: 'Home' },
            { to: '/find-donors', label: 'Find Donors' },
            { to: '/smart-match', label: 'Smart Blood Match' },
            { to: '/become-donor', label: 'Become a Donor' },
            { to: '/emergency-request', label: 'Emergency Request' },
            { to: '/about', label: 'About Us' },
            {
              to: isAdmin ? '/admin/dashboard' : '/admin/login',
              label: 'Admin Access',
            },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#FDECEE] text-[#E53945]'
                    : 'text-[#102A43] hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="pt-3 mt-3 border-t border-slate-200 flex flex-col gap-2">
            {currentUser || isAdmin ? (
              <>
                <div className="px-3 py-1 text-xs text-slate-600">
                  Signed in as{' '}
                  <strong className="text-[#102A43]">
                    {isAdmin ? 'Administrator' : currentUser?.fullName}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#102A43] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 text-sm font-semibold text-[#102A43] border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 text-sm font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
