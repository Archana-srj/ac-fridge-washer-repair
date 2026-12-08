import { PHONE_LINK, WHATSAPP_LINK } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <a className="navbar-brand brand-lockup footer-brand" href="#home">
              <span className="brand-mark"><i className="bi bi-tools" /></span>
              <span>Dharamveer<small>HOME APPLIANCE REPAIR</small></span>
            </a>
            <p className="footer-description">AC, refrigerator and washing machine service and repair enquiries in Dakshinpuri and nearby areas, New Delhi.</p>
          </div>
          <div className="col-6 col-lg-3">
            <h4>Quick Links</h4>
            <a href="#home">Home</a><a href="#services">Our Services</a><a href="#about">About</a><a href="#contact">Contact</a>
          </div>
          <div className="col-6 col-lg-4">
            <h4>Get in Touch</h4>
            <a href={PHONE_LINK}><i className="bi bi-telephone me-2" />9871736986</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><i className="bi bi-whatsapp me-2" />WhatsApp Enquiry</a>
            <p className="footer-address"><i className="bi bi-geo-alt me-2" />B376 Dakshinpuri, New Delhi</p>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Dharamveer. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  )
}
