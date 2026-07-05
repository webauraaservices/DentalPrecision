import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import formatQuote from '../../assets/quote.png'
import rightArrow from '../../assets/chevron.png'
import leftArrow from '../../assets/left-chevron.png'

const reviews = [
  {
    quote: "Life-changing results. The architectural approach to my veneers was unlike anything I've seen.",
    name: 'MARCUS VANE',
    role: 'DESIGN DIRECTOR',
  },
  {
    quote: "The most professional clinic I've visited. The technology is state-of-the-art and the staff is elite.",
    name: 'ELENA ROSSI',
    role: 'SURGEON',
  },
  {
    quote: "Clinical rigor paired with high-end comfort. Every detail of the process was meticulously planned.",
    name: 'JULIAN CHOI',
    role: 'ARCHITECT',
  },
  {
    quote: "Life-changing results. The architectural approach to my veneers was unlike anything I've seen.",
    name: 'MARCUS VANE',
    role: 'DESIGN DIRECTOR',
  },
  {
    quote: "The most professional clinic I've visited. The technology is state-of-the-art and the staff is elite.",
    name: 'ELENA ROSSI',
    role: 'SURGEON',
  },
  {
    quote: "Clinical rigor paired with high-end comfort. Every detail of the process was meticulously planned.",
    name: 'JULIAN CHOI',
    role: 'ARCHITECT',
  },
]

function ReviewsSection() {
  const swiperRef = useRef(null)

  return (
    <section className="reviews py-40 bg-white" id="reviews">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 reveal-up">
          <div className="max-w-2xl">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">Patient Perspectives</span>
            <h2 className="font-headline-lg text-headline-lg text-primary">RESTORING CONFIDENCE</h2>
          </div>
          <div className="hidden md:flex gap-4">
            <button
              className="w-12 h-12 border border-secondary-fixed-dim rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <span className="material-symbols-outlined">
                <img src={leftArrow} alt="left Arrow" className="arrow left" />
              </span>
            </button>
            <button
              className="w-12 h-12 border border-secondary-fixed-dim rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <span className="material-symbols-outlined">
                <img src={rightArrow} alt="right Arrow" className="arrow right" />
              </span>
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden reveal-up">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ el: '#carousel-dots', clickable: true, bulletClass: 'swiper-dot', bulletActiveClass: 'swiper-dot-active' }}
            loop={true}
          >
            {reviews.map((review, i) => {
              const isPrimary = i % 2 === 1
              return (
                <SwiperSlide key={i}>
                  <div
                    className={`p-12 border border-secondary-fixed-dim rounded-2xl h-full flex flex-col justify-between ${
                      isPrimary ? 'bg-primary text-white' : 'bg-surface text-primary'
                    }`}
                  >
                    <div>
                      <span className={`material-symbols-outlined text-4xl ${isPrimary ? 'text-white/40' : 'text-primary'} mb-8`}>
                        <img src={formatQuote} alt="Quote icon" className="quoteIcon" />
                      </span>
                      <p className={`font-body-lg text-body-lg mb-8 italic ${isPrimary ? 'text-white' : 'text-primary'}`}>
                        {review.quote}
                      </p>
                    </div>
                    <div className="flex flex-col">
                      <span className={`font-label-caps text-label-caps ${isPrimary ? 'text-white' : 'text-primary'}`}>
                        {review.name}
                      </span>
                      <span className={`text-xs uppercase tracking-tighter ${isPrimary ? 'text-white/60' : 'text-secondary'}`}>
                        {review.role}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>

        <div className="carousel-dots flex justify-center gap-2 mt-12" id="carousel-dots"></div>
      </div>
    </section>
  )
}

export default ReviewsSection