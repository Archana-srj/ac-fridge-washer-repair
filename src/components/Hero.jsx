import poster from '../assets/technician-poster.jpeg'
import { PHONE_LINK, WHATSAPP_LINK } from '../data'

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> LOCAL HOME APPLIANCE SERVICE</span>
              <h1 className="tw-font-sans tw-font-extrabold tw-tracking-tight">Appliance problems? <span>We can help.</span></h1>
              <p className="hero-lead">AC, refrigerator and washing machine repair service at your doorstep in Dakshinpuri and nearby areas.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a href={PHONE_LINK} className="btn btn-primary btn-lg rounded-pill px-4"><i className="bi bi-telephone-fill me-2" />Call 9871736986</a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn btn-light btn-lg rounded-pill px-4 border"><i className="bi bi-whatsapp me-2 text-success" />Book on WhatsApp</a>
              </div>
              <div className="hero-points mt-4">
                <span><i className="bi bi-check-circle-fill" /> Home service</span>
                <span><i className="bi bi-check-circle-fill" /> Three appliance categories</span>
              </div>
              <div className="hero-location mt-4"><i className="bi bi-geo-alt-fill me-2" />B376 Dakshinpuri, New Delhi</div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-image-wrap">
              <div className="hero-image-glow" />
              <img src={poster} alt="Dharamveer home appliance repair service poster showing AC, refrigerator and washing machine services" className="hero-poster" />
              <div className="image-caption"><span className="caption-icon"><i className="bi bi-house-check" /></span><span><strong>Service at your doorstep</strong><small>Dakshinpuri & nearby areas</small></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
