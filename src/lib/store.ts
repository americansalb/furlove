import { create } from 'zustand';
import { User, Dog, Booking, Message, Notification, WalkerSearchFilters } from '@/types';

// App-wide store for real-time data
interface AppState {
  // Notifications
  notifications: Notification[];
  unreadNotificationCount: number;
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Messages
  conversations: Map<string, Message[]>;
  unreadMessageCount: number;
  setConversations: (userId: string, messages: Message[]) => void;
  addMessage: (userId: string, message: Message) => void;
  setUnreadMessageCount: (count: number) => void;

  // Active walk tracking
  activeWalk: {
    walkId: string;
    bookingId: string;
    currentLocation: { lat: number; lng: number } | null;
    isTracking: boolean;
  } | null;
  setActiveWalk: (walk: AppState['activeWalk']) => void;
  updateWalkLocation: (lat: number, lng: number) => void;
  clearActiveWalk: () => void;

  // Search filters
  walkerFilters: WalkerSearchFilters;
  setWalkerFilters: (filters: Partial<WalkerSearchFilters>) => void;
  clearWalkerFilters: () => void;

  // UI state
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Notifications
  notifications: [],
  unreadNotificationCount: 0,
  setNotifications: (notifications) =>
    set({
      notifications,
      unreadNotificationCount: notifications.filter((n) => !n.isRead).length,
    }),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadNotificationCount: state.unreadNotificationCount + (notification.isRead ? 0 : 1),
    })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadNotificationCount: Math.max(0, state.unreadNotificationCount - 1),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadNotificationCount: 0,
    })),

  // Messages
  conversations: new Map(),
  unreadMessageCount: 0,
  setConversations: (userId, messages) =>
    set((state) => {
      const newConversations = new Map(state.conversations);
      newConversations.set(userId, messages);
      return { conversations: newConversations };
    }),
  addMessage: (userId, message) =>
    set((state) => {
      const newConversations = new Map(state.conversations);
      const existing = newConversations.get(userId) || [];
      newConversations.set(userId, [...existing, message]);
      return { conversations: newConversations };
    }),
  setUnreadMessageCount: (count) => set({ unreadMessageCount: count }),

  // Active walk tracking
  activeWalk: null,
  setActiveWalk: (walk) => set({ activeWalk: walk }),
  updateWalkLocation: (lat, lng) =>
    set((state) => ({
      activeWalk: state.activeWalk
        ? { ...state.activeWalk, currentLocation: { lat, lng } }
        : null,
    })),
  clearActiveWalk: () => set({ activeWalk: null }),

  // Search filters
  walkerFilters: {},
  setWalkerFilters: (filters) =>
    set((state) => ({
      walkerFilters: { ...state.walkerFilters, ...filters },
    })),
  clearWalkerFilters: () => set({ walkerFilters: {} }),

  // UI state
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
}));
