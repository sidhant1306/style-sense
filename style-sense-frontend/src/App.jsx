import { AppRoutes } from './routes/AppRoutes'
import { Navbar } from './components/common/Navbar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useLocation } from 'react-router-dom'

function App() {
  const location = useLocation();
  // Hide bottom nav on auth pages
  const hideNavbar = ['/', '/login', '/register', '/oauth2/redirect'].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <AppRoutes />
      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        style={{ bottom: hideNavbar ? '16px' : '80px' }}
      />
    </>
  )
}

export default App
