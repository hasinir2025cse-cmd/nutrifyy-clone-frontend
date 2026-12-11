import { useState } from 'react'
import './Accordion.css'

function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <article className={`accordion-item ${openIndex === index ? 'is-open' : ''}`} key={item.question}>
          <button
            className="accordion-question"
            type="button"
            aria-expanded={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            <span>{item.question}</span>
            <span className="accordion-symbol">{openIndex === index ? '−' : '+'}</span>
          </button>
          {openIndex === index && <p className="accordion-answer">{item.answer}</p>}
        </article>
      ))}
    </div>
  )
}

export default Accordion
