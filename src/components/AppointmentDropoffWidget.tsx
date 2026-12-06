import React from 'react';
import { useTranslation } from '../context/language';
import { UIcon } from './ui/UIcon';
import { createWhatsAppUrl } from '../utils/contact';

export const AppointmentDropoffWidget: React.FC = () => {
  const { t } = useTranslation();
  const appointmentWhatsAppUrl = createWhatsAppUrl(t(
    'Hoi Teun en Mike, ik wil graag een afspraak maken om mijn messen in Utrecht te brengen en later op te halen.',
    'Hi Teun and Mike, I would like to book a time to drop off my knives in Utrecht and collect them later.',
  ));

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] border border-[#d9e1d7] bg-white shadow-sm">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-[44%_56%_63%_37%/52%_40%_60%_48%] bg-[#E8EFE8]" />

      <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14 lg:p-14">
        <div className="max-w-3xl">
          <p className="inline-flex rounded-full bg-[#F9E4DE] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#244A30]">
            {t('Alleen op afspraak', 'By appointment only')}
          </p>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-tight text-[#3B7F4B] sm:text-4xl lg:text-5xl">
            {t('Kom langs op afspraak', 'Arrange a drop-off')}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#657068] sm:text-lg">
            {t('Klanten van buiten Utrecht en door heel Nederland zijn van harte welkom. Wij werken vanuit huis, dus er is geen open inloopbalie. We plannen daarom vooraf een rustig breng- en ophaalmoment via WhatsApp.', 'We welcome customers from Utrecht and across the Netherlands. We work from home, so please arrange a time to drop off and collect your knives via WhatsApp.')}
          </p>
          <p className="mt-5 border-l-2 border-[#A9C89E] pl-4 text-sm leading-6 text-[#657068]">
            {t('Zo zorgen Teun of Mike dat we persoonlijk klaarstaan om je messen veilig en met volle aandacht in ontvangst te nemen.', 'Teun or Mike will be there to receive your knives in person and handle them with care.')}
          </p>
        </div>

        <a
          href={appointmentWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#3B7F4B] px-7 py-4 font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#315F3B] hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E87B5B]/50 focus-visible:ring-offset-2 active:scale-[0.98] sm:w-auto sm:min-w-56 sm:text-lg"
        >
          <UIcon name="comment-alt" className="text-lg" aria-hidden="true" />
          <span>{t('Plan een afspraak', 'Book an appointment')}</span>
        </a>
      </div>
    </div>
  );
};
