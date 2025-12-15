import "./App.css";
import heroImage from "./assets/Image Container.svg";



const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h1>
            Get <span>insights</span> that help your business grow.
          </h1>

          <p>
          Discover the benefits of data analytics and make <br /> better decisions 
          regarding revenue, customer <br /> experience, and overall efficiency.
          </p>

          <div className="stats">
            <div>
              <h2>10k+</h2>
              <span>COMPANIES</span>
            </div>
            <div>
              <h2>314</h2>
              <span>TEMPLATES</span>
            </div>
            <div>
              <h2>12M+</h2>
              <span>QUERIES</span>
            </div>
          </div>
        </div>
        
        <div className="Image-Container">
          <img src={heroImage} alt="Business meeting" />
          <div className="overlay"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
