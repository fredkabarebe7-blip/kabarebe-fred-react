import "./Home.css";
function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-overlay" />
        <h1>Welcome to Gardent TVET School</h1>
        <p>
          Empowering the next generation with quality technical and vocational education. 
          At Gardent TVET School, we provide practical skills, modern facilities, and dedicated instructors 
          to help you succeed in your career and contribute to community development.
        </p>
        <button>Get Started</button>
      </section>

      <section className="campus-highlight">
        <div className="container">
        
          {/* image removed -- using styled background instead */}
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Gardent TVET School?</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <h3>Practical Training</h3>
            <p>
              Learn hands-on skills that prepare you for real-world careers in industry and technology.
            </p>
          </div>
          <div className="feature-card">
            <h3>Expert Instructors</h3>
            <p>
              Our teachers are experienced professionals committed to guiding you every step of the way.
            </p>
          </div>
          <div className="feature-card">
            <h3>Modern Facilities</h3>
            <p>
              State-of-the-art workshops and classrooms designed for effective learning and innovation.
            </p>
          </div>
        </div>
      </section>

      <section className="call-to-action">
        <h2>Start Your Journey with Us Today</h2>
        <p>
          Join Gardent TVET School and gain the skills, confidence, and opportunities to shape your future.
        </p>
        <button>Apply Now</button>
      </section>
    </main>
  );
}

export default Home;
