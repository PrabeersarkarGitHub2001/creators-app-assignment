import { RouterProvider, useRouter } from './lib/router'
import { StoreProvider, useApp } from './lib/store'
import { ToastProvider } from './lib/toast'
import SignInPage from './pages/auth/SignInPage'
import EmailExistingPage from './pages/auth/EmailExistingPage'
import EmailNewPage from './pages/auth/EmailNewPage'
import OtpPage from './pages/auth/OtpPage'
import ProfilePage from './pages/auth/ProfilePage'
import WebsitePage from './pages/auth/WebsitePage'
import BookingsPage from './pages/app/BookingsPage'
import AvailabilityPage from './pages/app/AvailabilityPage'

const APP_ROUTES = ['/bookings', '/availability', '/website']

function Routes() {
  const { path } = useRouter()
  const { store } = useApp()

  // The dashboard area is behind the sign-in flow. Deep links simply fall back
  // to the sign-in screen until the visitor is authenticated.
  if (APP_ROUTES.includes(path) && !store.signedIn) {
    return <SignInPage />
  }

  switch (path) {
    case '/email/existing':
      return <EmailExistingPage />
    case '/email/new':
      return <EmailNewPage />
    case '/verify':
      return <OtpPage />
    case '/profile':
      return <ProfilePage />
    case '/website':
      return <WebsitePage />
    case '/bookings':
      return <BookingsPage />
    case '/availability':
      return <AvailabilityPage />
    case '/':
    default:
      return <SignInPage />
  }
}

export default function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        <RouterProvider>
          <Routes />
        </RouterProvider>
      </ToastProvider>
    </StoreProvider>
  )
}
