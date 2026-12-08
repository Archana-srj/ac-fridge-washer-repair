import { PHONE_LINK, WHATSAPP_LINK } from '../data'

export default function Header() {
  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand brand-lockup" href="#home" aria-label="Dharamveer home">
            <span className="brand-mark"><i className="bi bi-tools" /></span>
            <span>Dharamveer<small>HOME APPLIANCE REPAIR</small></span>
          </a>
          <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <i className="bi bi-list fs-2 text-dark" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav mx-auto align-items-lg-center">
              <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#areas">Service Areas</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
            <div className="header-actions d-flex gap-2">
              <a className="btn btn-outline-primary rounded-pill px-3" href={PHONE_LINK}><i className="bi bi-telephone me-2" />Call Now</a>
              <a className="btn btn-primary rounded-pill px-3" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><i className="bi bi-whatsapp me-2" />WhatsApp</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
