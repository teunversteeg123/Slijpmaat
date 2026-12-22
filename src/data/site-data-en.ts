import { SLIJPMAAT_INFO, STUDENT_PRICE_CENTS } from './siteData';
import type { Language } from '../types';
import { formatEuro } from '../utils/format';

const euro = (value: number) => formatEuro(value, 'en');
const prices = SLIJPMAAT_INFO.prices;
const englishPrices: typeof prices = {
  small: { ...prices.small, name: 'Small knife', size: 'Under 15 cm', desc: 'Paring knives, petty knives and small turning knives' },
  normal: { ...prices.normal, name: 'Regular knife', size: '15 to 19.99 cm', desc: 'Small chef’s knives, santokus and utility knives' },
  large: { ...prices.large, name: 'Large knife', size: '20 to 24.99 cm', desc: 'Chef’s knives, meat knives and large santokus' },
  extraLarge: { ...prices.extraLarge, name: 'Extra-large knife', size: '25 cm and up', desc: 'Salmon knives and large carving knives, priced on request' },
  student: { ...prices.student, name: 'StudentenMaat', desc: 'Student rate for small, regular and large knives. Extra-large knives are excluded.' },
  chipRepair: { ...prices.chipRepair, name: 'Small chip repair', desc: 'Removing a small chip from the edge using a coarse whetstone' },
  profileRepair: { ...prices.profileRepair, name: 'Blade reprofiling', desc: 'Reshaping a deformed edge or repairing a broken tip' },
};

export const getPrices = (language: Language) => language === 'en' ? englishPrices : prices;
const coreAreas = [
  'City centre: 3511 and 3512',
  'Northwest – Pijlsweerd, Ondiep and Zuilen: 3513 and 3551–3555',
  'Northeast – Tuinwijk, Tuindorp, Wittevrouwen and Voordorp: 3514, 3515 and 3571–3573',
  'Overvecht: 3561–3566',
  'East – Oudwijk, Abstede, Wilhelminapark and Rijnsweerd: 3581–3585',
  'South – Tolsteeg, Hoograven and Lunetten: 3523–3525',
  'Southwest – Dichterswijk, Rivierenwijk, Transwijk and Kanaleneiland: 3521, 3522, 3526 and 3527',
  'West – Lombok, Oog in Al and Nieuw Engeland: 3531–3534 and 3542',
  'Leidsche Rijn – Terwijde, Het Zand, Parkwijk and Langerak: 3528, 3541 and 3543–3545',
];
const onRequestAreas = [
  'Vleuten and Vleuterweide: 3451 and 3452', 'De Meern and Veldhuizen: 3453 and 3454',
  'Haarzuilens: 3455', 'Rijnenburg: 3546', 'Nieuwegein: 3431–3439', 'Houten: 3991–3995',
  'Maarssen: 3601–3608', 'De Bilt: 3731 and 3732',
];

export const EN_FAQS: Array<{ q: string; a: string; items?: string[] }> = [
  {
    q: 'How do I hand over my knives safely?',
    a: 'Wrap your knives in a tea towel, towel, newspaper or well-fitting knife guard and secure the wrapping. That way, we can handle and transport them safely.',
  },
  {
    q: 'Which types of knife do you sharpen?',
    a: 'We sharpen plain-edged knives, including chef’s knives and paring knives. We assess specialist knives beforehand. We do not currently sharpen serrated knives.',
  },
  {
    q: 'Do you sharpen Japanese knives?',
    a: 'Yes. The steel and edge angle often call for a different approach, so please send us a photo and the brand or type via WhatsApp. We’ll check whether we can sharpen your knife safely. We do not currently sharpen serrated knives.',
  },
  {
    q: 'How soon will I get my knives back?',
    a: 'We usually return your knives sharp within 24 to 48 hours of collection. Timing can vary with demand, so we agree collection and return times with you in advance.',
  },
  {
    q: 'How do you sharpen my knives?',
    a: 'We check the condition of each knife first, then sharpen it in several stages on professional Shapton Pro Japanese whetstones. We finish the edge on leather.',
  },
  {
    q: 'How can I get in touch?',
    a: 'Send us a WhatsApp message with the number of knives you’d like sharpened and where you live. We’ll arrange the rest with you. If you have any questions, just ask.',
  },
  {
    q: 'How can I pay?',
    a: 'You can pay by Tikkie, payment request or in cash when we return your knives.',
  },
  {
    q: 'Do you have a shop or do you come to my home?',
    a: 'We don’t have a walk-in shop. You can drop off and collect your knives by appointment. Within our Utrecht service area, we can also collect your knives from your home and return them after sharpening.',
  },
  {
    q: 'Which Utrecht neighbourhoods and postcodes do you cover?',
    a: `We collect knives in the following neighbourhoods and postcode areas:\n• ${coreAreas.join('\n• ')}\n\nEnter your postcode in the order form to see your delivery rate. Collection and return within Utrecht are free on orders of €35 or more. In the outer zone, including Kanaleneiland and Leidsche Rijn, the charge for orders under €35 is €7.25.`,
    items: coreAreas,
  },
  {
    q: 'Can you collect outside the standard delivery area?',
    a: `Collection and delivery outside the standard Utrecht area are not included as standard. We can sometimes arrange transport separately in and around Vleuten–De Meern and the following areas near Utrecht:\n• ${onRequestAreas.join('\n• ')}\n\nSend your postcode and number of knives via WhatsApp first. We’ll confirm whether collection is possible and what it costs. You can always drop off and collect your knives in Utrecht by appointment.`,
    items: onRequestAreas,
  },
  {
    q: 'What does knife sharpening cost?',
    a: `Measure only the blade, from the handle to the tip. A small kitchen knife under 15 cm costs ${euro(SLIJPMAAT_INFO.prices.small.price)}. A regular kitchen knife of 15 to 19.99 cm costs ${euro(SLIJPMAAT_INFO.prices.normal.price)}. A large kitchen knife of 20 to 24.99 cm costs ${euro(SLIJPMAAT_INFO.prices.large.price)}. For blades of 25 cm or longer, we quote a price on request. The order form shows the estimated price up front. We always discuss repairs with you first.`,
  },
  {
    q: 'Can you repair chips and other damage?',
    a: `We can often repair small chips and other damage while sharpening. A small chip repair costs an extra ${euro(SLIJPMAAT_INFO.prices.chipRepair.price)}. If the blade profile is damaged, we can reshape it for an extra ${euro(SLIJPMAAT_INFO.prices.profileRepair.price)}. Repairs are only available with sharpening.`,
  },
  {
    q: 'Why do you sharpen knives by hand?',
    a: 'We use professional Shapton Pro Japanese whetstones. Working by hand lets us control the angle and remove as little steel as possible. We then remove the burr and finish the edge on leather.',
  },
  {
    q: 'Is there a student discount?',
    a: `Yes. Our StudentenMaat rate is ${euro(STUDENT_PRICE_CENTS / 100)} per small, regular or large kitchen knife. Extra-large knives are excluded and priced on request. Select the student option in the order form and the discount will be applied to your total.`,
  },
];

export const EN_SERVICEGEBIED_FAQS = [
  {
    q: 'Where can I see the collection and delivery rate for my postcode?',
    a: 'Enter your postcode in the checker on this page. You’ll see the rate for your address straight away. Collection and return are free for orders of €35 or more within our standard Utrecht service area.',
  },
  {
    q: 'How do I hand over my knives safely at the door?',
    a: 'Wrap your knives in a tea towel, towel or well-fitting knife guard and secure the wrapping. That way, we can handle and transport them safely.',
  },
  {
    q: 'How quickly will I get my knives back?',
    a: 'Usually within 24 to 48 hours of collection. Timing can vary with demand. If you have a deadline or are planning to cook on a particular evening, let us know and we’ll agree what’s possible in advance.',
  },
  {
    q: 'Can I drop off my knives in Utrecht?',
    a: 'Yes. You can visit us on Gerard Noodtstraat in Utrecht by appointment. We work from home, so we arrange a convenient time for drop-off and collection via WhatsApp first.',
  },
  {
    q: 'What if my postcode is outside the standard service area?',
    a: 'Collection and delivery outside the standard Utrecht area are not included as standard. Send your postcode and number of knives via WhatsApp and we’ll confirm whether transport is possible and what it costs. You can always drop off and collect your knives in Utrecht by appointment.',
  },
  {
    q: 'Can restaurants from outside Utrecht use your service?',
    a: 'Yes. Restaurants, chefs and other hospitality customers from across the Netherlands can drop off and collect knives in Utrecht by appointment. Let us know how many knives you have, their types, any damage and your preferred timing so we can suggest a suitable plan.',
  },
];
