import { services, WHATSAPP_LINK } from '../data'

export default function Services() {
  return (
    <section className="section-space bg-white" id="services">
      <div className="container">
        <div className="section-heading text-center mx-auto">
          <span className="eyebrow">WHAT WE CAN HELP WITH</span>
          <h2>Home appliance repair <span>services</span></h2>
          <p>One point of contact for service and repair support for essential home appliances.</p>
        </div>
        <div className="row g-4 mt-3">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={service.title}>
              <article className="service-card h-100">
                <div className="service-icon"><i className={`bi ${service.icon}`} /></div>
                <span className="service-number">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-list">
                  {service.items.map(item => <li key={item}><i className="bi bi-check2" />{item}</li>)}
                </ul>
                <a href={`${WHATSAPP_LINK}&service=${encodeURIComponent(service.title)}`} target="_blank" rel="noreferrer" className="service-link">Enquire about this service <i className="bi bi-arrow-up-right" /></a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
