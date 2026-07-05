import heroImage from "../../assets/benyamin-bohlouli-e7MJLM5VGjY-unsplash.webp";
import arrowforward from "../../assets/right-arrow.png";
import bluricon from "../../assets/blur.png";
import verifiedicon from "../../assets/verify.png";

function HeroSection() {
  return (
    <section
      className="relative min-h-screen pt-32 pb-20 flex flex-col gap-unit overflow-hidden"
      id="hero"
    >
      <div
        className="mask-image z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      />
      <div className="relative z-10 px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter max-w-container-max mx-auto w-full flex-grow h-full">
        <div className="col-span-full grid grid-cols-1 md:grid-cols-3 gap-gutter h-24 mb-gutter">
          {[
            { label: "Advanced Dentistry", icon: arrowforward, delay: "2.1s" },
            { label: "Elite Precision", icon: bluricon, delay: "2.2s" },
            { label: "Modern Esthetics", icon: verifiedicon, delay: "2.3s" },
          ].map((item) => (
            <div
              key={item.label}
              className="reveal-up border border-secondary-fixed-dim bg-white/20 backdrop-blur-md p-6 flex justify-between items-center"
              style={{ transitionDelay: item.delay }}
            >
              <span className="font-label-caps text-label-caps text-primary uppercase">
                {item.label}
              </span>
              <span className="material-symbols-outlined text-primary">
                <img src={item.icon} alt="arrow" className="w-5 h-5" />
              </span>
            </div>
          ))}
        </div>

        <div
          className="backdrop-blur-md col-span-full md:col-span-8 md:col-start-1 h-[614px] mask-container reveal-up border border-secondary-fixed-dim flex flex-col justify-end p-12 overflow-hidden rounded-2xl"
          style={{ transitionDelay: "2.4s" }}
        >
          <div className="absolute inset-0 bg-white/10" />
          <div className="relative z-20 max-w-xl">
            <h1 className="font-display-xl text-display-xl text-primary mb-6">
              PRECISION IN EVERY DETAIL
            </h1>
            <p className="font-body-lg text-body-lg text-primary max-w-md opacity-80">
              Restoring clinical excellence through architectural precision. Experience health as a form of art.
            </p>
            <div className="mt-10 flex gap-4">
              <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-caps text-label-caps uppercase tracking-widest hover:scale-105 transition-all">
                See Our Approach
              </button>
            </div>
          </div>
        </div>

        <div
          className="hidden md:flex md:col-span-4 h-[614px] bg-surface-container-highest/30 backdrop-blur-md border border-secondary-fixed-dim p-12 flex-col justify-between reveal-up rounded-2xl"
          style={{ transitionDelay: "2.5s" }}
        >
          <span className="font-label-caps text-label-caps uppercase text-secondary">
            Est. 2024
          </span>
          <div className="space-y-4">
            <p className="font-headline-md text-headline-md leading-tight text-primary">
              Precision is the heartbeat of our practice.
            </p>
            <div className="h-1 w-12 bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
