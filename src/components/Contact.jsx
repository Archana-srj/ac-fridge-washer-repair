import { PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK } from '../data'

export default function Contact() {
  return (
    <section className="section-space contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="eyebrow eyebrow-light">LET'S GET YOUR APPLIANCE CHECKED</span>
              <h2>Need a repair? <span>Get in touch.</span></h2>
              <p>Tell Dharamveer what appliance needs attention. Call directly or send a WhatsApp enquiry.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a href={PHONE_LINK} className="btn btn-light btn-lg rounded-pill px-4"><i className="bi bi-telephone-fill me-2" />Call Now</a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-lg rounded-pill px-4"><i className="bi bi-whatsapp me-2" />WhatsApp</a>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="contact-details">
                <div><i className="bi bi-person-fill" /><span><small>CONTACT PERSON</small><strong>Dharamveer</strong></span></div>
                <div><i className="bi bi-telephone-fill" /><span><small>PHONE NUMBER</small><strong>{PHONE_DISPLAY}</strong></span></div>
                <div><i className="bi bi-geo-alt-fill" /><span><small>ADDRESS</small><strong>B376 Dakshinpuri, New Delhi</strong></span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
