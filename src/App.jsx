import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import Credits from './pages/Credits'

/* Old /directors and /directors#name links go to the same place on the home page */
function DirectorsRedirect() {
  const { hash } = useLocation()
  return <Navigate to={`/${hash || '#directors'}`} replace />
}

function Layout() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="directors" element={<DirectorsRedirect />} />
        </Route>
        <Route path="credits" element={<Credits />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
