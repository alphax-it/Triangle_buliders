import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { navLinks, services } from '../../data/siteData';
import { scrollToSection } from '../../utils/scroll';
import logo from '../../assets/logomain.png';
import WhatsAppIcon from '../shared/WhatsAppIcon';
import styles from './Footer.module.css';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Triangle Builders respects your privacy. Information submitted through our contact form (name, email, phone number, and project details) is used solely to respond to your construction or consulting enquiry and will never be sold or shared with third parties.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'All construction package rates listed on this website are indicative base rates excluding GST (18%) and are subject to site conditions, architectural plans, and formal quotation validity (30–60 days). Final scope, timelines, and specifications are governed by the signed construction agreement.',
  },
};

export default function Footer() {
  const year = new Date().getFullYear();
  const [legalModal, setLegalModal] = useState(null);

  const handleNav = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <img src={logo} alt="Triangle Builders construction company logo" width="160" height="48" className={styles.logo} />
            <p className={styles.brandText}>
              Premier building contractors and civil engineering consultants based in Tiruppur.
              Quality craftsmanship, transparent documentation, and on-time delivery.
            </p>
            <a href="#contact" className={styles.ctaBtn} onClick={(e) => handleNav(e, '#contact')}>
              GET A QUOTE <ArrowRight size={13} strokeWidth={2} />
            </a>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.footerLink} onClick={(e) => handleNav(e, link.href)}>
                {link.label}
              </a>
            ))}
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Our Services</h4>
            {services.map((s) => {
              const target = s.title === 'Bank Loan Assistance' ? '#loan' : '#services';
              return (
                <a key={s.id} href={target} className={styles.footerLink} onClick={(e) => handleNav(e, target)}>
                  {s.title}
                </a>
              );
            })}
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <a
              href="https://maps.google.com/?q=Triangle+Builders,+Silver+Complex,+Sulthan+Pettai,+Mangalam+Road,+Tiruppur+641687"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              5 - FF, Silver Complex, Sulthan Pettai, Mangalam Road, Tiruppur – 641687
            </a>
            <div className={styles.footerPhoneRow}>
              <a
                href="https://wa.me/917530074011"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waIconBtn}
                title="Chat on WhatsApp (+91 75300 74011)"
                aria-label="Chat with Triangle Builders on WhatsApp"
              >
                <WhatsAppIcon size={13} color="#ffffff" />
              </a>
              <a href="tel:+917530074011" className={styles.footerLink}>+91 75300 74011</a>
            </div>
            <a href="tel:+917530074033" className={styles.footerLink}>+91 75300 74033</a>
            <a href="mailto:triangletn@gmail.com" className={styles.footerLink}>triangletn@gmail.com</a>
            <span className={styles.footerLink}>GSTIN: 33AAVFT5396H1ZG</span>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {year} Triangle Builders. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <button type="button" className={styles.legalBtn} onClick={() => setLegalModal('privacy')}>
              Privacy Policy
            </button>
            <button type="button" className={styles.legalBtn} onClick={() => setLegalModal('terms')}>
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3 id="legal-modal-title" className={styles.modalTitle}>{LEGAL_CONTENT[legalModal].title}</h3>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <p className={styles.modalBody}>{LEGAL_CONTENT[legalModal].body}</p>
          </div>
        </div>
      )}
    </footer>
  );
}
