import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { EventsPage } from './pages/EventsPage'
import { EventDetailsPage } from './pages/EventDetailsPage'
import { CreateEventPage } from './pages/CreateEventPage'
import { MyEventsPage } from './pages/MyEventsPage'

export const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Routes>
        <Route
          path="/"
          element={<EventsPage />}
        />
        <Route
          path="/events/:id"
          element={<EventDetailsPage />}
        />
        <Route
          path="/create"
          element={<CreateEventPage />}
        />
        <Route
          path="/my-events"
          element={<MyEventsPage />}
        />
      </Routes>
    </div>
  )
}
