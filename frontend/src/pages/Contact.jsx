import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import "../css/Contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // NOTE: There is no backend endpoint for contact submissions yet.
    // This currently only confirms the form was filled out correctly.
    // Before shipping, wire this up to a real POST /api/contact route
    // (or a third-party form service) so messages actually reach someone.
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1>Get In Touch</h1>
        <p>
          Have a question about a property or need help with your search?
          Reach out and our team will get back to you.
        </p>
      </div>

      <div className="contact-grid">
        {/* ================= INFO CARD ================= */}
        <div className="contact-info-card">
          <h3>Contact Information</h3>

          <div className="contact-info-row">
            <span className="contact-info-icon">
              <MapPin size={18} strokeWidth={2} />
            </span>
            <div>
              <strong>Office</strong>
              <p>Chicago, USA</p>
            </div>
          </div>

          <div className="contact-info-row">
            <span className="contact-info-icon">
              <Phone size={18} strokeWidth={2} />
            </span>
            <div>
              <strong>Phone</strong>
              <p>+1-202-555-0123</p>
            </div>
          </div>

          <div className="contact-info-row">
            <span className="contact-info-icon">
              <Mail size={18} strokeWidth={2} />
            </span>
            <div>
              <strong>Email</strong>
              <p>support@primeestate.com</p>
            </div>
          </div>

          <div className="contact-hours">
            <strong>Office Hours</strong>
            <p>Sunday – Friday, 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        {/* ================= FORM CARD ================= */}
        <div className="contact-form-card">
          {submitted ? (
            <div className="contact-success">
              <h3>Message Sent</h3>
              <p>
                Thanks for reaching out — a member of our team will get
                back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <Send size={16} strokeWidth={2} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;