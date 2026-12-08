const steps = [
  { n: '01', icon: 'bi-telephone', title: 'Get in touch', text: 'Call or send a WhatsApp message describing the appliance issue.' },
  { n: '02', icon: 'bi-chat-square-text', title: 'Discuss the issue', text: 'Share the appliance type and problem so the service can be discussed.' },
  { n: '03', icon: 'bi-house-check', title: 'Arrange a visit', text: 'Confirm the service details and arrange a suitable home visit.' },
]

export default function Process() {
  return (
    <section className="section-space process-section">
      <div className="container">
        <div className="section-heading text-center mx-auto">
          <span className="eyebrow">SIMPLE BOOKING</span>
          <h2>How to get <span>started</span></h2>
          <p>Getting in touch about an appliance issue is straightforward.</p>
        </div>
        <div className="row g-4 mt-3">
          {steps.map(step => (
            <div className="col-md-4" key={step.n}>
              <div className="process-card h-100">
                <div className="process-top"><span>{step.n}</span><i className={`bi ${step.icon}`} /></div>
                <h3>{step.title}</h3><p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
