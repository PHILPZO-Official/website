import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PageTransition } from './components/MotionPrimitives'
import { PageIntroLoader } from './components/PageIntroLoader'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { FounderPage } from './pages/FounderPage'
import { HomePage } from './pages/HomePage'
import { InnovationPage } from './pages/InnovationPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { WhatWeDoPage } from './pages/WhatWeDoPage'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/what-we-do"
          element={
            <PageTransition>
              <WhatWeDoPage />
            </PageTransition>
          }
        />
        <Route
          path="/innovation"
          element={
            <PageTransition>
              <InnovationPage />
            </PageTransition>
          }
        />
        <Route
          path="/founder"
          element={
            <PageTransition>
              <FounderPage />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <ContactPage />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <PageIntroLoader />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  )
}

export default App
