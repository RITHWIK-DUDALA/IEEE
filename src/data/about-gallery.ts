export type GallerySlide = {
  id: string;
  src?: string;
  alt: string;
  caption?: string;
  tag?: string;
};

// Add your photos under `public/gallery/` and set `src` (e.g. "/gallery/photo-1.jpg")
export const aboutGallerySlides: GallerySlide[] = [
  {
    id: "slide-1",
    alt: "IEEE CS Community & Collaboration",
    tag: "01 • COMMUNITY",
    caption: "Students collaborating across workshops and technical sessions",
  },
  {
    id: "slide-2",
    alt: "Hands-on Technical Workshops",
    tag: "02 • WORKSHOPS",
    caption: "Building practical software, AI, and engineering skills together",
  },
  {
    id: "slide-3",
    alt: "Hackathons & Innovation",
    tag: "03 • HACKATHONS",
    caption: "Turning ideas into working prototypes under pressure",
  },
  {
    id: "slide-4",
    alt: "IEEE Computer Society Moments",
    tag: "04 • MEMORIES",
    caption: "Behind the scenes with our student branch & chapters",
  },
];
