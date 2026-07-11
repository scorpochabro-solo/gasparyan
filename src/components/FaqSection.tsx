import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import siteContent, { doctorPortraitSrc } from '../content/site-content';

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(siteContent.faq.items[0].id);

  return (
    <section className="section section--paper" id="faq" aria-labelledby="faq-title">
      <div className="site-container">
        <div className="faq-layout">
          <div className="faq-sticky reveal">
            <p className="section-index">05 / Перед визитом</p>
            <h2 className="section-heading section-heading--compact" id="faq-title">
              До консультации можно знать не всё
            </h2>
            <p className="section-intro">
              На приёме врач оценит образование, ответит на вопросы и объяснит дальнейшие
              шаги.
            </p>
            <figure className="faq-sticky__mini" aria-hidden="true">
              <img
                src={doctorPortraitSrc}
                width="800"
                height="800"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </figure>
          </div>

          <div className="faq-list reveal">
            {siteContent.faq.items.map((item, index) => {
              const isOpen = item.id === openFaqId;
              const answerId = `faq-answer-${item.id}`;
              const questionId = `faq-question-${item.id}`;
              return (
                <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.id}>
                  <button
                    className="faq-question"
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                  >
                    <span className="faq-question__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="faq-question__text">{item.question}</span>
                    <Plus aria-hidden="true" />
                  </button>
                  <div
                    className="faq-answer"
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    hidden={!isOpen}
                  >
                    <div className="faq-answer__inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="reviews-source reveal" id="reviews">
          <div>
            <h3>Отзывы пациентов</h3>
            <p>
              На сайте нет вымышленных цитат и оценок. Опубликованные отзывы можно прочитать
              в медицинском сервисе-источнике.
            </p>
            <a
              className="text-link"
              href="https://prodoctorov.ru/nnovgorod/vrach/359061-gasparyan/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть профиль на ПроДокторов
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="reviews-source__visual" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
