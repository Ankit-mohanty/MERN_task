import { useEffect } from "react";

const Navbar = () => {
  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add("nav-scrolled");
      } else {
        navbar.classList.remove("nav-scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#home", icon: "bi-house-door", label: "Home" },
    { href: "#features", icon: "bi-stars", label: "Features" },
    { href: "#showcase", icon: "bi-window-sidebar", label: "Showcase" },
    { href: "#contact", icon: "bi-chat-dots", label: "Contact" },
  ];

  const handleNavClick = (event, href) => {
    event.preventDefault();

    const target = document.querySelector(href);
    const navbar = document.querySelector(".navbar");

    if (!target) return;

    const navHeight = navbar?.offsetHeight ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });

    window.history.pushState(null, "", href);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top custom-nav transition-all">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#home" onClick={(event) => handleNavClick(event, "#home")}>
          <span className="brand-mark" aria-hidden="true">
            <img src="/favicon.svg" alt="" />
          </span>
          <span className="fw-bold">CosmicTech</span>
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-3">
            {navItems.map((item) => (
              <li className="nav-item" key={item.href}>
                <a className="nav-link d-inline-flex align-items-center gap-2" href={item.href} onClick={(event) => handleNavClick(event, item.href)}>
                  <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
