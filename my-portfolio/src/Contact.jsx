import "./Contact.css";
export default function Contact() {
  return (
    <div className="contact-container" id="contact">
      <h2>Contact Me</h2>
      <p>
        Feel free to reach out via email or connect with me on LinkedIn and
        GitHub!
      </p>
      <div className="contact-links">
        <a href="mailto:abudytawakalna@gmail.com">Email</a>
        <a
          href="https://www.linkedin.com/in/abdal-rahman-tawakalna-a267b23b2"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/1jvxe"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}
