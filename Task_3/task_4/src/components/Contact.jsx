const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted");
  };

  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5 reveal reveal-left">
            <span className="eyebrow">Contact Form</span>
            <h2>Ready for a polished responsive UI?</h2>
            <p className="section-copy">
              This form uses Bootstrap controls with custom focus states and a
              responsive two-column layout that stacks neatly on small screens.
            </p>
          </div>

          <div className="col-lg-7">
            <form onSubmit={handleSubmit} className="contact-panel row g-3 reveal reveal-right">
              <div className="col-md-6">
                <label className="form-label" htmlFor="name">Name</label>
                <input id="name" className="form-control" placeholder="Your name" />
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="email">Email</label>
                <input id="email" className="form-control" type="email" placeholder="you@example.com" />
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea id="message" className="form-control" rows="5" placeholder="Tell us about your project" />
              </div>

              <div className="col-12">
                <button className="btn btn-brand rounded-pill px-4 py-2">
                  <i className="bi bi-envelope-paper me-2"></i>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
