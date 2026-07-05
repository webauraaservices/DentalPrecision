function ServicesSection() {
  return (
    <section className="py-40 bg-white" id="services">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-20 reveal-up">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">Core Competencies</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">EVERY DISCIPLINE.<br></br> ONE STANDARD.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {[
            {
              title: 'General Dentistry',
              description: 'Routine care that catches problems early and keeps your natural teeth strong for life. From checkups to fillings, precision starts here.',
              items: ['CLEANINGS', 'FILLINGS', 'EXAMS'],
              style: 'bg-surface-container-lowest',
              delay: '0.1s',
            },
            {
              title: 'Cosmetic Dentistry',
              description: 'Reshape, brighten, and refine your smile using techniques as precise as they are transformative — designed around your facial structure, not a template.',
              items: ['DESIGN', 'VENEERS', 'BONDING'],
              style: 'bg-white/20 backdrop-blur-xl relative overflow-hidden',
              delay: '0.2s',
            },
            {
              title: 'Orthodontics',
              description: 'Modern alignment systems that correct bite and spacing with mathematical precision, minimizing treatment time without compromising results.',
              items: ['INVISALIGN', 'BRACES', 'RETAINERS'],
              style: 'bg-surface-container-lowest',
              delay: '0.3s',
            },
            {
              title: 'Oral Surgery',
              description: 'From extractions to bone grafting, every procedure is planned with digital precision and executed with a focus on long-term structural integrity.',
              items: ['IMPLANTS', 'EXTRACTIONS', 'GRAFTING'],
              style: 'bg-white/20 backdrop-blur-xl relative overflow-hidden',
              delay: '0.4s',
            },
          ].map((service) => (
            <div
              key={service.title}
              className={`gap-6 p-10 border border-secondary-fixed-dim reveal-up rounded-2xl flex flex-col justify-between min-h-[360px] ${service.style}`}
              style={{ transitionDelay: service.delay }}
            >
              <div>
                <h3 className="font-headline-md text-headline-md mb-4">{service.title}</h3>
                <p className="font-body-md text-body-md text-secondary">{service.description}</p>
              </div>
              <ul className="cardtags font-label-caps text-[10px] space-y-2 opacity-60">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
