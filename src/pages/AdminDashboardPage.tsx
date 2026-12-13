import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Droplets,
  LayoutDashboard,
  LogOut,
  RotateCcw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useLifeDrop } from '../context/LifeDropContext';
import { AVAILABILITY_OPTIONS } from '../data/seedData';
import type { AvailabilityStatus, RequestStatus } from '../types/lifedrop';
import { BLOOD_GROUPS } from '../utils/bloodCompatibility';

type AdminTab = 'overview' | 'donors' | 'users' | 'requests';

export function AdminDashboardPage() {
  const {
    isAdmin,
    donors,
    users,
    requests,
    deleteDonor,
    updateDonorAvailability,
    deleteUser,
    deleteEmergencyRequest,
    updateRequestStatus,
    resetDemoData,
    logoutAdmin,
  } = useLifeDrop();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login', { replace: true });
    }
  }, [isAdmin, navigate]);

  const bloodGroupCounts = useMemo(() => {
    const counts = BLOOD_GROUPS.map((group) => ({
      group,
      count: donors.filter((d) => d.bloodGroup === group).length,
      available: donors.filter(
        (d) => d.bloodGroup === group && d.availability === 'Available'
      ).length,
    }));
    const max = Math.max(...counts.map((c) => c.count), 1);
    return { counts, max };
  }, [donors]);

  const filteredDonors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return donors;
    return donors.filter((d) =>
      `${d.fullName} ${d.bloodGroup} ${d.city} ${d.phoneNumber}`
        .toLowerCase()
        .includes(q)
    );
  }, [donors, searchTerm]);

  const filteredUsers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      `${u.fullName} ${u.email} ${u.city}`.toLowerCase().includes(q)
    );
  }, [users, searchTerm]);

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return requests;
    return requests.filter((r) =>
      `${r.patientName} ${r.bloodGroupRequired} ${r.hospitalName} ${r.city} ${r.priority}`
        .toLowerCase()
        .includes(q)
    );
  }, [requests, searchTerm]);

  if (!isAdmin) return null;

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3500);
  };

  const handleDeleteDonor = (id: string, name: string) => {
    deleteDonor(id);
    setConfirmDeleteId(null);
    notify(`Removed donor record: ${name}`);
  };

  const handleDeleteUser = (id: string, name: string) => {
    deleteUser(id);
    setConfirmDeleteId(null);
    notify(`Removed user record: ${name}`);
  };

  const handleDeleteRequest = (id: string, name: string) => {
    deleteEmergencyRequest(id);
    setConfirmDeleteId(null);
    notify(`Removed emergency request for ${name}`);
  };

  const handleResetDemo = () => {
    resetDemoData();
    setConfirmDeleteId(null);
    notify('Restored default demo donors, users, and emergency requests.');
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'donors', label: 'Manage Donors', icon: Droplets, count: donors.length },
    { id: 'users', label: 'Manage Users', icon: Users, count: users.length },
    { id: 'requests', label: 'Emergency Requests', icon: AlertCircle, count: requests.length },
  ];

  const availableDonorCount = donors.filter((d) => d.availability === 'Available').length;
  const openRequestCount = requests.filter((r) => r.status === 'Open').length;

  return (
    <div className="bg-[#F6F8FB] min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Admin Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 space-y-6">
            <div className="px-2 pt-1">
              <p className="text-xs font-semibold text-[#1565C0]">
                LIFE DROP Console
              </p>
              <h1 className="text-xl font-extrabold text-[#102A43] mt-0.5">
                Admin Dashboard
              </h1>
            </div>

            <nav aria-label="Admin dashboard sections" className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSearchTerm('');
                      setConfirmDeleteId(null);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#102A43] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.count !== undefined && (
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={handleResetDemo}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#1565C0] bg-[#EFF6FF] hover:bg-[#DCEBFF] rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Demo Data</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#102A43] border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Admin Logout</span>
              </button>
            </div>
          </aside>

          {/* Main Admin Viewport */}
          <div className="lg:col-span-9 space-y-6">
            {statusMessage && (
              <div
                role="status"
                className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm rounded-xl px-4 py-3 flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>{statusMessage}</span>
              </div>
            )}

            {/* KPI Summary Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-semibold text-slate-500">Total Users</p>
                <p
                  className="mt-1.5 text-3xl font-extrabold text-[#102A43] tabular-nums"
                  data-testid="stat-total-users"
                >
                  {users.length}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Registered community accounts
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-semibold text-slate-500">Registered Donors</p>
                <p
                  className="mt-1.5 text-3xl font-extrabold text-[#E53945] tabular-nums"
                  data-testid="stat-registered-donors"
                >
                  {donors.length}
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {availableDonorCount} currently available
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-xs font-semibold text-slate-500">Emergency Requests</p>
                <p
                  className="mt-1.5 text-3xl font-extrabold text-[#1565C0] tabular-nums"
                  data-testid="stat-emergency-requests"
                >
                  {requests.length}
                </p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  {openRequestCount} open · {requests.length - openRequestCount} fulfilled
                </p>
              </div>
            </div>

            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-[#102A43]">
                        Blood Group Distribution
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Live counts from browser localStorage across all eight blood groups
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('donors')}
                      className="text-xs font-semibold text-[#1565C0] hover:text-[#0F4FA0] cursor-pointer"
                    >
                      Open Donor Table
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                    {bloodGroupCounts.counts.map((item) => (
                      <div key={item.group} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-[#102A43]">
                            {item.group}
                          </span>
                          <span className="text-slate-600 tabular-nums">
                            {item.count} total · {item.available} available
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#E53945] rounded-full transition-all"
                            style={{
                              width: `${Math.round((item.count / bloodGroupCounts.max) * 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#102A43]">
                      Recent Emergency Requests
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('requests')}
                      className="text-xs font-semibold text-[#1565C0] hover:text-[#0F4FA0] cursor-pointer"
                    >
                      View All Requests
                    </button>
                  </div>

                  {requests.length === 0 ? (
                    <p className="text-sm text-slate-500">No emergency requests stored.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs text-slate-500">
                            <th className="py-2.5 pr-4 font-semibold">Patient</th>
                            <th className="py-2.5 pr-4 font-semibold">Group</th>
                            <th className="py-2.5 pr-4 font-semibold">Hospital &amp; City</th>
                            <th className="py-2.5 pr-4 font-semibold">Priority</th>
                            <th className="py-2.5 font-semibold text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {requests.slice(0, 5).map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50/70">
                              <td className="py-3 pr-4 font-semibold text-[#102A43]">
                                {req.patientName}
                              </td>
                              <td className="py-3 pr-4 font-mono font-bold text-[#E53945]">
                                {req.bloodGroupRequired}
                              </td>
                              <td className="py-3 pr-4 text-slate-600">
                                {req.hospitalName} · {req.city}
                              </td>
                              <td className="py-3 pr-4 text-slate-700 font-medium">
                                {req.priority}
                              </td>
                              <td className="py-3 text-right font-semibold text-xs">
                                <span
                                  className={
                                    req.status === 'Fulfilled'
                                      ? 'text-emerald-700'
                                      : 'text-[#E53945]'
                                  }
                                >
                                  {req.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* MANAGE DONORS TAB */}
            {activeTab === 'donors' && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#102A43]">
                      Manage Donors
                    </h2>
                    <p className="text-xs text-slate-500">
                      Update donor availability or delete demo donor records from localStorage.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search
                      className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter donors..."
                      aria-label="Filter donors"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm text-[#102A43]"
                    />
                  </div>
                </div>

                {filteredDonors.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    No donor records match your filter.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2.5 pr-4 font-semibold">Donor</th>
                          <th className="py-2.5 pr-4 font-semibold">Group</th>
                          <th className="py-2.5 pr-4 font-semibold">City</th>
                          <th className="py-2.5 pr-4 font-semibold">Availability</th>
                          <th className="py-2.5 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredDonors.map((donor) => (
                          <tr key={donor.id} className="hover:bg-slate-50/70">
                            <td className="py-3 pr-4">
                              <p className="font-semibold text-[#102A43]">
                                {donor.fullName}
                              </p>
                              <p className="text-xs text-slate-500 font-mono tabular-nums">
                                {donor.phoneNumber}
                              </p>
                            </td>
                            <td className="py-3 pr-4 font-mono font-bold text-[#E53945]">
                              {donor.bloodGroup}
                            </td>
                            <td className="py-3 pr-4 text-slate-600">{donor.city}</td>
                            <td className="py-3 pr-4">
                              <select
                                aria-label={`Availability for ${donor.fullName}`}
                                value={donor.availability}
                                onChange={(e) => {
                                  updateDonorAvailability(
                                    donor.id,
                                    e.target.value as AvailabilityStatus
                                  );
                                  notify(`Updated availability for ${donor.fullName}`);
                                }}
                                className="h-9 px-2.5 rounded-md border border-slate-300 bg-white text-xs font-medium text-[#102A43]"
                              >
                                {AVAILABILITY_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 text-right whitespace-nowrap">
                              {confirmDeleteId === donor.id ? (
                                <span className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteDonor(donor.id, donor.fullName)
                                    }
                                    className="px-2.5 py-1 text-xs font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded cursor-pointer"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1 text-xs font-semibold text-slate-600 hover:text-[#102A43] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(donor.id)}
                                  aria-label={`Delete donor ${donor.fullName}`}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E53945] hover:text-[#B71C28] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* MANAGE USERS TAB */}
            {activeTab === 'users' && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#102A43]">
                      Manage Users
                    </h2>
                    <p className="text-xs text-slate-500">
                      Community accounts registered locally in browser storage.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search
                      className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter users..."
                      aria-label="Filter users"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm text-[#102A43]"
                    />
                  </div>
                </div>

                {filteredUsers.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    No user accounts found.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2.5 pr-4 font-semibold">Full Name</th>
                          <th className="py-2.5 pr-4 font-semibold">Email</th>
                          <th className="py-2.5 pr-4 font-semibold">City</th>
                          <th className="py-2.5 pr-4 font-semibold">Phone</th>
                          <th className="py-2.5 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="hover:bg-slate-50/70">
                            <td className="py-3 pr-4 font-semibold text-[#102A43]">
                              {user.fullName}
                            </td>
                            <td className="py-3 pr-4 text-slate-600">{user.email}</td>
                            <td className="py-3 pr-4 text-slate-600">{user.city}</td>
                            <td className="py-3 pr-4 font-mono text-xs text-slate-600 tabular-nums">
                              {user.phoneNumber}
                            </td>
                            <td className="py-3 text-right whitespace-nowrap">
                              {confirmDeleteId === user.id ? (
                                <span className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteUser(user.id, user.fullName)
                                    }
                                    className="px-2.5 py-1 text-xs font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded cursor-pointer"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1 text-xs font-semibold text-slate-600 hover:text-[#102A43] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(user.id)}
                                  aria-label={`Delete user ${user.fullName}`}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E53945] hover:text-[#B71C28] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* EMERGENCY REQUESTS TAB */}
            {activeTab === 'requests' && (
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#102A43]">
                      View Emergency Requests
                    </h2>
                    <p className="text-xs text-slate-500">
                      Track emergency blood requests, mark them fulfilled, or delete demo entries.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search
                      className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Filter requests..."
                      aria-label="Filter requests"
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm text-[#102A43]"
                    />
                  </div>
                </div>

                {filteredRequests.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">
                    No emergency blood requests match your search.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2.5 pr-4 font-semibold">Patient</th>
                          <th className="py-2.5 pr-4 font-semibold">Group &amp; Units</th>
                          <th className="py-2.5 pr-4 font-semibold">Hospital</th>
                          <th className="py-2.5 pr-4 font-semibold">Status</th>
                          <th className="py-2.5 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredRequests.map((req) => (
                          <tr key={req.id} className="hover:bg-slate-50/70">
                            <td className="py-3 pr-4">
                              <p className="font-semibold text-[#102A43]">
                                {req.patientName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {req.priority} · {req.contactNumber}
                              </p>
                            </td>
                            <td className="py-3 pr-4">
                              <span className="font-mono font-bold text-[#E53945]">
                                {req.bloodGroupRequired}
                              </span>
                              <span className="text-xs text-slate-600 ml-2 tabular-nums">
                                {req.unitsRequired}{' '}
                                {req.unitsRequired === 1 ? 'unit' : 'units'}
                              </span>
                            </td>
                            <td className="py-3 pr-4 text-slate-600">
                              <p>{req.hospitalName}</p>
                              <p className="text-xs text-slate-500">{req.city}</p>
                            </td>
                            <td className="py-3 pr-4">
                              <select
                                aria-label={`Status for ${req.patientName}`}
                                value={req.status}
                                onChange={(e) => {
                                  updateRequestStatus(
                                    req.id,
                                    e.target.value as RequestStatus
                                  );
                                  notify(
                                    `Marked ${req.patientName}'s request as ${e.target.value}`
                                  );
                                }}
                                className="h-9 px-2.5 rounded-md border border-slate-300 bg-white text-xs font-medium text-[#102A43]"
                              >
                                <option value="Open">Open</option>
                                <option value="Fulfilled">Fulfilled</option>
                              </select>
                            </td>
                            <td className="py-3 text-right whitespace-nowrap">
                              {confirmDeleteId === req.id ? (
                                <span className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeleteRequest(req.id, req.patientName)
                                    }
                                    className="px-2.5 py-1 text-xs font-semibold text-white bg-[#E53945] hover:bg-[#C82834] rounded cursor-pointer"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1 text-xs font-semibold text-slate-600 hover:text-[#102A43] cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(req.id)}
                                  aria-label={`Delete emergency request for ${req.patientName}`}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E53945] hover:text-[#B71C28] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
