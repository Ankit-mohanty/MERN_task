const Hero = () => {
  return (
    <section id="home" className="hero-section position-relative overflow-hidden">
      <div className="hero-grid"></div>

      <div className="container position-relative">
        <div className="row align-items-center min-vh-100 g-5 py-5">
          <div className="col-lg-6 hero-content">
            <span className="badge rounded-pill bg-glass mb-3">React 19 + Bootstrap</span>
            <h1 className="display-3 fw-bold mb-4">
              Advanced CSS styling with responsive design.
            </h1>
            <p className="lead mb-5">
              A polished landing page with layered sections, transitions,
              animations, cards, forms, and mobile-first Bootstrap grids.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <a href="#features" className="btn btn-brand rounded-pill px-4 py-2">
                <i className="bi bi-stars me-2"></i>
                Explore UI
              </a>
              <a href="#contact" className="btn btn-outline-light rounded-pill px-4 py-2">
                <i className="bi bi-send me-2"></i>
                Contact
              </a>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="dashboard-preview">
              <div className="preview-topbar">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="preview-body">
                <div className="metric-card metric-card-main">
                  <i className="bi bi-phone"></i>
                  <div>
                    <strong>100%</strong>
                    <small>Responsive</small>
                  </div>
                </div>
                <div className="metric-card">
                  <i className="bi bi-lightning-charge"></i>
                  <div>
                    <strong>Fast</strong>
                    <small>Vite build</small>
                  </div>
                </div>
                <div className="chart-bars">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
