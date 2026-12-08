import { useState } from 'react'

const questions = [
  { q: 'Which appliances can I contact you for?', a: 'You can contact Dharamveer for AC, refrigerator and washing machine service and repair enquiries.' },
  { q: 'Do you provide home service in Dakshinpuri?', a: 'The service is based at B376 Dakshinpuri, New Delhi. Contact Dharamveer to confirm availability at your address.' },
  { q: 'How can I book a service?', a: 'Call 9871736986 or send a WhatsApp message with your appliance type, issue and location.' },
  { q: 'Can I know the repair cost before booking?', a: 'Share the appliance details and issue directly with Dharamveer to discuss inspection and applicable charges.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section-space bg-white">
      <div className="container">
        <div className="section-heading text-center mx-auto">
          <span className="eyebrow">NEED TO KNOW</span>
          <h2>Frequently asked <span>questions</span></h2>
        </div>
        <div className="faq-list mx-auto mt-4">
          {questions.map((item, i) => (
            <div className={`faq-item ${open === i ? 'active' : ''}`} key={item.q}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{item.q}</span><i className={`bi ${open === i ? 'bi-dash-lg' : 'bi-plus-lg'}`} />
              </button>
              {open === i && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
