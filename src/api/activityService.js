import { client } from './client';

// Mock data helpers
const mockUpcoming = [{ activityId: 101, details: { activityType: 'Running', date: [20, 3, 2025], time: "8:30", location: 'White Tower, Thessaloniki' }}];
const mockDetails = { activityId: 101, activityType: "Running", date: [17, 2, 2025], time: "08:30", location: "White Tower, Thessaloniki", maxParticipants: 10, currentParticipants: 5, difficultyLevel: "Intermediate", equipment: ["Running shoes"], participants: [{ userId: 1, username: "Me" }, { userId: 2, username: "Giorgos C." }]};

export const activityService = {
  // GET /users/{userId}/activities
  getUpcomingActivities: async (userId, filters = {}) => {
    try {
      const params = { completed: false, ...filters };
      const res = await client.get(`/users/${userId}/activities`, { params });
      
      // --- SAFETY FIX START ---
      const data = res.data;
      
      // 1. If it's already an array, perfect.
      if (Array.isArray(data)) return data;
      
      // 2. If it's a Spring Boot Page object, the array is in 'content'
      if (data && Array.isArray(data.content)) return data.content;
      
      // 3. If it's a generic wrapper, the array might be in 'data' or 'activities'
      if (data && Array.isArray(data.data)) return data.data;
      if (data && Array.isArray(data.activities)) return data.activities;
      
      // 4. If we can't find an array, return empty to prevent crash
      console.warn("Backend returned unexpected structure:", data);
      return []; 
      // --- SAFETY FIX END ---

    } catch (e) { 
      console.error("API Error, using mock data", e);
      return mockUpcoming; 
    }
  },

  getActivityDetails: async (userId, activityId) => {
    try {
      const res = await client.get(`/users/${userId}/activities/${activityId}/details`);
      return res.data;
    } catch (e) { return mockDetails; }
  },

  joinActivity: async (userId, activityId) => {
    return client.post(`/users/${userId}/activities/${activityId}/joinRequests`);
  },

  getMyUpcoming: async (userId) => {
    try {
        const res = await client.get(`/users/${userId}/participatingActivities`);
        // Same safety check for My Activities
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data && Array.isArray(data.content)) return data.content;
        return [];
    } catch(e) { return mockUpcoming; }
  },

  getMyCompleted: async (userId) => {
    try {
        const res = await client.get(`/users/${userId}/participatedActivities`);
        // Same safety check
        const data = res.data;
        if (Array.isArray(data)) return data;
        if (data && Array.isArray(data.content)) return data.content;
        return [];
    } catch(e) { return [{ activityId: 99, details: { activityType: "Running", date: [17, 2, 2025], time: "8:30", location: "White tower, Thessaloniki" }}]; }
  },

  submitReview: async (userId, activityId, payload) => {
    return client.post(`/users/${userId}/activities/${activityId}/reviews`, payload);
  }
};