import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sliders } from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import styles from './Transformation.module.css';

const EASE = [0.16, 1, 0.3, 1];

export default function Transformation() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const [headerRef, headerInView] = useInView({ threshold: 0.2 });

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  }, [handleMove]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <section className={styles.section} id="transformation">
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 22 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className={styles.eyebrow}>PROJECT TRANSFORMATION</span>
          <h2 className={styles.title}>
            FROM BLUEPRINT TO <span className={styles.gold}>LUXURY REALITY</span>
          </h2>
          <p className={styles.subtitle}>
            Drag the slider horizontally to witness how Triangle Builders transforms raw 
            structural brickwork into a world-class architectural masterpiece.
          </p>
        </motion.div>

        {/* Interactive Comparison Slider */}
        <div className={styles.comparisonWrapper}>
          <div
            ref={containerRef}
            className={styles.sliderContainer}
            onMouseDown={() => setIsDragging(true)}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            role="slider"
            aria-valuenow={Math.round(sliderPosition)}
            aria-label="Before and after project comparison slider"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSliderPosition((prev) => Math.max(0, prev - 5));
              if (e.key === 'ArrowRight') setSliderPosition((prev) => Math.min(100, prev + 5));
            }}
          >
            {/* Background: After Image (Completed Luxury Villa) */}
            <img
              src="/transformation-after.jpg"
              alt="Completed luxury villa project by Triangle Builders"
              className={styles.afterImage}
              width="1376"
              height="768"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
            <div className={styles.badgeAfter}>Finished Home</div>

            {/* Foreground: Before Image (Under Construction Site) with Clip Path */}
            <div
              className={styles.beforeImageWrapper}
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src="/transformation-before.jpg"
                alt="Under construction structural civil work site by Triangle Builders"
                className={styles.beforeImage}
                width="1376"
                height="768"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <div className={styles.badgeBefore}>Raw Construction</div>
            </div>

            {/* Dividing Line & Grab Handle */}
            <div
              className={styles.sliderLine}
              style={{ left: `${sliderPosition}%` }}
            >
              <div className={styles.handleButton} aria-hidden="true">
                <div className={styles.handleIcons}>
                  <ChevronLeft size={16} strokeWidth={3} />
                  <ChevronRight size={16} strokeWidth={3} />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Info Bar */}
          <div className={styles.bottomMetaBar}>
            <div className={styles.metaHint}>
              <Sliders size={16} className={styles.gold} />
              <span>Drag the circular handle or tap anywhere on the image</span>
            </div>
            <div className={styles.metaSpecs}>
              <span><span className={styles.specDot}>•</span> 4,500 SQ.FT Turnkey Build</span>
              <span><span className={styles.specDot}>•</span> IS 456 Structural Standard</span>
              <span><span className={styles.specDot}>•</span> Delivered On-Time</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
