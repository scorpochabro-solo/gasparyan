import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import siteContent, { doctorPortraitSrc } from '../content/site-content';

type PatientNeedsProps = {
  onSelectService: (serviceId: string) => void;
};

const serviceByNeed: Record<string, string> = {
  'changing-lesion': 'dermatoscopy',
  removal: 'laser-removal',
  'surgical-treatment': 'surgical-excision',
  scar: 'scar-treatment',
  dermatoscopy: 'dermatoscopy',
  'second-opinion': 'consultation',
};

export function PatientNeeds({ onSelectService }: PatientNeedsProps) {
  const [activeNeed, setActiveNeed] = useState('surgical-treatment');

  const selectNeed = (needId: string) => {
    setActiveNeed(needId);
    onSelectService(serviceByNeed[needId] ?? 'consultation');
    window.requestAnimationFrame(() => {
      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section className="section section--paper" id="patient-needs" aria-labelledby="patient-needs-title">
      <div className="site-container needs-grid">
        <aside className="needs-aside reveal" aria-label="О враче">
          <figure className="needs-aside__frame">
            <img
              src={doctorPortraitSrc}
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
              alt="Давид Суренович Гаспарян"
            />
          </figure>
          <div className="needs-aside__copy">
            <strong>Давид Суренович Гаспарян</strong>
            <span>Онколог · онколог-дерматолог · хирург</span>
          </div>
        </aside>

        <div className="needs-main">
          <p className="section-index reveal">01 / С чего начать</p>
          <h2 className="section-heading reveal" id="patient-needs-title">
            С каким вопросом вы обращаетесь?
          </h2>
          <p className="section-intro reveal">
            Необязательно заранее знать название процедуры. Выберите близкую ситуацию —
            подходящий следующий шаг врач определит после осмотра.
          </p>

          <div className="needs-list reveal">
            {siteContent.patientNeeds.items.map((need, index) => {
              const isActive = need.id === activeNeed;
              return (
                <button
                  className={`need-row${isActive ? ' is-active' : ''}`}
                  type="button"
                  key={need.id}
                  aria-pressed={isActive}
                  onClick={() => selectNeed(need.id)}
                >
                  <span className="need-row__number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="need-row__title">{need.title}</span>
                  <span className="need-row__description">{need.description}</span>
                  <ArrowRight aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
