import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { projects } from '../../data/siteData';
import styles from './Projects.module.css';

const FALLBACK_IMG = '/building.jpg';

const EASE = [0.16, 1, 0.3, 1];

export default function Projects() {
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [active, setActive] = useState(0);
  const carouselRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollSourceRef = useRef('programmatic');
  const programmaticUntilRef = useRef(0);
  const rafRef = useRef(null);

  // Extract unique sorted years descending
  const years = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.year))).sort((a, b) => b - a);
    return ['ALL', ...unique];
  }, []);

  // Filter projects by touched/selected year
  const filteredProjects = useMemo(() => {
    if (selectedYear === 'ALL') return projects;
    return projects.filter((p) => p.year === selectedYear);
  }, [selectedYear]);

  const selectProject = (indexOrUpdater) => {
    scrollSourceRef.current = 'programmatic';
    programmaticUntilRef.current = Date.now() + 650;
    setActive(indexOrUpdater);
  };

  const prev = () => selectProject((p) => (p === 0 ? filteredProjects.length - 1 : p - 1));
  const next = () => selectProject((p) => (p === filteredProjects.length - 1 ? 0 : p + 1));

  // Reset active index and scroll position when filter changes
  useEffect(() => {
    scrollSourceRef.current = 'programmatic';
    programmaticUntilRef.current = Date.now() + 650;
    setActive(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [selectedYear]);

  // Center active card in carousel view (only for programmatic navigation)
  useEffect(() => {
    if (scrollSourceRef.current !== 'programmatic') return;
    const cardEl = cardRefs.current[active];
    const container = carouselRef.current;
    if (cardEl && container) {
      const cardRect = cardEl.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const targetScroll =
        container.scrollLeft +
        (cardRect.left - containerRect.left) -
        container.clientWidth / 2 +
        cardRect.width / 2;
      container.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: 'smooth',
      });
    }
  }, [active, filteredProjects.length]);

  // Sync active dot when user manually scrolls/swipes the carousel
  const handleCarouselScroll = () => {
    if (Date.now() < programmaticUntilRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const container = carouselRef.current;
      if (!container) return;

      const { scrollLeft, scrollWidth, clientWidth } = container;
      if (scrollLeft <= 10) {
        scrollSourceRef.current = 'user';
        setActive(0);
        return;
      }
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        scrollSourceRef.current = 'user';
        setActive(filteredProjects.length - 1);
        return;
      }

      const containerCenter = container.getBoundingClientRect().left + clientWidth / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl || idx >= filteredProjects.length) return;
        const rect = cardEl.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - containerCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      scrollSourceRef.current = 'user';
      setActive((prevIdx) => (prevIdx === closestIdx ? prevIdx : closestIdx));
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleCarouselKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div>
            <p className={styles.eyebrow}>OUR PORTFOLIO</p>
            <h2 className={styles.heading}>
              COMPLETED <span className={styles.goldText}>PROJECTS</span>
            </h2>
          </div>
          <div className={styles.controls}>
            <motion.button onClick={prev} className={styles.controlBtn} aria-label="Previous project" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><ChevronLeft size={18} /></motion.button>
            <motion.button onClick={next} className={styles.controlBtn} aria-label="Next project" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><ChevronRight size={18} /></motion.button>
          </div>
        </motion.div>

        {/* Year Filter Tabs */}
        <div className={styles.yearFilterBar}>
          <div className={styles.yearFilters} role="tablist" aria-label="Filter completed projects by year">
            {years.map((yr) => {
              const isSelected = selectedYear === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`${styles.yearTab} ${isSelected ? styles.yearTabActive : ''}`}
                  onClick={() => setSelectedYear(yr)}
                >
                  <span>{yr}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={carouselRef}
          className={styles.carousel}
          tabIndex={0}
          onScroll={handleCarouselScroll}
          onKeyDown={handleCarouselKeyDown}
          aria-label="Completed projects carousel"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => {
              const isActive = i === active;
              const projectName = project.name || (project.title ? project.title.split('-')[0].trim() : 'Project');
              const locationName = project.location || (project.title && project.title.includes('-') ? project.title.split('-')[1].trim() : null);

              return (
                <motion.div
                  key={`${project.year}-${projectName}-${i}`}
                  ref={(el) => (cardRefs.current[i] = el)}
                  className={`${styles.card} ${isActive ? styles.activeCard : ''}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: isActive ? 1.02 : 0.95,
                    y: isActive ? -2 : 0,
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={() => selectProject(i)}
                  whileHover={{ y: isActive ? -4 : -2 }}
                >
                  <button
                    type="button"
                    className={styles.yearBadge}
                    title={`Click to filter year ${project.year}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedYear(project.year);
                    }}
                  >
                    {project.year}
                  </button>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.visualLink}
                    aria-label={`View photos for ${projectName}'s project in ${locationName || 'Tiruppur'}`}
                    onClick={(e) => {
                      if (!isActive) {
                        e.preventDefault();
                        selectProject(i);
                      }
                    }}
                  >
                    <div className={styles.visual}>
                      <motion.img
                        src={project.image || FALLBACK_IMG}
                        alt={`${projectName}'s project in ${locationName || 'Tiruppur'} - Triangle Builders`}
                        className={styles.projectImg}
                        animate={{ scale: isActive ? 1.03 : 1 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        whileHover={{ scale: 1.04 }}
                        loading="lazy"
                        width="500"
                        height="320"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                      />
                      <div className={styles.overlay}>
                        <span className={styles.viewBadge}>Photos ↗</span>
                      </div>
                    </div>
                  </a>
                  <div className={styles.cardInfo}>
                    <h3 className={styles.projectName} title={projectName}>
                      {projectName}
                    </h3>
                    <div className={styles.cardMeta}>
                      {locationName && (
                        <span className={styles.location} title={locationName}>
                          <MapPin size={12} className={styles.locIcon} />
                          {locationName}
                        </span>
                      )}
                      <span className={styles.area}>{project.area}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProjects.length > 1 && (
          <div className={styles.dots}>
            {filteredProjects.map((_, i) => (
              <motion.button
                key={i}
                type="button"
                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                onClick={() => selectProject(i)}
                aria-label={`Go to project ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
