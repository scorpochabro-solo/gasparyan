import { ArrowDown, ArrowRight, MapPin, Microscope, Scissors, Search, ShieldCheck } from 'lucide-react';
import { doctorPortraitSrc } from '../content/site-content';

type HeroProps = {
  onOpenBooking: () => void;
};

const specialties = [
  { label: 'Онкология', icon: ShieldCheck },
  { label: 'Дерматология', icon: Microscope },
  { label: 'Хирургия', icon: Scissors },
] as const;

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="site-container hero-grid">
        <div className="hero-copy reveal">
          <h1 className="hero-title" id="hero-title">
            <span>Внимательно{' '}</span>
            <span>к диагнозу.{' '}</span>
            <span>Точно в лечении.</span>
          </h1>
          <div className="hero-rule" aria-hidden="true" />
          <p className="hero-description">
            Давид Суренович Гаспарян — врач-онколог, онколог-дерматолог и хирург.
            Диагностика и лечение новообразований кожи в Нижнем Новгороде.
          </p>
          <div className="hero-actions">
            <button className="button button--primary" type="button" onClick={onOpenBooking}>
              <span>Записаться на консультацию</span>
              <ArrowRight aria-hidden="true" />
            </button>
            <a className="button button--outline" href="#patient-needs">
              <span>Выбрать направление</span>
              <ArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="hero-meta" aria-label="Ключевая информация">
            <span className="hero-meta__item">
              <MapPin aria-hidden="true" />
              Нижний Новгород
            </span>
            <span className="hero-meta__item">
              <ShieldCheck aria-hidden="true" />
              Метод лечения определяется после осмотра
            </span>
          </div>
        </div>

        <figure className="portrait-frame reveal">
          <img
            src={doctorPortraitSrc}
            width="800"
            height="800"
            alt="Врач Давид Суренович Гаспарян"
            decoding="async"
          />
          <figcaption className="portrait-caption">
            <span>Давид Гаспарян</span>
            <span>Нижний Новгород</span>
          </figcaption>
        </figure>

        <div className="specialty-rail" aria-label="Специализации врача">
          {specialties.map(({ label, icon: Icon }) => (
            <div className="specialty-rail__item" key={label}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <a className="site-container hero-next" href="#patient-needs">
        <span>С каким вопросом вы обращаетесь?</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
