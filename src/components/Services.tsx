import * as React from 'react';
import { services } from '../content/site';
import { Reveal, SplitText, finePointer, reduced } from '../lib/motion';
import { DiagonalArrow } from './Marks';

/**
 * One row of the services list. On a mouse the row drags a thumbnail of the work
 * along with the pointer, which is the whole interaction: read the line, see the piece.
 */
function ServiceRow({ service, index }: { service: (typeof services)[number]; index: number }) {
  const row = React.useRef<HTMLDivElement | null>(null);
  const thumb = React.useRef<HTMLSpanElement | null>(null);

  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = row.current;
    const image = thumb.current;
    if (!node || !image || !finePointer() || reduced()) return;
    const box = node.getBoundingClientRect();
    image.style.transform = `translate3d(${event.clientX - box.left - 110}px, ${event.clientY - box.top - 130}px, 0) scale(1)`;
    image.style.opacity = '1';
  };

  const leave = () => {
    if (thumb.current) thumb.current.style.opacity = '0';
  };

  return (
    <div className="service" ref={row} onMouseMove={move} onMouseLeave={leave} data-cursor="Service">
      <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
      <span className="service-text">
        <span className="service-name">{service.name}</span>
        <span className="service-detail">{service.detail}</span>
      </span>
      <span className="service-arrow" aria-hidden="true">
        <DiagonalArrow size={18} />
      </span>
      <span className="service-thumb" ref={thumb} aria-hidden="true">
        <img src={service.sample} alt="" loading="lazy" />
      </span>
    </div>
  );
}

export function Services() {
  return (
    <section className="band band--cream" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-num">04</span>
            <span className="eyebrow-dash" />
            <span>Services</span>
          </p>
        </Reveal>

        <Reveal delay={60}>
          <h2 className="h2" id="services-title">
            <SplitText text="Six things I do properly." />
          </h2>
        </Reveal>

        <div className="services">
          {services.map((service, index) => (
            <Reveal key={service.name} variant="fade" delay={index * 40}>
              <ServiceRow service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
