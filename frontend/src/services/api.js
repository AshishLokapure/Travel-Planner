import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Test backend connection
export const testBackend = () => api.get('/test');

// Route Planning - Graph + Dijkstra/BFS
export const planRoute = (source, destination, type) =>
  api.post('/routes/plan', { source, destination, type });

// Destination Tree - Tree DSA
export const getDestinationTree = () => api.get('/destinations/tree');

// Hotels - Heap DSA
export const getHotels = (city, sort = 'cheapest') =>
  api.get(`/hotels?city=${encodeURIComponent(city)}&sort=${sort}`);

// Search - Trie DSA
export const searchPlaces = (query) =>
  api.get(`/search?q=${encodeURIComponent(query)}`);

// Bookings - Queue DSA
export const createBooking = (bookingData) => api.post('/bookings', bookingData);
export const getBookingStatus = () => api.get('/bookings/status');

export default api;
