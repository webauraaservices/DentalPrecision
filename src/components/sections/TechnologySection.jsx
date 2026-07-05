import icon1 from '../../assets/box-3-fill.svg';
import icon2 from '../../assets/shining-2-fill.svg';
import icon3 from '../../assets/medicine-bottle-line.svg';


function TechnologySection() {
  const cards = [
    {
      title: 'Digital 3D Imaging',
      icon: icon1,
      copy: 'Sub-millimeter accuracy through CBCT scanning for fully predictable outcomes.',
      delay: '0.1s',
    },
    {
      title: 'Laser Technology',
      icon: icon2,
      copy: 'Minimally invasive treatment with high-precision Erbium lasers.',
      delay: '0.2s',
    },
    {
      title: 'Painless Anesthesia',
      icon: icon3,
      copy: 'Smart delivery systems that monitor comfort throughout every procedure.',
      delay: '0.3s',
    },
  ]

  return (
    <section className="techsec py-40 bg-surface overflow-hidden" id="tech">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-20 text-center reveal-up">
          <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">Precision Engineering</span>
          <h2 className="font-headline-lg text-headline-lg text-primary">CLINICAL EXCELLENCE</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {cards.map((card) => (
            <div
              key={card.title}
              className="reveal-up border border-secondary-fixed-dim bg-white p-12 flex flex-col items-center text-center rounded-2xl group hover:bg-primary hover:text-white transition-all duration-500"
              style={{ transitionDelay: card.delay }}
            >
              <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined text-4xl group-hover:text-white"><img src={card.icon} alt={card.title} className="w-full h-full" /></span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">{card.title}</h3>
              <p className="font-body-md text-body-md text-secondary group-hover:text-white/70">{card.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechnologySection
