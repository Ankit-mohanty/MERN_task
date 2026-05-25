const Showcase = () => {
  const items = [
    "Mobile-first layout",
    "Bootstrap spacing utilities",
    "CSS keyframe animation",
    "Hover transitions",
  ];

  return (
    <section id="showcase" className="section section-dark">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="showcase-frame reveal reveal-left">
              <div className="showcase-card card-one">
                <i className="bi bi-grid-1x2"></i>
                <span>Layout</span>
              </div>
              <div className="showcase-card card-two">
                <i className="bi bi-palette"></i>
                <span>Style</span>
              </div>
              <div className="showcase-card card-three">
                <i className="bi bi-speedometer2"></i>
                <span>Motion</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6 reveal reveal-right">
            <span className="eyebrow text-info">Showcase</span>
            <h2 className="text-white">Multiple sections with depth and movement</h2>
            <p className="showcase-copy">
              This section demonstrates layered positioning, animated floating
              cards, backdrop blur, responsive columns, and clean visual hierarchy.
            </p>

            <div className="row g-3 mt-3">
              {items.map((item, index) => (
                <div className="col-sm-6" key={item}>
                  <div className="check-item reveal reveal-stagger" style={{ "--reveal-delay": `${index * 0.1}s` }}>
                    <i className="bi bi-check2-circle"></i>
                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
