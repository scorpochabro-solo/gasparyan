import siteContent, { doctorPortraitSrc } from '../content/site-content';

export function DoctorProfile() {
  return (
    <div id="approach">
      <section className="doctor-manifesto" aria-labelledby="manifesto-title">
        <div className="site-container manifesto-grid">
          <div className="reveal">
            <h2 className="manifesto-quote" id="manifesto-title">
              Сначала — понять природу образования. Затем — выбрать обоснованный метод.
            </h2>
            <div className="manifesto-meta" aria-hidden="true">
              <span>56.328° N · 44.006° E</span>
            </div>
          </div>
          <figure className="manifesto-image reveal">
            <img
              src={doctorPortraitSrc}
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
              alt="Давид Гаспарян на профессиональной фотосессии"
            />
          </figure>
        </div>
      </section>

      <section className="section section--paper" id="doctor" aria-labelledby="doctor-name">
        <div className="site-container doctor-profile">
          <div className="reveal">
            <p className="section-index">03 / О враче</p>
            <h2 className="doctor-name" id="doctor-name">
              Давид Суренович Гаспарян
            </h2>
            <p className="doctor-role">Врач-онколог · онколог-дерматолог · хирург</p>
            <p className="doctor-copy">
              Работа с новообразованиями кожи требует внимательной диагностики и
              взвешенного выбора метода. Задача врача — оценить ситуацию, объяснить
              возможные варианты и определить обоснованный следующий шаг вместе с пациентом.
            </p>
            <p className="doctor-copy">
              В центре подхода — онкологическая настороженность, хирургическая точность и
              внимание к тому, как будет проходить восстановление.
            </p>
          </div>

          <div className="reveal">
            <p className="approach-list__title">Подход к лечению</p>
            <div className="approach-list">
              {siteContent.approach.items.map((item, index) => (
                <article className="approach-item" key={item.id}>
                  <span className="approach-item__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
