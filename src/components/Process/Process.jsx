import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  MessageSquareText, 
  Compass, 
  HardHat, 
  KeyRound 
} from 'lucide-react';
import { useInView } from '../../hooks/useInView';
import { processSteps } from '../../data/siteData';
import styles from './Process.module.css';

const EASE = [0.16, 1, 0.3, 1];
const iconList = [
  MessageSquareText,
  Compass,
  HardHat,
  KeyRound
];

const processDetails = [
  {
    tag: 'Step 01 • Discovery',
    deliverables: ['Client Vision & Goals', 'Site Visit & Feasibility', 'Preliminary Budget Estimate'],
    expanded: 'We begin with an in-depth consultation to understand your requirements, budget, plot orientation, and architectural vision to lay down a solid roadmap.'
  },
  {
    tag: 'Step 02 • Architecture',
    deliverables: ['3D Elevation Model', 'Structural & Working Drawings', 'Panchayat/Corp Approval Filing'],
    expanded: 'Our licensed engineers draft detailed architectural blueprints, 3D elevation drawings, and structural stability calculations as per IS 456 codes.'
  },
  {
    tag: 'Step 03 • Construction',
    deliverables: ['Branded Material Procurements', 'Stage-wise Civil Execution', 'Regular Site Quality Checks'],
    expanded: 'Our dedicated site engineers supervise every phase with certified materials (Tata/JSW, UltraTech), mechanical compaction, and real-time client updates.'
  },
  {
    tag: 'Step 04 • Delivery',
    deliverables: ['Final Finishing & Cleanup', 'Warranty Cards & Purchase Bills', 'Official Key Handover'],
    expanded: 'After rigorous multi-point quality audits and site cleanup, we hand over the keys along with warranties, material receipts, and full completion documentation.'
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [headerRef, headerInView] = useInView({ threshold: 0.2 });
  const [flowRef, flowInView] = useInView({ threshold: 0.15 });

  const handleCta = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className={styles.section} id="process">
      <div className={styles.container}>
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className={styles.headerLeft}>
            <p className={styles.eyebrow}>OUR PROCESS</p>
            <h2 className={styles.heading}>
              HOW WE <span className={styles.gold}>WORK</span>
            </h2>
          </div>
          <motion.p
            className={styles.headerDesc}
            initial={{ opacity: 0, y: 12 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          >
            From the first consultation to key handover, our connected 4-stage workflow 
            ensures complete transparency, speed, and uncompromising quality.
          </motion.p>
        </motion.div>

        {/* ─── Modern Interactive Flowchart ─── */}
        <div ref={flowRef} className={styles.flowchartWrapper}>
          
          {/* Progress Connecting Pipeline Track */}
          <div className={styles.pipelineBar}>
            <div 
              className={styles.pipelineFill} 
              style={{ width: `${(activeStep / (processSteps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Connected Flowchart Nodes */}
          <div className={styles.nodesTrack}>
            {processSteps.map((step, idx) => {
              const Icon = iconList[idx];
              const isActive = activeStep === idx;
              const isPast = idx < activeStep;

              return (
                <div key={step.id} className={styles.nodeItem}>
                  <button
                    type="button"
                    className={`${styles.nodeBtn} ${isActive ? styles.nodeBtnActive : ''} ${isPast ? styles.nodeBtnPast : ''}`}
                    onClick={() => setActiveStep(idx)}
                    aria-label={`Process Step ${step.id}: ${step.title}`}
                  >
                    <div className={styles.nodeBadge}>{step.id}</div>
                    <div className={styles.nodeIconBox}>
                      <Icon size={20} strokeWidth={isActive ? 2.2 : 1.9} />
                    </div>
                    <span className={styles.nodeTitle}>{step.title}</span>
                  </button>

                  {/* Flow Arrow Connector between steps (desktop) */}
                  {idx < processSteps.length - 1 && (
                    <div className={`${styles.nodeArrow} ${isPast ? styles.nodeArrowActive : ''}`}>
                      <ChevronRight size={18} strokeWidth={2.5} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Flowchart Focus Showcase Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              className={styles.activeShowcase}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className={styles.showcaseHeader}>
                <div className={styles.showcaseTag}>{processDetails[activeStep].tag}</div>
                <h3 className={styles.showcaseTitle}>
                  {processSteps[activeStep].title} — <span className={styles.gold}>{processSteps[activeStep].description}</span>
                </h3>
                <p className={styles.showcaseDesc}>{processDetails[activeStep].expanded}</p>
              </div>

              <div className={styles.showcaseBody}>
                <div className={styles.deliverablesList}>
                  <span className={styles.deliverableHeading}>Key Milestones &amp; Deliverables:</span>
                  <div className={styles.deliverablesGrid}>
                    {processDetails[activeStep].deliverables.map((item, dIdx) => (
                      <div key={dIdx} className={styles.deliverableItem}>
                        <CheckCircle2 size={16} className={styles.checkIcon} strokeWidth={2.4} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.showcaseActions}>
                  <button type="button" className={styles.ctaButton} onClick={handleCta}>
                    <span>Start Your Project</span>
                    <ArrowRight size={15} strokeWidth={2.2} />
                  </button>
                  {activeStep < processSteps.length - 1 && (
                    <button 
                      type="button" 
                      className={styles.nextStepBtn}
                      onClick={() => setActiveStep((prev) => prev + 1)}
                    >
                      Next Step <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
