import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_DONORS, INITIAL_REQUESTS, INITIAL_USERS } from '../data/seedData';
import type {
  AuthSession,
  AvailabilityStatus,
  DemoUser,
  Donor,
  EmergencyRequest,
  RequestStatus,
} from '../types/lifedrop';

const STORAGE_KEYS = {
  donors: 'lifedrop_donors_v1',
  requests: 'lifedrop_requests_v1',
  users: 'lifedrop_users_v1',
  session: 'lifedrop_user_session_v1',
  adminSession: 'lifedrop_admin_session_v1',
  rememberedEmail: 'lifedrop_remembered_email_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browser modes
  }
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

interface LifeDropContextValue {
  donors: Donor[];
  requests: EmergencyRequest[];
  users: DemoUser[];
  currentUser: AuthSession | null;
  isAdmin: boolean;
  rememberedEmail: string;
  addDonor: (donor: Omit<Donor, 'id' | 'createdAt'>) => Donor;
  deleteDonor: (id: string) => void;
  updateDonorAvailability: (id: string, availability: AvailabilityStatus) => void;
  addEmergencyRequest: (
    request: Omit<EmergencyRequest, 'id' | 'status' | 'createdAt'>
  ) => EmergencyRequest;
  deleteEmergencyRequest: (id: string) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  registerUser: (
    payload: Omit<DemoUser, 'id' | 'createdAt'>
  ) => { success: boolean; error?: string; user?: DemoUser };
  loginUser: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => { success: boolean; error?: string };
  logoutUser: () => void;
  deleteUser: (id: string) => void;
  loginAdmin: (username: string, password: string) => { success: boolean; error?: string };
  logoutAdmin: () => void;
  resetDemoData: () => void;
}

const LifeDropContext = createContext<LifeDropContextValue | undefined>(undefined);

export function LifeDropProvider({ children }: { children: React.ReactNode }) {
  const [donors, setDonors] = useState<Donor[]>(() =>
    readStorage<Donor[]>(STORAGE_KEYS.donors, INITIAL_DONORS)
  );
  const [requests, setRequests] = useState<EmergencyRequest[]>(() =>
    readStorage<EmergencyRequest[]>(STORAGE_KEYS.requests, INITIAL_REQUESTS)
  );
  const [users, setUsers] = useState<DemoUser[]>(() =>
    readStorage<DemoUser[]>(STORAGE_KEYS.users, INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<AuthSession | null>(() =>
    readStorage<AuthSession | null>(STORAGE_KEYS.session, null)
  );
  const [isAdmin, setIsAdmin] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.adminSession, false)
  );
  const [rememberedEmail, setRememberedEmail] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.rememberedEmail, '')
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.donors, donors);
  }, [donors]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.requests, requests);
  }, [requests]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      writeStorage(STORAGE_KEYS.session, currentUser);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.session);
    }
  }, [currentUser]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.adminSession, isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    if (rememberedEmail) {
      writeStorage(STORAGE_KEYS.rememberedEmail, rememberedEmail);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.rememberedEmail);
    }
  }, [rememberedEmail]);

  const value = useMemo<LifeDropContextValue>(() => {
    const addDonor = (donorInput: Omit<Donor, 'id' | 'createdAt'>): Donor => {
      const newDonor: Donor = {
        ...donorInput,
        id: createId('dnr'),
        createdAt: new Date().toISOString(),
      };
      setDonors((prev) => [newDonor, ...prev]);
      return newDonor;
    };

    const deleteDonor = (id: string) => {
      setDonors((prev) => prev.filter((item) => item.id !== id));
    };

    const updateDonorAvailability = (id: string, availability: AvailabilityStatus) => {
      setDonors((prev) =>
        prev.map((item) => (item.id === id ? { ...item, availability } : item))
      );
    };

    const addEmergencyRequest = (
      reqInput: Omit<EmergencyRequest, 'id' | 'status' | 'createdAt'>
    ): EmergencyRequest => {
      const newRequest: EmergencyRequest = {
        ...reqInput,
        id: createId('req'),
        status: 'Open',
        createdAt: new Date().toISOString(),
      };
      setRequests((prev) => [newRequest, ...prev]);
      return newRequest;
    };

    const deleteEmergencyRequest = (id: string) => {
      setRequests((prev) => prev.filter((item) => item.id !== id));
    };

    const updateRequestStatus = (id: string, status: RequestStatus) => {
      setRequests((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    };

    const registerUser = (payload: Omit<DemoUser, 'id' | 'createdAt'>) => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
      if (exists) {
        return {
          success: false,
          error: 'An account with this email address already exists.',
        };
      }
      const newUser: DemoUser = {
        ...payload,
        email: normalizedEmail,
        id: createId('usr'),
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [newUser, ...prev]);
      setCurrentUser({
        userId: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        city: newUser.city,
        rememberMe: true,
      });
      return { success: true, user: newUser };
    };

    const loginUser = (email: string, password: string, rememberMe: boolean) => {
      const normalized = email.trim().toLowerCase();
      const match = users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password
      );
      if (!match) {
        return {
          success: false,
          error: 'Invalid email or password. Try the demo credentials or create a new account.',
        };
      }
      setCurrentUser({
        userId: match.id,
        fullName: match.fullName,
        email: match.email,
        city: match.city,
        rememberMe,
      });
      if (rememberMe) {
        setRememberedEmail(match.email);
      } else {
        setRememberedEmail('');
      }
      return { success: true };
    };

    const logoutUser = () => {
      setCurrentUser(null);
    };

    const deleteUser = (id: string) => {
      setUsers((prev) => prev.filter((item) => item.id !== id));
      setCurrentUser((prev) => (prev?.userId === id ? null : prev));
    };

    const loginAdmin = (username: string, password: string) => {
      if (username.trim() === 'admin' && password === 'admin123') {
        setIsAdmin(true);
        return { success: true };
      }
      return {
        success: false,
        error: 'Invalid admin credentials. Demo username is "admin" and password is "admin123".',
      };
    };

    const logoutAdmin = () => {
      setIsAdmin(false);
    };

    const resetDemoData = () => {
      setDonors(INITIAL_DONORS);
      setRequests(INITIAL_REQUESTS);
      setUsers(INITIAL_USERS);
    };

    return {
      donors,
      requests,
      users,
      currentUser,
      isAdmin,
      rememberedEmail,
      addDonor,
      deleteDonor,
      updateDonorAvailability,
      addEmergencyRequest,
      deleteEmergencyRequest,
      updateRequestStatus,
      registerUser,
      loginUser,
      logoutUser,
      deleteUser,
      loginAdmin,
      logoutAdmin,
      resetDemoData,
    };
  }, [donors, requests, users, currentUser, isAdmin, rememberedEmail]);

  return <LifeDropContext.Provider value={value}>{children}</LifeDropContext.Provider>;
}

export function useLifeDrop() {
  const ctx = useContext(LifeDropContext);
  if (!ctx) {
    throw new Error('useLifeDrop must be used within a LifeDropProvider');
  }
  return ctx;
}
