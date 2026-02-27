import { createSlice } from '@reduxjs/toolkit';

// Load initial notifications from localStorage
const loadNotifications = () => {
  try {
    const serializedNotifications = localStorage.getItem('lms_notifications');
    if (serializedNotifications === null) {
      return [];
    }
    return JSON.parse(serializedNotifications);
  } catch (err) {
    return [];
  }
};

const initialState = {
  notifications: loadNotifications(),
  unreadCount: 0, 
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      // payload: { id, recipientRole, recipientId, message, type, relatedId, timestamp }
      const newNotification = {
        id: Date.now().toString(), // Simple ID for now
        timestamp: new Date().toISOString(),
        readBy: [], // Array of user IDs who have read this
        ...action.payload,
      };
      
      state.notifications.unshift(newNotification);
      
      // Update localStorage
      localStorage.setItem('lms_notifications', JSON.stringify(state.notifications));
    },
    
    markAsRead: (state, action) => {
      const { notificationId, userId } = action.payload;
      const notification = state.notifications.find(n => n.id === notificationId);
      if (notification && !notification.readBy.includes(userId)) {
        notification.readBy.push(userId);
        localStorage.setItem('lms_notifications', JSON.stringify(state.notifications));
      }
    },
    
    // Mark all as read for current user
    markAllAsRead: (state, action) => {
        const { userId, userRole } = action.payload;
        // Mark all unread notifications visible to this user
        state.notifications.forEach(notification => {
            const isRecipientRoleMatch = notification.recipientRole === userRole;
            const isRecipientIdMatch = !notification.recipientId || notification.recipientId === userId;
            
            if (isRecipientRoleMatch && isRecipientIdMatch && !notification.readBy.includes(userId)) {
                notification.readBy.push(userId);
            }
        });
        localStorage.setItem('lms_notifications', JSON.stringify(state.notifications));
    },

    clearNotifications: (state) => {
      state.notifications = [];
      localStorage.setItem('lms_notifications', JSON.stringify([]));
    },
  },
});

export const { addNotification, markAsRead, markAllAsRead, clearNotifications } = notificationSlice.actions;

// Selector to get notifications for the current user
export const selectUserNotifications = (state) => {
  const currentUser = state.auth.user; 
  if (!currentUser) return [];

  const userId = currentUser.id || currentUser.email;

  // Clone and format for UI
  return state.notifications.notifications
    .filter(notification => {
        // Check if role matches
        if (notification.recipientRole && notification.recipientRole !== currentUser.role) {
            return false;
        }
        // Check if specific user ID matches (if provided)
        if (notification.recipientId && notification.recipientId !== userId) {
            return false;
        }
        return true;
    })
    .map(notification => ({
        ...notification,
        isRead: notification.readBy ? notification.readBy.includes(userId) : false
    }));
};

export const selectUnreadCount = (state) => {
    const notifications = selectUserNotifications(state);
    return notifications.filter(n => !n.isRead).length;
};

export default notificationSlice.reducer;
