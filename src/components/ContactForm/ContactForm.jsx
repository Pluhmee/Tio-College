import React, { useState } from 'react';
import './ContactForm.css';

const INITIAL = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'

  const validate = () => {
    const e = {};
    if (!form.name.trim())
      e.name = 'Name is required.';
    if (!form.email.trim())
      e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email address.';
    if (!form.message.trim())
      e.message = 'Message is required.';
    else if (form.message.trim().length < 10)
      e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(INITIAL);
        setErrors({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const isLoading = status === 'loading';

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2 className="contact-form__title">Send Us a Message</h2>

      <div className="form-group">
        <label htmlFor="cf-name">Full Name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
          disabled={isLoading}
          autoComplete="name"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="cf-email">Email Address</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          placeholder="Enter your email address"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? 'error' : ''}
          disabled={isLoading}
          autoComplete="email"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          placeholder="Write your message here..."
          value={form.message}
          onChange={handleChange}
          className={errors.message ? 'error' : ''}
          disabled={isLoading}
          rows={5}
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>

      <button
        type="submit"
        className="btn-primary contact-form__submit"
        disabled={isLoading}
      >
        {isLoading ? (
          <><span className="spinner" aria-hidden="true" /> Sending…</>
        ) : (
          'Send Message'
        )}
      </button>

      {status === 'success' && (
        <div className="form-feedback form-feedback--success" role="alert">
          ✓ Your message has been sent! We'll get back to you shortly.
        </div>
      )}
      {status === 'error' && (
        <div className="form-feedback form-feedback--error" role="alert">
          ✕ Something went wrong. Please try again or call us directly.
        </div>
      )}
    </form>
  );
}
