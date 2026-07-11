import {
  type FormEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';

type AppointmentDialogProps = {
  open: boolean;
  onClose: () => void;
};

type ContactMethod = '' | 'prodoctorov' | 'telegram';
type SelectedContactMethod = Exclude<ContactMethod, ''>;

type PreparedBooking = {
  contactMethod: SelectedContactMethod;
  summary: string;
};

type BookingForm = {
  name: string;
  phone: string;
  contactMethod: ContactMethod;
  comment: string;
  consent: boolean;
};

type BookingField = keyof BookingForm;
type BookingErrors = Partial<Record<BookingField, string>>;

const INITIAL_FORM: BookingForm = {
  name: '',
  phone: '',
  contactMethod: '',
  comment: '',
  consent: false,
};

const BOOKING_OPTIONS = [
  {
    id: 'prodoctorov',
    label: 'Записаться на ПроДокторов',
    href: 'https://prodoctorov.ru/nnovgorod/vrach/359061-gasparyan/',
  },
  {
    id: 'telegram',
    label: 'Написать в Telegram',
    href: 'https://t.me/MD_Gasparyan',
  },
] as const satisfies ReadonlyArray<{
  id: SelectedContactMethod;
  label: string;
  href: `https://${string}`;
}>;

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function validateBooking(form: BookingForm): BookingErrors {
  const errors: BookingErrors = {};
  const phoneDigits = form.phone.replace(/\D/g, '');

  if (!form.name.trim()) {
    errors.name = 'Укажите имя.';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Укажите номер телефона.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Проверьте формат номера.';
  }

  if (!form.contactMethod) {
    errors.contactMethod = 'Выберите удобный способ связи.';
  }

  if (form.comment.length > 500) {
    errors.comment = 'Сократите комментарий до 500 символов.';
  }

  if (!form.consent) {
    errors.consent = 'Подтвердите согласие.';
  }

  return errors;
}

export function AppointmentDialog({ open, onClose }: AppointmentDialogProps) {
  const [form, setForm] = useState<BookingForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [showBookingOptions, setShowBookingOptions] = useState(false);
  const [preparedBooking, setPreparedBooking] = useState<PreparedBooking | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const contactMethodRef = useRef<HTMLSelectElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const optionsHeadingRef = useRef<HTMLHeadingElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  const instanceId = useId().replace(/:/g, '');
  const titleId = `booking-title-${instanceId}`;
  const descriptionId = `booking-description-${instanceId}`;
  const nameId = `booking-name-${instanceId}`;
  const phoneId = `booking-phone-${instanceId}`;
  const contactMethodId = `booking-contact-method-${instanceId}`;
  const commentId = `booking-comment-${instanceId}`;
  const consentId = `booking-consent-${instanceId}`;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) {
      setForm(INITIAL_FORM);
      setErrors({});
      setPreparedBooking(null);
      setCopyStatus('idle');
      setShowBookingOptions(false);
      return undefined;
    }

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    setForm(INITIAL_FORM);
    setErrors({});
    setPreparedBooking(null);
    setCopyStatus('idle');
    setShowBookingOptions(false);

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      nameRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstElement || !dialogRef.current.contains(activeElement))) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (activeElement === lastElement || !dialogRef.current.contains(activeElement))) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      const elementToRestore = previouslyFocusedRef.current;
      window.requestAnimationFrame(() => {
        if (elementToRestore?.isConnected) {
          elementToRestore.focus();
        }
      });
    };
  }, [open]);

  useEffect(() => {
    if (open && showBookingOptions) {
      optionsHeadingRef.current?.focus();
    }
  }, [open, showBookingOptions]);

  if (!open || typeof document === 'undefined') {
    return null;
  }

  const updateField = <Field extends BookingField>(
    field: Field,
    value: BookingForm[Field],
  ) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  };

  const focusFirstInvalidField = (nextErrors: BookingErrors) => {
    const fieldOrder: Array<[BookingField, HTMLElement | null]> = [
      ['name', nameRef.current],
      ['phone', phoneRef.current],
      ['contactMethod', contactMethodRef.current],
      ['comment', commentRef.current],
      ['consent', consentRef.current],
    ];
    const invalidField = fieldOrder.find(([field]) => Boolean(nextErrors[field]));
    invalidField?.[1]?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateBooking(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      window.requestAnimationFrame(() => focusFirstInvalidField(nextErrors));
      return;
    }

    setErrors({});
    const summaryLines = [
      'Здравствуйте! Хочу записаться на консультацию.',
      `Имя: ${form.name.trim()}`,
      `Телефон: ${form.phone.trim()}`,
    ];

    if (form.comment.trim()) {
      summaryLines.push(`Комментарий: ${form.comment.trim()}`);
    }

    setPreparedBooking({
      contactMethod: form.contactMethod as SelectedContactMethod,
      summary: summaryLines.join('\n'),
    });
    setForm(INITIAL_FORM);
    setShowBookingOptions(true);
  };

  const handleCopyDraft = async () => {
    if (!preparedBooking) {
      return;
    }

    try {
      await navigator.clipboard.writeText(preparedBooking.summary);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  };

  const orderedBookingOptions = preparedBooking
    ? [...BOOKING_OPTIONS].sort((left) =>
        left.id === preparedBooking.contactMethod ? -1 : 1,
      )
    : BOOKING_OPTIONS;

  const dialog = (
    <div
      className="booking-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onCloseRef.current();
        }
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className="booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
      >
        <button
          className="booking-close"
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label="Закрыть окно записи"
        >
          <X aria-hidden="true" />
        </button>

        {showBookingOptions ? (
          <div className="booking-options">
            <p className="booking-eyebrow">Запись на консультацию</p>
            <h2
              ref={optionsHeadingRef}
              className="booking-title"
              id={titleId}
              tabIndex={-1}
            >
              Выберите удобный способ связи
            </h2>
            <p className="booking-description" id={descriptionId}>
              Мы подготовили текст обращения локально в браузере. Скопируйте его и
              перейдите в выбранный официальный канал — ничего не отправляется автоматически.
            </p>
            {preparedBooking ? (
              <div className="booking-draft">
                <div className="booking-draft__top">
                  <span>Подготовленный текст</span>
                  <button className="booking-copy" type="button" onClick={handleCopyDraft}>
                    {copyStatus === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                    {copyStatus === 'copied'
                      ? 'Скопировано'
                      : copyStatus === 'error'
                        ? 'Выделите текст вручную'
                        : 'Скопировать'}
                  </button>
                </div>
                <pre>{preparedBooking.summary}</pre>
              </div>
            ) : null}
            <div className="booking-option-list">
              {orderedBookingOptions.map((option) => (
                <a
                  className={`booking-option-link${
                    option.id === preparedBooking?.contactMethod ? ' is-preferred' : ''
                  }`}
                  href={option.href}
                  key={option.id}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    {option.label}
                    {option.id === preparedBooking?.contactMethod ? (
                      <small>Вы выбрали этот способ</small>
                    ) : null}
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="booking-privacy-note">
              Текст существует только в этом окне и очищается при его закрытии.
            </p>
          </div>
        ) : (
          <>
            <div className="booking-header">
              <p className="booking-eyebrow">Запись на консультацию</p>
              <h2 className="booking-title" id={titleId}>
                Расскажите, как с вами связаться
              </h2>
              <p className="booking-description" id={descriptionId}>
                Заполните поля, а затем выберите официальный канал для записи. Сайт не
                отправляет данные автоматически.
              </p>
            </div>

            <form className="booking-form" noValidate onSubmit={handleSubmit}>
              <div className="booking-field">
                <label className="booking-label" htmlFor={nameId}>
                  Имя
                </label>
                <input
                  ref={nameRef}
                  className="booking-input"
                  id={nameId}
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  autoComplete="name"
                  maxLength={80}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${nameId}-error` : undefined}
                />
                {errors.name ? (
                  <span className="booking-error" id={`${nameId}-error`} role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor={phoneId}>
                  Телефон
                </label>
                <input
                  ref={phoneRef}
                  className="booking-input"
                  id={phoneId}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  autoComplete="tel"
                  placeholder="+7 900 000-00-00"
                  maxLength={24}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
                />
                {errors.phone ? (
                  <span className="booking-error" id={`${phoneId}-error`} role="alert">
                    {errors.phone}
                  </span>
                ) : null}
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor={contactMethodId}>
                  Способ связи
                </label>
                <select
                  ref={contactMethodRef}
                  className="booking-select"
                  id={contactMethodId}
                  name="contactMethod"
                  value={form.contactMethod}
                  onChange={(event) =>
                    updateField('contactMethod', event.target.value as ContactMethod)
                  }
                  aria-invalid={Boolean(errors.contactMethod)}
                  aria-describedby={
                    errors.contactMethod ? `${contactMethodId}-error` : undefined
                  }
                >
                  <option value="">Выберите способ</option>
                  <option value="prodoctorov">Через ПроДокторов</option>
                  <option value="telegram">В Telegram</option>
                </select>
                {errors.contactMethod ? (
                  <span className="booking-error" id={`${contactMethodId}-error`} role="alert">
                    {errors.contactMethod}
                  </span>
                ) : null}
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor={commentId}>
                  Комментарий <span className="booking-optional">— необязательно</span>
                </label>
                <textarea
                  ref={commentRef}
                  className="booking-textarea"
                  id={commentId}
                  name="comment"
                  value={form.comment}
                  onChange={(event) => updateField('comment', event.target.value)}
                  placeholder="Коротко опишите, что вас беспокоит"
                  maxLength={500}
                  rows={4}
                  aria-invalid={Boolean(errors.comment)}
                  aria-describedby={errors.comment ? `${commentId}-error` : undefined}
                />
                {errors.comment ? (
                  <span className="booking-error" id={`${commentId}-error`} role="alert">
                    {errors.comment}
                  </span>
                ) : null}
              </div>

              <div className="booking-consent-field">
                <input
                  ref={consentRef}
                  className="booking-checkbox"
                  id={consentId}
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) => updateField('consent', event.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? `${consentId}-error` : undefined}
                />
                <label className="booking-consent-label" htmlFor={consentId}>
                  Я согласен(-на) на обработку введённых данных в браузере для проверки формы.
                  Данные не отправляются автоматически.
                </label>
                {errors.consent ? (
                  <span
                    className="booking-error booking-consent-error"
                    id={`${consentId}-error`}
                    role="alert"
                  >
                    {errors.consent}
                  </span>
                ) : null}
              </div>

              <button className="booking-submit" type="submit">
                <span>Перейти к способам записи</span>
                <ArrowUpRight aria-hidden="true" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
