import { FaEnvelope, FaLinkedin, FaGithub, FaPhoneAlt } from 'react-icons/fa';

function Contact() {
  return (
    <section id="contact" className="section glass-card">
      <div className="section-header">
        <span>Contact</span>
        <h2>Let's Connect</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-details">
          <div className="contact-item">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>sutheshna.ai@example.com</p>
            </div>
          </div>
          <div className="contact-item">
            <FaLinkedin />
            <div>
              <h4>LinkedIn</h4>
              <p>linkedin.com/in/sutheshna</p>
            </div>
          </div>
          <div className="contact-item">
            <FaGithub />
            <div>
              <h4>GitHub</h4>
              <p>github.com/yourusername</p>
            </div>
          </div>
          <div className="contact-item">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>
        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="Your email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell me about your project" required />
          </label>
          <button type="submit" className="button primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
