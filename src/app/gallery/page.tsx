const GALLERY_IMAGES = [
  { src: "/assets/interior-shot-6.avif", caption: "Entoto Ridge Residence — Living Pavilion" },
  { src: "/assets/exterior-through-window-6.avif", caption: "Piazza Heritage Hotel — Courtyard View" },
  { src: "/assets/interior-design-16.avif", caption: "Bole Courtyard Office — Timber & Stone" },
  { src: "/assets/template-img-3.avif", caption: "Daylit Gallery Threshold" },
  { src: "/assets/template-img-11.avif", caption: "Custom Walnut & Basalt Kitchen" },
  { src: "/assets/interior-service-30.avif", caption: "Quiet Dining Room Study" },
  { src: "/assets/interior-design-4.avif", caption: "Restored Masonry & Lime Plaster" },
  { src: "/assets/sunlight-interior-1.avif", caption: "Morning Light Study" },
];

export default function GalleryPage() {
  return (
    <div className="px-4 md:px-6 py-16 md:py-24 max-w-[1440px] mx-auto space-y-14">
      <div className="space-y-4 border-b border-black/15 pb-10">
        <span className="mono-badge">
          <span className="w-1.5 h-1.5 rounded-full bg-[#171715]" />
          Archive
        </span>
        <h1 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.0] tracking-[-0.025em]">
          Gallery
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GALLERY_IMAGES.map((item) => (
          <figure key={item.src} className="space-y-2">
            <div className="aspect-[16/10] overflow-hidden bg-[#cfcdc9]">
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <figcaption className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7b7a73]">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

