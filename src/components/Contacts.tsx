import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import siteContent from '../content/site-content';

type ContactsProps = {
  onOpenBooking: () => void;
};

const mapHref =
  'https://yandex.ru/maps/?text=%D0%9D%D0%B8%D0%B6%D0%BD%D0%B8%D0%B9%20%D0%9D%D0%BE%D0%B2%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%20%D0%9E%D1%88%D0%B0%D1%80%D1%81%D0%BA%D0%B0%D1%8F%2021';

export function Contacts({ onOpenBooking }: ContactsProps) {
  return (
    <>
      <section className="closing-cta" id="appointment" aria-labelledby="closing-title">
        <div className="site-container closing-grid">
          <div className="reveal">
            <h2 id="closing-title">Первый шаг — очная консультация</h2>
            <p>
              После осмотра врач предложит обоснованный план диагностики или лечения и
              объяснит, почему подходит именно он.
            </p>
          </div>
          <button className="button button--primary reveal" type="button" onClick={onOpenBooking}>
            <span>Записаться на консультацию</span>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="section section--mineral" id="contacts" aria-labelledby="contacts-title">
        <div className="site-container contacts-grid">
          <div className="contact-copy reveal">
            <p className="section-index">06 / Запись и контакты</p>
            <h2 id="contacts-title">Приём в Нижнем Новгороде</h2>
            <p>{siteContent.contacts.description}</p>

            <div className="contact-details">
              <div className="contact-detail">
                <MapPin aria-hidden="true" />
                <div>
                  <strong>{siteContent.contacts.clinic.name}</strong>
                  <span>{siteContent.contacts.clinic.address}</span>
                </div>
              </div>
              <div className="contact-detail">
                <ShieldCheck aria-hidden="true" />
                <div>
                  <strong>Сначала консультация</strong>
                  <span>Метод лечения определяется после очного осмотра</span>
                </div>
              </div>
              <div className="contact-detail">
                <MessageCircle aria-hidden="true" />
                <div>
                  <strong>Два способа записи</strong>
                  <span>Через ПроДокторов или личный Telegram</span>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <button className="button button--primary" type="button" onClick={onOpenBooking}>
                <span>Выбрать способ записи</span>
                <ArrowRight aria-hidden="true" />
              </button>
              <a
                className="button button--outline"
                href={siteContent.contacts.messengers[0].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Написать в Telegram</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-map reveal" aria-label="Место приёма">
            <div className="contact-map__point">
              <MapPin aria-hidden="true" />
              <strong>«Чистая кожа»</strong>
              <span>Нижний Новгород, ул. Ошарская, д. 21</span>
              <a href={mapHref} target="_blank" rel="noopener noreferrer">
                Открыть в Яндекс Картах
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
