# 🧳 RAVA Smart Travel Planner

> **Advanced Data Structures Mini Project** — DSA-first travel planning application built with Spring Boot and React.

---

## 📌 Project Overview

RAVA Smart Travel Planner is **not** a generic travel booking site. It is an academic project that demonstrates **Advanced Data Structures** through the lens of a travel planning application. Every major feature is backed by a real DSA implementation in Java.

The frontend clearly shows users **what DSA is being used**, **why it's used**, and **what the time complexity is** — making it both a functional app and a learning tool.

---

## 🎯 Objective

| Objective | Description |
|-----------|-------------|
| Academic | Demonstrate Graph, Tree, Heap, Trie, Queue, and HashMap in a real use case |
| Practical | Build a working full-stack application that feels premium |
| Viva Ready | DSA Info cards on every feature page explain concepts clearly |

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Java | 17 | Core language |
| Spring Boot | 3.2.0 | REST API framework |
| Spring Web | — | HTTP endpoints & CORS |
| Maven Wrapper | 3.9.6 | Build tool |

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool / dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| React Router DOM | 6 | Client-side routing |
| Axios | 1.6 | HTTP client |
| lucide-react | 0.294 | Icon library |

---

## 📂 Folder Structure

```
SmartTravelPlanner/
├── backend/
│   ├── .mvn/wrapper/
│   │   └── maven-wrapper.properties
│   ├── mvnw                          # Unix Maven wrapper
│   ├── mvnw.cmd                      # Windows Maven wrapper
│   ├── pom.xml                       # Maven build file
│   └── src/main/java/com/rava/travelplanner/
│       ├── TravelPlannerApplication.java
│       ├── config/
│       │   └── CorsConfig.java
│       ├── controller/
│       │   ├── RouteController.java      # GET /api/test
│       │   ├── DestinationController.java # POST /api/routes/plan
│       │   ├── HotelController.java       # GET /api/destinations/tree
│       │   ├── SearchController.java      # GET /api/hotels
│       │   └── BookingController.java     # GET /api/search, POST /api/bookings
│       ├── service/
│       │   ├── RouteService.java
│       │   ├── DestinationService.java
│       │   ├── HotelService.java
│       │   ├── SearchService.java
│       │   └── BookingService.java
│       ├── dsa/
│       │   ├── Graph.java            # Adjacency list + Dijkstra + BFS
│       │   ├── MinHeap.java          # Min-Heap by price/distance
│       │   ├── MaxHeap.java          # Max-Heap by rating
│       │   ├── Trie.java             # Prefix tree for search
│       │   ├── QueueDS.java          # FIFO booking queue
│       │   └── DestinationTree.java  # N-ary tree for destinations
│       ├── model/
│       │   ├── RouteRequest.java
│       │   ├── RouteResponse.java
│       │   ├── CityRoute.java
│       │   ├── Hotel.java
│       │   ├── Booking.java
│       │   ├── DestinationNode.java
│       │   └── DsaInfo.java
│       └── data/
│           └── MockData.java         # Static Indian city/hotel data
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── services/
        │   └── api.js                # Axios API calls
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── DsaInfoCard.jsx       # Reusable DSA explanation card
        │   ├── RouteResultCard.jsx   # Route visualization
        │   ├── HotelCard.jsx         # Hotel display card
        │   └── SearchBar.jsx         # Trie-powered live search
        └── pages/
            ├── HomePage.jsx
            ├── RoutePlannerPage.jsx
            ├── DestinationExplorerPage.jsx
            ├── HotelsPage.jsx
            ├── BookingPage.jsx
            └── DsaOverviewPage.jsx
```

---

## 🧠 DSA Concepts Used

| # | DSA | Feature | Algorithm | Time Complexity |
|---|-----|---------|-----------|-----------------|
| 1 | **Graph** | Route Planning | Dijkstra's (distance/cost), BFS (stops) | O((V+E) log V) |
| 2 | **N-ary Tree** | Destination Hierarchy | DFS Traversal | O(n) |
| 3 | **Min-Heap** | Cheapest / Nearest Hotels | Extract-Min | O(n log n) |
| 4 | **Max-Heap** | Top Rated Hotels | Extract-Max | O(n log n) |
| 5 | **Trie** | Search Suggestions | Prefix Traversal | O(L) |
| 6 | **Queue (FIFO)** | Booking Requests | Enqueue / Dequeue | O(1) |
| 7 | **HashMap** | Fast lookups everywhere | Hash function | O(1) avg |

---

## 🌐 API Endpoints

| Method | Endpoint | Description | DSA Used |
|--------|----------|-------------|----------|
| GET | `/api/test` | Backend health check | — |
| POST | `/api/routes/plan` | Plan optimal route | Graph + Dijkstra/BFS |
| GET | `/api/destinations/tree` | Get destination hierarchy | N-ary Tree |
| GET | `/api/hotels?city=Pune&sort=cheapest` | Get sorted hotels | Min/Max Heap |
| GET | `/api/search?q=pu` | Search city/place suggestions | Trie |
| POST | `/api/bookings` | Create new booking | Queue (FIFO) |
| GET | `/api/bookings/status` | Get queue status | Queue |

### Route Plan Request Body
```json
{
  "source": "Pune",
  "destination": "Goa",
  "type": "shortest"
}
```
Route types: `shortest` (Dijkstra distance), `cheapest` (Dijkstra cost), `leastStops` (BFS)

---

## 🚀 How to Run

### Prerequisites
- Java 17+ installed
- Node.js 18+ installed
- Internet connection (Maven Wrapper downloads Maven on first run)

### 1. Run Backend (Spring Boot)

```bash
cd SmartTravelPlanner/backend
.\mvnw.cmd spring-boot:run
```

Backend will start at: **http://localhost:8080**

Test with: http://localhost:8080/api/test

### 2. Run Frontend (React + Vite)

```bash
cd SmartTravelPlanner/frontend
npm install
npm run dev
```

Frontend will start at: **http://localhost:5173**

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| `mvn` not recognized | Use `.\mvnw.cmd spring-boot:run` instead of `mvn` |
| Port 8080 in use | Stop other services or change `server.port` in `application.properties` |
| CORS error in browser | Backend must be running on port 8080 before starting frontend |
| Maven download fails | Check internet connection — wrapper downloads Maven 3.9.6 on first run |
| `npm install` fails | Delete `node_modules/` and `package-lock.json`, then retry |
| Hotels not loading | Ensure backend is running at http://localhost:8080 |

---

## 🎓 Viva Explanation

### Q: Why is Graph used for route planning?
Cities are **vertices** and routes between them are **weighted edges** (distance in km, cost in INR, time in hours). The Graph's adjacency list allows O(1) neighbor lookup. Dijkstra's algorithm guarantees the globally optimal path using a min-priority queue.

### Q: Why Dijkstra vs BFS?
- **Dijkstra** → for weighted graphs (distance/cost). Uses a min-heap priority queue.
- **BFS** → for unweighted traversal (fewest stops). Explores level by level.

### Q: Why Heap for hotels?
Heap maintains the **heap property** without fully sorting. Insert is O(log n), extract-min/max is O(log n). This is more efficient than sorting when we want the top results in streaming or paginated fashion.

### Q: Why Trie over HashMap for search?
HashMap gives exact O(1) lookups but cannot efficiently find all keys sharing a **prefix**. Trie is a prefix tree — traversing L characters gives all matching words in O(L + matches).

### Q: What is the Queue data structure?
Queue is a FIFO (First In, First Out) collection. In Java, backed by a `LinkedList`. Enqueue and Dequeue are both O(1). Used here to ensure bookings are processed fairly in submission order.

---

## 🔮 Future Enhancements

- [ ] Add PostgreSQL or MongoDB for persistent storage
- [ ] JWT-based user authentication
- [ ] Real-time queue updates via WebSocket
- [ ] Interactive graph visualization (D3.js or Cytoscape)
- [ ] Google Maps API integration for real distances
- [ ] Payment gateway integration
- [ ] Email notifications for booking confirmation
- [ ] Admin dashboard for queue management
- [ ] A* algorithm as alternative to Dijkstra
- [ ] Red-Black Tree for sorted hotel index

---

## 👥 Team

**RAVA Smart Travel Planner** — Advanced Data Structures Academic Mini Project

*Built with ❤️ using Spring Boot + React + Tailwind CSS*
