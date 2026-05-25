const Features = () => {
  const features = [
    {
      icon: "bi-phone-vibrate",
      title: "Fully Responsive",
      text: "Bootstrap grid columns adapt cleanly across mobile, tablet, and desktop screens.",
    },
    {
      icon: "bi-magic",
      title: "Animated UI",
      text: "Hover transitions, entrance animation, moving highlights, and smooth interactions.",
    },
    {
      icon: "bi-layers",
      title: "Modern Styling",
      text: "Glass panels, shadows, gradients, custom buttons, and layered visual sections.",
    },
  ];

  return (
    <section id="features" className="section section-light">
      <div className="container">
        <div className="section-heading text-center mx-auto reveal">
          <span className="eyebrow">Advanced CSS</span>
          <h2>Responsive sections built with Bootstrap</h2>
          <p>
            The layout uses reusable spacing, cards, transitions, and mobile-first
            behavior for a professional single-page interface.
          </p>
        </div>

        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-md-6 col-lg-4" key={feature.title}>
              <div className="feature-card h-100 reveal reveal-stagger" style={{ "--reveal-delay": `${index * 0.12}s` }}>
                <div className="feature-icon">
                  <i className={`bi ${feature.icon}`}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
