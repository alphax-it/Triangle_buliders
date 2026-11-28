import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mouse } from 'lucide-react';
import { scrollToSection } from '../../utils/scroll';
import styles from './Hero.module.css';

const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const visualRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 50, damping: 20 });
  const springY = useSpring(my, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined' || window.innerWidth < 768) return;
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16; // ±8px
      const y = (e.clientY / window.innerHeight - 0.5) * 10; // ±5px
      mx.set(x);
      my.set(y);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mx, my, shouldReduceMotion]);

  // subtle scroll parallax
  useEffect(() => {
    if (shouldReduceMotion) return;
    const onScroll = () => {
      if (!visualRef.current) return;
      const rect = visualRef.current.getBoundingClientRect();
      const offset = Math.max(-10, Math.min(10, (window.innerHeight - rect.top) * 0.02 - 5));
      visualRef.current.style.setProperty('--parallax-y', `${offset}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldReduceMotion]);

  const handleNav = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section className={styles.hero} id="home">
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              BUILDING A <span className={styles.goldText}>BETTER TOMORROW</span>
            </p>

            <h1 className={styles.title}>
              <span className={styles.line}>
                WE BUILD
              </span>
              <span className={`${styles.line} ${styles.golden}`}>
                YOUR DREAMS
              </span>
            </h1>

            <p className={styles.subtitle}>
              Leading building contractors and civil engineering consultants in Tiruppur.
              From concept to turnkey construction, we build premium residential and commercial spaces with quality and trust.
            </p>

            <div className={styles.buttons}>
              <motion.a
                href="#services"
                className={styles.btnPrimary}
                onClick={(e) => handleNav(e, '#services')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                EXPLORE OUR SERVICES <motion.span className={styles.btnArrow} whileHover={{ x: 4 }}><ArrowRight size={14} strokeWidth={2} /></motion.span>
              </motion.a>
              <motion.a
                href="#projects"
                className={styles.btnText}
                onClick={(e) => handleNav(e, '#projects')}
                whileHover={{ x: 2 }}
              >
                VIEW OUR PROJECTS <motion.span className={styles.btnArrow} whileHover={{ x: 4 }}><ArrowRight size={13} strokeWidth={2} /></motion.span>
              </motion.a>
            </div>

            <div className={styles.scrollHint}>
              <div className={styles.scrollIcon}><Mouse size={18} strokeWidth={1.5} /></div>
              <span>SCROLL DOWN</span>
            </div>
          </div>

          <motion.div
            ref={visualRef}
            className={styles.visual}
            style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
          >
            <div className={styles.imgWrap}>
              <img
                src="/building.jpg"
                alt="Architectural building design by Triangle Builders"
                className={styles.heroImg}
                width="1160"
                height="778"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
