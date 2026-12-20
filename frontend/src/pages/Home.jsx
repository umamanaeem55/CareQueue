
import { Clock, CalendarCheck, Stethoscope, ArrowRight } from "lucide-react";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="tag">SMART HOSPITAL QUEUE SYSTEM</span>

          <h1>
            Healthcare Without
            <span> Waiting in Lines.</span>
          </h1>

          <p>
            Generate your virtual token online and track your
            queue position from anywhere. Save time and enjoy
            a better hospital experience.
          </p>

          <div className="hero-buttons">
            <a href="/generate-token" className="primary-btn">
              Generate Token <ArrowRight size={18} />
            </a>

            <a href="#services" className="secondary-btn">
              Explore Services
            </a>
          </div>

          <div className="hero-info">
            <div>
              <Clock size={20} />
              <span>Save Your Time</span>
            </div>
            <div>
              <CalendarCheck size={20} />
              <span>Easy Token Booking</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900"
            alt="Modern hospital"
          />
          <div className="image-card">
            <Stethoscope size={22} />
            <div>
              <strong>Smart Healthcare</strong>
              <small>Simple and organized queue</small>
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <span className="tag">OUR SERVICES</span>
        <h2>Choose Your Healthcare Service</h2>
        <p>Select a department and generate your virtual token.</p>

        <div className="service-grid">
          {[
            "General OPD",
            "Dental Care",
            "Eye Checkup",
            "Emergency",
          ].map((service) => (
            <div className="service-card" key={service}>
              <Stethoscope size={28} />
              <h3>{service}</h3>
              <p>Get your queue token for this service.</p>
              <a href="/generate-token">
                Get Token <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
