import callIcon from '../../assets/phone-call.png'
import pinIcon from '../../assets/pin.png'


function ContactSection() {
  return (
    <section className="contact py-40 bg-white" id="contact">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="col-span-full md:col-span-6 reveal-up">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-8">READY FOR<br />PRECISION?</h2>
            <p className="font-body-lg text-body-lg text-secondary mb-12 max-w-md">
              Schedule a consultation with our clinical team and experience the next generation of oral architecture."
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined"><img src={callIcon} alt="call" className="icon" /></span>
                </div>
                <span className="font-headline-md text-headline-md">+1 (800) 4545 878</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined"><img src={pinIcon} alt="location" className="icon" /></span>
                </div>
                <span className="font-headline-md text-headline-md">MANHATTAN CLINIC, NY</span>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-6 reveal-up" style={{ transitionDelay: '0.2s' }}>
            <div className="bg-surface p-12 border border-secondary-fixed-dim rounded-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-primary">FULL NAME</label>
                    <input className="w-full bg-white border border-secondary-fixed-dim p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-primary">EMAIL ADDRESS</label>
                    <input className="w-full bg-white border border-secondary-fixed-dim p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20" type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-primary">SERVICE OF INTEREST</label>
                  <select className="w-full bg-white border border-secondary-fixed-dim p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <option>Smile Gallery / Veneers</option>
                    <option>Implant Dentistry</option>
                    <option>Orthodontics</option>
                    <option>Oral Surgery</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-primary">MESSAGE</label>
                  <textarea className="w-full bg-white border border-secondary-fixed-dim p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20" rows="4" />
                </div>
                <button className="w-full bg-primary text-on-primary py-6 rounded-full font-label-caps text-label-caps uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300" type="button">
                  SCHEDULE CONSULTATION
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
