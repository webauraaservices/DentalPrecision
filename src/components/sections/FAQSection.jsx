import downArrrow from '../../assets/arrow-down.png'

function FAQSection() {
  const faqs = [
    {
      question: 'How long do implants last?',
      answer:
        'With proper care, dental implants can last 15–25 years or longer — many patients keep them for life. The titanium post fuses with your jawbone, creating a stable foundation.',
      delay: '0.1s',
    },
    {
      question: 'Is the procedure painful?',
      answer:
        'No. We use digital anesthesia delivery systems that monitor pressure and flow in real time, keeping discomfort minimal throughout. Most patients report only mild pressure.',
      delay: '0.2s',
    },
    
    {
      question: 'Do you accept insurance?',
      answer:
        'Yes, we work with most major PPO plans. Our front desk verifies your benefits before treatment and walks you through any out-of-pocket costs upfront.',
      delay: '0.3s',
    },
    {
      question: 'What financing options are available?',
      answer:
        'We offer flexible monthly payment plans through third-party providers, plus in-house financing for larger procedures like implants or full-mouth restorations.',
      delay: '0.3s',
    },
    
    {
      question: 'How often should I visit for checkups?',
      answer:
        'Every 6 months for most patients. If you have gum disease, implants, or orthodontic work in progress, we may recommend more frequent visits.',
      delay: '0.3s',
    },
    {
      question: 'Can I book a consultation before committing to treatment?',
      answer:
        'Absolutely. Every new treatment plan starts with a no-obligation consultation, including a digital 3D scan, so you know exactly what to expect.',
      delay: '0.3s',
    },
  ]

  return (
    <section className="py-40 bg-surface-container-low" id="faq">
      <div className="px-margin-desktop max-w-4xl mx-auto">
        <div className="mb-20 text-center reveal-up">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">Patient Resources</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">QUESTIONS, ANSWERED</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-white border border-secondary-fixed-dim rounded-2xl overflow-hidden reveal-up"
              style={{ transitionDelay: faq.delay }}
            >
              <summary className="flex justify-between items-center p-8 cursor-pointer list-none">
                <h3 className="font-headline-md text-headline-md text-primary">{faq.question}</h3>
                <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180"><img src={downArrrow} alt="right Arrow" className="arrow right" /></span>
              </summary>
              <div className="px-8 pb-8">
                <p className="font-body-md text-body-md text-secondary">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
