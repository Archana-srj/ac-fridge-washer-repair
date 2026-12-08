import { PHONE_LINK } from '../data'

export default function About() {
  return (
    <section className="section-space about-section" id="about">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="about-visual">
              <div className="about-icon-grid">
                <div><i className="bi bi-snow" /><span>Air conditioning</span></div>
                <div><i className="bi bi-box-seam" /><span>Refrigerators</span></div>
                <div><i className="bi bi-water" /><span>Washing machines</span></div>
                <div><i className="bi bi-house" /><span>Home service</span></div>
              </div>
              <div className="about-visual-note"><i className="bi bi-geo-alt-fill" /> Serving Dakshinpuri, New Delhi</div>
            </div>
          </div>
          <div className="col-lg-7">
            <span className="eyebrow">A LOCAL SERVICE YOU CAN CONTACT</span>
            <h2 className="section-title">Meet <span>Dharamveer</span></h2>
            <p className="about-copy">Need help with an AC, refrigerator or washing machine? Contact Dharamveer to discuss your appliance issue and arrange service at your home.</p>
            <p className="text-muted">The service is based at B376 Dakshinpuri, New Delhi, and covers Dakshinpuri and nearby areas.</p>
            <div className="about-checks">
              <div><i className="bi bi-check-circle-fill" /> Direct contact with the technician</div>
              <div><i className="bi bi-check-circle-fill" /> Service for three major home appliances</div>
              <div><i className="bi bi-check-circle-fill" /> Enquiry by phone or WhatsApp</div>
            </div>
            <a href={PHONE_LINK} className="btn btn-primary rounded-pill px-4 mt-4">Talk to Dharamveer <i className="bi bi-arrow-right ms-2" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
