import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { MotionProfileProvider } from './context/MotionProfileContext';
import ErrorBoundary from './components/ErrorBoundary';
import { lazyWithRetry } from './utils/lazyWithRetry';
import MainLayout from './layouts/MainLayout';

const Home = lazyWithRetry(() => import('./pages/Home'));
const Founders = lazyWithRetry(() => import('./pages/Founders'));
const FounderProfile = lazyWithRetry(() => import('./pages/FounderProfile'));
const AllBusinesses = lazyWithRetry(() => import('./pages/AllBusinesses'));
const BusinessProfile = lazyWithRetry(() => import('./pages/BusinessProfile'));
const AboutUs = lazyWithRetry(() => import('./pages/AboutUs'));
const NotFound = lazyWithRetry(() => import('./pages/NotFound'));

export default function App() {
  return (
    <ErrorBoundary fullScreen label="Root">
      <ThemeProvider>
        <MotionProfileProvider>
          <MotionConfig reducedMotion="user">
            <ErrorBoundary fullScreen label="Routes">
              <Suspense
                fallback={
                  <div className="grid h-screen place-items-center bg-[#090909]">
                    <div className="flex flex-col items-center gap-4">
                      <div
                        className="h-12 w-12 animate-spin rounded-full border-4 border-[#303030] border-t-[#E50914]"
                        role="status"
                        aria-label="Loading 4 Founders Universe..."
                      />
                      <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B3B3B3]">
                        Loading Universe...
                      </span>
                    </div>
                  </div>
                }
              >
                <Routes>
                  <Route element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="founders" element={<Founders />} />
                    <Route path="founders/:id" element={<FounderProfile />} />
                    <Route path="founder/:id" element={<FounderProfile />} />
                    <Route path="businesses" element={<AllBusinesses />} />
                    <Route path="businesses/:id" element={<BusinessProfile />} />
                    <Route path="business/:id" element={<BusinessProfile />} />
                    <Route path="about" element={<AboutUs />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </MotionConfig>
        </MotionProfileProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
