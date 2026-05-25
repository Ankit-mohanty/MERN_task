const Footer = () => {
  return (
    <footer className="footer py-4">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        <p className="mb-0">Task 3: Advanced CSS Styling and Responsive Design</p>
        <div className="social-links">
          <a href="#home" aria-label="Back to home"><i className="bi bi-house"></i></a>
          <a href="#features" aria-label="View features"><i className="bi bi-stars"></i></a>
          <a href="#contact" aria-label="Contact"><i className="bi bi-envelope"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
