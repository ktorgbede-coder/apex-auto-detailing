import { useMemo, useState } from 'react';
import { Expand, Info } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CompareSlider from '../components/ui/CompareSlider.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import Photo from '../components/ui/Photo.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import { galleryCategories, galleryItems } from '../data/gallery.js';
import { comparisons } from '../data/content.js';
import { images } from '../data/images.js';
import './Gallery.css';

const labelFor = (id) => galleryCategories.find((c) => c.id === id)?.label ?? id;

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);

  const visible = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        title="Gallery"
        description="See premium detailing work: luxury vehicles, paint correction, ceramic coating and interior detailing, plus before-and-after comparisons."
      />
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            The finish, <em>up close.</em>
          </>
        }
        lead="Luxury vehicles, paint correction, ceramic coating and interiors. Select any image to view it full screen."
        image={images.lamboBlack}
      >
        <p className="note-chip">
          <Info size={14} aria-hidden="true" />
          Representative photography (Unsplash), not actual client vehicles
        </p>
      </PageHero>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <h2 id="work-title" className="visually-hidden">
            Detailing work
          </h2>

          <div className="gallery-toolbar">
            <div className="gallery-filters" role="group" aria-label="Filter gallery by category">
              {galleryCategories.map((c) => {
                const count =
                  c.id === 'all' ? galleryItems.length : galleryItems.filter((i) => i.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className="gallery-filter"
                    aria-pressed={filter === c.id}
                    onClick={() => setFilter(c.id)}
                  >
                    {c.label}
                    <span className="gallery-filter__count" aria-hidden="true">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="label" role="status" aria-live="polite">
              Showing {visible.length} of {galleryItems.length}
            </p>
          </div>

          <ul role="list" className="gallery-grid" key={filter}>
            {visible.map((item, i) => (
              <li
                key={`${item.image.id}-${item.title}`}
                className={`gallery-grid__item ${filter === 'all' && item.span ? `is-${item.span}` : ''}`}
                style={{ '--i': i }}
              >
                <button
                  type="button"
                  className="gallery-card is-zoomable photo-frame"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`View larger: ${item.title}`}
                >
                  <Photo
                    image={item.image}
                    widths={[400, 700, 1000, 1400]}
                    sizes="(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
                  />
                  <span className="gallery-card__caption" aria-hidden="true">
                    <span className="label label--gold">{labelFor(item.category)}</span>
                    <span className="gallery-card__title">{item.title}</span>
                  </span>
                  <span className="gallery-card__expand" aria-hidden="true">
                    <Expand size={16} strokeWidth={1.75} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="ba-gallery-title">
        <div className="container">
          <SectionHeading
            eyebrow="Before & after"
            id="ba-gallery-title"
            title={
              <>
                Transformation, <em>side by side.</em>
              </>
            }
            lead="Drag each handle, or focus it and use the arrow keys. Before states are simulated to illustrate typical results."
          />
          <div className="ba-grid">
            {comparisons.map((c, i) => (
              <Reveal key={c.id} delay={i * 100} className={i === 0 ? 'ba-grid__lead' : ''}>
                <CompareSlider
                  image={c.image}
                  title={`${c.label}: ${c.title}`}
                  variant={c.id === 'interior' ? 'interior' : 'paint'}
                  ratio={i === 0 ? 16 / 9 : 4 / 3}
                  sizes={i === 0 ? '(min-width: 80rem) 1280px, 100vw' : '(min-width: 48rem) 50vw, 100vw'}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BookingCta image={images.rangeRover} />

      <Lightbox
        items={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
        categoryLabel={labelFor}
      />
    </>
  );
}
