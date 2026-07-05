 import "./Contact.css";
import { FaEnvelope, FaGithub, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    return (
        <section className="contact" id="contact">
            <h2>Contact Me</h2>

            <p>
                Have a project or an opportunity? I'd love to hear from you.
            </p>

            <div className="contact-container">

                <div className="contact-info">

                    <div className="contact-item">
                        <FaEnvelope className="icon" />
                        <div>
                            <h3>Email</h3>
                            <p>tmillion050@gmail.com</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <FaGithub className="icon" />
                        <div>
                            <h3>GitHub</h3>
                            <a
                                href="https://github.com/milgity"
                                target="_blank"
                                rel="noreferrer"
                            >
                                github.com/milgity
                            </a>
                        </div>
                    </div>

                    <div className="contact-item">
                        <FaMapMarkerAlt className="icon" />
                        <div>
                            <h3>Location</h3>
                            <p>Ethiopia</p>
                        </div>
                    </div>

                </div>

                <form className="contact-form">

                    <input
                        type="text"
                        placeholder="Your Name"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                    />

                    <textarea
                        rows="6"
                        placeholder="Your Message"
                    ></textarea>

                    <button>Send Message</button>

                </form>

            </div>

        </section>
    );
}

export default Contact;