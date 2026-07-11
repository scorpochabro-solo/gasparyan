import { ArrowRight, Plus } from 'lucide-react';
import siteContent from '../content/site-content';

type ServicesProps = {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onOpenBooking: () => void;
};

export function Services({ selectedServiceId, onSelectService, onOpenBooking }: ServicesProps) {
  const activeService =
    siteContent.services.items.find((service) => service.id === selectedServiceId) ??
    siteContent.services.items[0];

  return (
    <section className="section section--mineral" id="services" aria-labelledby="services-title">
      <div className="site-container">
        <div className="directions-head">
          <div>
            <p className="section-index reveal">02 / Направления</p>
            <h2 className="section-heading reveal" id="services-title">
              Направления работы
            </h2>
          </div>
          <p className="section-intro reveal">
            От первичной оценки до выбранной тактики. Метод и объём вмешательства
            определяются индивидуально после очного осмотра.
          </p>
        </div>

        <div className="directions-layout">
          <div className="service-list reveal">
            {siteContent.services.items.map((service, index) => {
              const isOpen = service.id === activeService.id;
              const panelId = `service-panel-${service.id}`;
              const triggerId = `service-trigger-${service.id}`;

              return (
                <article className={`service-item${isOpen ? ' is-open' : ''}`} key={service.id}>
                  <button
                    className="service-trigger"
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => onSelectService(service.id)}
                  >
                    <span className="service-trigger__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="service-trigger__title">{service.title}</span>
                    <Plus aria-hidden="true" />
                  </button>
                  <div
                    className="service-panel"
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                  >
                    <div className="service-panel__inner">
                      <div className="service-panel__content">
                        <p className="service-summary">{service.summary}</p>
                        <div className="service-detail-grid">
                          <div className="service-detail">
                            <span>Когда актуально</span>
                            <p>{service.whenRelevant}</p>
                          </div>
                          <div className="service-detail">
                            <span>Что дальше</span>
                            <p>{service.nextStep}</p>
                          </div>
                        </div>
                        <button className="text-link" type="button" onClick={onOpenBooking}>
                          Обсудить на консультации
                          <ArrowRight aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="direction-visual reveal" aria-live="polite">
            <div className="direction-visual__inner">
              <span className="direction-visual__number">
                {String(siteContent.services.items.indexOf(activeService) + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="direction-visual__title">{activeService.title}</h3>
                <p className="direction-visual__copy">{activeService.process}</p>
              </div>
              <div className="direction-visual__coords" aria-hidden="true">
                <span>56.328° N</span>
                <span>Нижний Новгород</span>
                <span>44.006° E</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
