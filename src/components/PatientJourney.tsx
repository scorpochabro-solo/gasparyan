import { Target } from 'lucide-react';
import siteContent from '../content/site-content';

export function PatientJourney() {
  return (
    <section className="section section--mineral" id="journey" aria-labelledby="journey-title">
      <div className="site-container">
        <div className="journey-head">
          <div>
            <p className="section-index reveal">04 / Путь пациента</p>
            <h2 className="section-heading reveal" id="journey-title">
              Как проходит приём
            </h2>
          </div>
          <p className="section-intro reveal">
            Пять понятных шагов: от первого обращения до рекомендаций по восстановлению.
            Последовательность может меняться в зависимости от клинической задачи.
          </p>
        </div>

        <div className="journey-route reveal">
          {siteContent.journey.steps.map((step, index) => (
            <article className="journey-step" key={step.id}>
              <span className="journey-step__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="journey-step__node" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <aside className="results-note reveal" aria-labelledby="results-title">
          <span className="results-note__mark" aria-hidden="true">
            <Target />
          </span>
          <div>
            <h3 id="results-title">Результаты лечения</h3>
            <p>
              Клинические материалы будут опубликованы только с согласия пациентов.
              Результат каждого лечения индивидуален.
            </p>
          </div>
          <span className="results-note__line" aria-hidden="true" />
        </aside>
      </div>
    </section>
  );
}
