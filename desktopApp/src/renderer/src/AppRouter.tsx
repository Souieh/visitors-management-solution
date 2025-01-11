import { useAuth } from '@/context/AuthContext'
import LoadingPage from '@/pages/loading'
import { AppRoute, mainRoutes } from '@/routes'
import React, { lazy, Suspense } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import PrivateRoute from './components/PrivateRoute'

const NotFound = lazy(() => import('./pages/notfound'))

const AppLayoutTwo = lazy(() => import('@/components/layout/AppLayout'))

const LoginPage = lazy(() => import('@/pages/auth/login'))
const RegisterPage = lazy(() => import('@/pages/auth/register'))

const renderRoutes = (routes: AppRoute[]) => {
  return routes.map((route: AppRoute) => (
    <Route
      key={route.path}
      path={route.path}
      element={
        !!route.children || !route.element ? (
          <Outlet />
        ) : (
          <Suspense fallback={<LoadingPage />}>
            <route.element {...(route.elementProps ?? {})} />
          </Suspense>
        )
      }
    >
      {!!route.children ? renderRoutes(route.children) : null}
    </Route>
  ))
}

const AppRouter: React.FC = () => {
  const { user, loading, isNewUser } = useAuth()

  if (loading) {
    return (
      <Suspense fallback={<LoadingPage />}>
        <AppLayoutTwo>
          <LoadingPage />
        </AppLayoutTwo>
      </Suspense>
    )
  }
  return (
    <AppLayoutTwo>
      <Routes>
        <Route path="auth" element={<PrivateRoute isAllowed={!user} redirectPath="/" />}>
          <Route
            path="login"
            element={
              <PrivateRoute isAllowed={!isNewUser} redirectPath="/auth/register">
                <Suspense fallback={<LoadingPage />}>
                  <AppLayoutTwo>
                    <LoginPage />
                  </AppLayoutTwo>
                </Suspense>
              </PrivateRoute>
            }
          />
          <Route
            path="register"
            element={
              <PrivateRoute isAllowed={isNewUser} redirectPath="/auth/login">
                <Suspense fallback={<LoadingPage />}>
                  <AppLayoutTwo>
                    <RegisterPage />
                  </AppLayoutTwo>
                </Suspense>
              </PrivateRoute>
            }
          />
          <Route
            path="*"
            element={
              <PrivateRoute isAllowed={false} redirectPath="/auth/login">
                <Suspense fallback={<LoadingPage />}>
                  <AppLayoutTwo>
                    <RegisterPage />
                  </AppLayoutTwo>
                </Suspense>
              </PrivateRoute>
            }
          />
        </Route>
        <Route path="/" element={<PrivateRoute isAllowed={!!user} redirectPath="/auth/login" />}>
          {renderRoutes(mainRoutes)}
        </Route>
        <Route path="404" element={<NotFound />} />
      </Routes>
    </AppLayoutTwo>
  )
}

export default AppRouter
