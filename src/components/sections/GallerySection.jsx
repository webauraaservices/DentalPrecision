import { useState, useEffect } from "react";
import GallerySlider from "./GallerySlider";
import img01 from '../../assets/img01.jpg';
import img02 from '../../assets/img02.jpg';
import img03 from '../../assets/img03.jpg';
import img04 from '../../assets/img04.jpg';
import img05 from '../../assets/img05.jpg';
import img06 from '../../assets/img06.jpg';
import img07 from '../../assets/img07.jpg';
import img08 from '../../assets/img08.jpg';

function GallerySection() {
  return (
    <section className="py-40 bg-surface" id="gallery">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="col-span-full md:col-span-6 h-[400px] bg-white border border-secondary-fixed-dim p-12 flex flex-col justify-between reveal-up rounded-2xl">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
              Visual Portfolio
            </span>
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
                SMILE
                <br />
                GALLERY
              </h2>
              <p className="font-body-md text-body-md text-secondary">
                Real patients. Real transformations. See what precision
                dentistry looks like.
              </p>
            </div>
          </div>
          <div
            className="col-span-full md:col-span-6 h-[400px] mask-container border border-secondary-fixed-dim reveal-up rounded-2xl"
            style={{ transitionDelay: "0.1s" }}
          >
            <GallerySlider
              images={[
                img01,
                img02,
                img03,
                img04,
                img05,
                img06,
                img07,
                img08,
              ]}
            />
            <div className="absolute inset-0 bg-primary/20 transition-all hover:bg-transparent duration-500 flex items-center justify-center group cursor-pointer">

            </div>
          </div>
          <div className="col-span-full grid grid-cols-2 md:grid-cols-4 gap-gutter mt-gutter">
            {[
              { label: "Veneers", description: "Custom-crafted for a flawless finish", delay: "0.2s" },
              { label: "Crowns", description: "Strength that looks natural", delay: "0.3s" },
              { label: "Whitening",description: "Brighter in one visit", delay: "0.4s" },
              { label: "Orthodontics",description: "Alignment, engineered", delay: "0.5s" },
            ].map((item, index) => (
              <div
                key={item.label}
                className="bg-white p-8 border border-secondary-fixed-dim reveal-up hover:bg-black hover:text-white transition-all duration-500 cursor-pointer group rounded-xl"
                style={{ transitionDelay: item.delay }}
              >
                <span className="font-label-caps text-label-caps text-secondary group-hover:text-white/60 mb-8 block">
                  0{index + 1}
                </span>
                <h3 className="font-headline-md text-headline-md mb-2">
                  {item.label}
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
