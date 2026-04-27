import React, { Suspense, useState } from 'react'
import { motion } from 'framer-motion'

// Lazy-load Spline to avoid blocking the initial render
const Spline = React.lazy(() => import('@splinetool/react-spline'))

// Loading fallback while Spline scene initializes
function SplineFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Animated grid background as fallback */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(56,189,248,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56,189,248,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${100 + i * 60}px`,
            height: `${100 + i * 60}px`,
            background: `rgba(56, 189, 248, ${0.05 + i * 0.02})`,
            left: `${10 + i * 18}%`,
            top: `${20 + (i % 3) * 20}%`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  )
}

// Main SplineBackground component
export default function SplineBackground() {
  const [splineLoaded, setSplineLoaded] = useState(false)
  const [splineError, setSplineError] = useState(false)

  // Called when Spline scene is fully loaded
  const handleSplineLoad = () => {
    setSplineLoaded(true)
  }

  // If Spline fails, just show animated fallback
  const handleSplineError = () => {
    setSplineError(true)
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Show fallback always (visible behind Spline while loading) */}
      {!splineLoaded && <SplineFallback />}

      {/* Spline 3D scene */}
      {!splineError && (
        <Suspense fallback={<SplineFallback />}>
          <motion.div
            className="absolute inset-0"
            style={{ pointerEvents: 'auto' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: splineLoaded ? 1 : 0 }}
            transition={{ duration: 1.5 }}
          >
            {/*
              Using a beautiful public Spline scene.
              Replace this URL with your own Spline scene URL from spline.design
              To create your own: go to spline.design → create scene → share → copy URL
            */}
            <Spline
              scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
              onLoad={handleSplineLoad}
              onError={handleSplineError}
              style={{ width: '100%', height: '100%' }}
            />
          </motion.div>
        </Suspense>
      )}

      {/* Always show fallback if Spline errored */}
      {splineError && <SplineFallback />}

      {/* Blue gradient overlay for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(2,11,24,0.75) 0%, rgba(2,11,24,0.4) 50%, rgba(2,11,24,0.7) 100%)',
        }}
      />
    </div>
  )
}
