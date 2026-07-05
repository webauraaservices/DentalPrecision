import dentistImage from '../../assets/dentist-his-assistant-working-with-dental-microscope_329181-20775.jpg';

function ImplantologySection() {
  return (
    <section className="py-40 bg-primary-container text-on-primary" id="implantology">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-stretch">
          <div className="col-span-full md:col-span-6 flex flex-col gap-gutter">
            <div className="bg-white p-12 border border-secondary-fixed-dim reveal-up rounded-2xl">
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest mb-6 block">Specialized Care</span>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6">IMPLANT<br />DENTISTRY</h2>
              <p className="font-body-lg text-body-lg text-secondary">A permanent solution for missing teeth, restoring both function and architectural form to your facial structure.</p>
            </div>
            <div className="grid grid-cols-2 gap-gutter reveal-up" style={{ transitionDelay: '0.1s' }}>
              <div
                className="aspect-square bg-cover bg-center overflow-hidden border border-secondary-fixed-dim rounded-2xl"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCx2VHLmh7oK0ESBw5D0y5ksHzGGWrC9SMjNs_-UbNP_Q0srsUsR3WFv1XeiAKkChriCPD4IT0gjIbFEvINvAtw3abcBU9qyy_1agABi787ocGpYqrt21iF7-qLB_sIShWyyawvmtqvJF3YKbBziXQiM3NkSR_VPQ_gbfAtxbqvJD5DYF5t56i_BqeE3yoBfdiFzRQ3rRmYWzlMRKLk7AHy8Nc5SexfGLDFhVFLVQuhtGE-PrJRAVLx')",
                }}
              />
              <div
                className="aspect-square bg-cover bg-center overflow-hidden border border-secondary-fixed-dim rounded-2xl"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAx32C6zPuX0lTGIXERsLdpy_p1lnYUvwWEkDmle-iqCisXbQv1P2qYJWxSwqemw2yJURLo0d8VA5LQb9GI8OEAN-mVFz4kLJdwegAHz9hR0ICudrgoy_U5M-rBOnlijIp5zACZXQsQk8-rO9r1xdvk5lWOgy5KyC2hPgftXiSYhM_vGHuea1VVPLX9h4oiNYiAnXWSsxMQ5rKvgh7zSzx_zz7zE3hSownuwBnSPn1s9xgkK8ndgMIG')",
                }}
              />
            </div>
            <div className="bg-secondary-fixed p-12 flex flex-col justify-between items-start gap-8 reveal-up rounded-2xl" style={{ transitionDelay: '0.2s' }}>
              <h3 className="font-headline-md text-headline-md text-primary">Schedule a surgical consultation.</h3>
              <button className="border-2 border-primary text-primary px-10 py-4 rounded-full font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                Talk to a Specialist
              </button>
            </div>
          </div>
          <div className="col-span-full md:col-span-6 relative group overflow-hidden border border-secondary-fixed-dim reveal-up rounded-2xl" style={{ transitionDelay: '0.3s' }}>
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{
                backgroundImage:
                  `url('${dentistImage}')`,
              }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute top-12 left-12 right-12 flex flex-col gap-4">
              <div className="bg-white p-8 border border-secondary-fixed-dim reveal-up rounded-xl" style={{ transitionDelay: '0.5s' }}>
                <h4 className="font-label-caps text-label-caps text-primary uppercase mb-2">The Process</h4>
                <p className="font-body-md text-body-md text-secondary">
                  A multi-stage journey combining digital planning, surgical placement, and artistic restoration.
                </p>
              </div>
              <div className="glass-panel p-8 border border-white/20 reveal-up rounded-xl" style={{ transitionDelay: '0.6s' }}>
                <h4 className="font-label-caps text-label-caps text-primary uppercase mb-2">Aftercare Excellence</h4>
                <p className="font-body-md text-body-md text-secondary">
                  Comprehensive follow-up protocols to ensure lifelong structural integrity of your oral foundation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ImplantologySection
