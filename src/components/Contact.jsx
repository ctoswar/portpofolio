import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import { AlertTriangle, Check } from 'lucide-react';
import { SiBehance, SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';
import './Contact.css';

const EMAILJS_SERVICE_ID  = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY  = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/Duncan123Delacruz/', Icon: SiFacebook },
  { label: 'Instagram', href: 'https://www.instagram.com/delacruzduncan/', Icon: SiInstagram },
  { label: 'Behance', href: 'https://www.behance.net/', Icon: SiBehance },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: SiLinkedin },
];

const iconMotion = {
  whileHover: { y: -3, rotate: -7 },
  whileFocus: { y: -3, rotate: -7 },
  transition: { type: 'spring', stiffness: 360, damping: 16 },
};

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm] = useState({
    from_name:    '',
    from_email:   '',
    project_type: '',
    message:      '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      formRef.current,
      EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setStatus('success');
      setForm({ from_name: '', from_email: '', project_type: '', message: '' });
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      setStatus('error');
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-left">
        <p className="section-label" style={{ color: 'var(--green-bright)' }}>Get In Touch</p>
        <h2 className="contact-title">
          Let's build<br />
          something<br />
          <em>great together.</em>
        </h2>

        <div className="contact-details">
          <div className="contact-detail">
            <span className="detail-label">Email</span>
            <a href="mailto:codigitalccc@gmail.com" className="detail-value">
              codigitalccc@gmail.com
            </a>
          </div>
          <div className="contact-detail">
            <span className="detail-label">Response Time</span>
            <span className="detail-value">Within 24 hours</span>
          </div>
          <div className="contact-detail">
            <span className="detail-label">Based In</span>
            <span className="detail-value">Philippines — Remote Worldwide</span>
          </div>
        </div>

        <div className="contact-socials">
          {SOCIAL_LINKS.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="social-link">
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="contact-right">
        {status === 'success' ? (
          <div className="form-success">
            <div className="success-icon">
              <motion.span {...iconMotion} className="icon-motion">
                <Check size={30} strokeWidth={1.8} aria-hidden="true" />
              </motion.span>
            </div>
            <h3>Message sent!</h3>
            <p>We'll get back to you within 24 hours. Excited to collaborate!</p>
            <button className="btn-primary" onClick={() => setStatus('idle')}>Send Another</button>
          </div>
        ) : (
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>

            {status === 'error' && (
              <div className="form-error">
                <motion.span {...iconMotion} className="icon-motion">
                  <AlertTriangle size={18} aria-hidden="true" />
                </motion.span>
                <span>Something went wrong. Please email us directly at{' '}
                <a href="mailto:codigitalccc@gmail.com">codigitalccc@gmail.com</a>
                </span>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="from_name">Your Name</label>
                <input
                  id="from_name"
                  name="from_name"
                  type="text"
                  placeholder="Juan dela Cruz"
                  value={form.from_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="from_email">Email Address</label>
                <input
                  id="from_email"
                  name="from_email"
                  type="email"
                  placeholder="juan@company.com"
                  value={form.from_email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="project_type">Type of Project</label>
              <select
                id="project_type"
                name="project_type"
                value={form.project_type}
                onChange={handleChange}
                required
              >
                <option value="">Select a service…</option>
                <option>Website Design &amp; Build</option>
                <option>Brand &amp; Visual Identity</option>
                <option>Landing Page &amp; Campaign</option>
                <option>E-Commerce Store</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Tell Us About Your Project</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What are you building? What's your timeline? Any details help…"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message →'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
