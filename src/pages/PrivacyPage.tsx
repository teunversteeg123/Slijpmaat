import { useTranslation } from '../context/language';
import React from 'react';
import { LegalDocumentPage, LegalSection } from '../components/LegalDocumentPage';
import { PageId } from '../types';

interface PrivacyPageProps { onNavigate: (page: PageId) => void; }

const getSections = (t: (nl: string, en: string) => string): LegalSection[] => [
  { heading: t("Artikel 1 - Wie is verantwoordelijk voor jouw gegevens?", "Article 1 – Who is responsible for your data?"), paragraphs: [
    t("Deze privacyverklaring hoort bij Slijpmaat.", "This privacy notice applies to Slijpmaat."), t("Handelsnaam: Slijpmaat", "Trading name: Slijpmaat"),
    t("Adres: Gerard Noodtstraat 57, 3515 VW Utrecht", "Address: Gerard Noodtstraat 57, 3515 VW Utrecht"), t("E-mail: slijpmaat@outlook.com", "Email: slijpmaat@outlook.com"),
    t("Telefoon/WhatsApp: 06 82 07 49 67", "Telephone/WhatsApp: 06 82 07 49 67"), 'Website: https://slijpmaat.nl',
    t("Slijpmaat is verantwoordelijk voor de verwerking van persoonsgegevens zoals beschreven in deze privacyverklaring.", "Slijpmaat is responsible for processing personal data as described in this privacy notice."),
  ] },
  { heading: t("Artikel 2 - Welke persoonsgegevens verwerkt Slijpmaat?", "Article 2 – What personal data does Slijpmaat process?"), paragraphs: [
    t("Slijpmaat verwerkt alleen persoonsgegevens die nodig zijn voor de dienstverlening, klantcommunicatie, administratie en kwaliteitscontrole.", "Slijpmaat processes only the personal data needed to provide its services, communicate with customers, keep records and monitor quality."),
    t("Het kan gaan om de volgende gegevens:", "This may include:"), t("- naam;", "- name;"), t("- adres en woonplaats;", "- address and place of residence;"),
    t("- telefoonnummer en WhatsApp-gegevens;", "- telephone number and WhatsApp details;"), t("- e-mailadres;", "- email address;"),
    t("- informatie over de opdracht, zoals aantal messen, type messen, ophaal- en bezorgmoment, opmerkingen en prijsafspraken;", "- information about the job, such as the number and type of knives, collection and delivery times, notes and agreed prices;"),
    t("- foto’s van messen vóór en/of na het slijpen;", "- photos of knives before and/or after sharpening;"),
    t("- betaalgegevens, zoals betaalstatus, betaalmethode, factuurgegevens en bankgegevens voor zover zichtbaar bij betaling;", "- payment details, such as payment status, payment method, invoice details and bank details to the extent visible when making a payment;"),
    t("- communicatie via WhatsApp, e-mail, websiteformulier, Google Form, Instagram, Facebook of andere contactkanalen;", "- communications via WhatsApp, email, the website form, Google Forms, Instagram, Facebook or other contact channels;"),
    t("- technische gegevens van websitebezoek, voor zover de website of gebruikte tools deze verwerken, zoals browserinformatie, apparaatgegevens of cookies.", "- technical data about website visits, to the extent the website or its tools process it, such as browser details, device information or cookies."),
    t("Slijpmaat verwerkt geen bijzondere persoonsgegevens, zoals gezondheidsgegevens, religie, politieke voorkeur of BSN, tenzij de Klant deze gegevens ongevraagd zelf deelt en verwerking noodzakelijk is voor afhandeling van de communicatie.", "Slijpmaat does not process sensitive personal data such as health data, religion, political preferences or Dutch citizen service numbers (BSN), unless the Customer shares the data unsolicited and processing is necessary to handle the communication."),
  ] },
  { heading: t("Artikel 3 - Waarvoor gebruikt Slijpmaat persoonsgegevens?", "Article 3 – What does Slijpmaat use personal data for?"), paragraphs: [
    t("Slijpmaat gebruikt persoonsgegevens voor de volgende doelen:", "Slijpmaat uses personal data for the following purposes:"),
    t("- het aannemen, plannen en uitvoeren van slijpopdrachten;", "- accepting, scheduling and carrying out sharpening jobs;"), t("- het ophalen en terugbezorgen van messen;", "- collecting and returning knives;"),
    t("- contact met de Klant via WhatsApp, e-mail, telefoon of andere kanalen;", "- contacting the Customer via WhatsApp, email, telephone or other channels;"),
    t("- het sturen van betaalverzoeken, facturen of betalingsherinneringen;", "- sending payment requests, invoices or reminders;"), t("- administratie en boekhouding;", "- administration and bookkeeping;"),
    t("- kwaliteitscontrole en interne verbetering van de dienstverlening;", "- quality control and internal service improvement;"),
    t("- het maken en bewaren van foto’s van messen voor bewijs, controle en klachtenafhandeling;", "- taking and keeping photos of knives for evidence, inspection and complaint handling;"),
    t("- het behandelen van vragen, klachten, schadeclaims of geschillen;", "- handling questions, complaints, claims or disputes;"), t("- het naleven van wettelijke verplichtingen;", "- meeting legal obligations;"),
    t("- het tonen van promotioneel beeldmateriaal, alleen wanneer dit niet herleidbaar is tot een persoon of wanneer toestemming is gegeven.", "- displaying promotional images only where they cannot be linked to a person or where consent has been given."),
  ] },
  { heading: t("Artikel 4 - Op welke grondslagen verwerkt Slijpmaat gegevens?", "Article 4 – On what legal bases does Slijpmaat process data?"), paragraphs: [
    t("Slijpmaat verwerkt persoonsgegevens op basis van de volgende AVG-grondslagen:", "Slijpmaat processes personal data on the following bases under the GDPR:"),
    t("Uitvoering van de overeenkomst: gegevens zijn nodig om de slijpservice uit te voeren, contact te houden, messen op te halen en terug te bezorgen.", "Performance of the contract: data is needed to provide the sharpening service, stay in contact, and collect and return knives."),
    t("Wettelijke verplichting: sommige gegevens moeten worden bewaard voor administratie, belastingverplichtingen of boekhouding.", "Legal obligation: some data must be retained for record-keeping, tax obligations or bookkeeping."),
    t("Gerechtvaardigd belang: Slijpmaat mag gegevens gebruiken voor normale bedrijfsvoering, bewijs van de staat van messen, kwaliteitscontrole, beveiliging, klachtenafhandeling en het voorkomen van misverstanden of schadeclaims. Daarbij weegt Slijpmaat steeds af of de privacy van de Klant niet zwaarder weegt.", "Legitimate interest: Slijpmaat may use data for ordinary business operations, evidence of the condition of knives, quality control, security, complaint handling and preventing misunderstandings or claims. Slijpmaat always considers whether the Customer’s privacy takes precedence."),
    t("Toestemming: voor bepaalde verwerkingen, zoals herkenbaar promotioneel gebruik van beeldmateriaal of marketingberichten, vraagt Slijpmaat vooraf toestemming. De Klant kan deze toestemming later intrekken.", "Consent: Slijpmaat asks for advance consent for certain processing, such as promotional use of identifiable images or marketing messages. The Customer can withdraw their consent at a later date."),
  ] },
  { heading: t("Artikel 5 - Foto’s van messen", "Article 5 – Photos of knives"), paragraphs: [
    t("5.1 Slijpmaat kan vóór en/of na het slijpen foto’s maken van de messen. Deze foto’s worden gebruikt voor interne controle, kwaliteitsbewaking, schadebeoordeling, klachtenafhandeling en bewijs van de staat van de messen bij ontvangst en oplevering.", "5.1 Slijpmaat may photograph knives before and/or after sharpening. The photos are used for internal checks, quality monitoring, damage assessment, complaint handling and evidence of the knives’ condition at intake and completion."),
    t("5.2 Slijpmaat probeert te voorkomen dat op foto’s persoonsgegevens zichtbaar zijn, zoals gezichten, adressen, brieven, kentekens, locatiegegevens of andere herkenbare informatie.", "5.2 Slijpmaat tries to keep personal information out of photos, including faces, addresses, letters, registration plates, location details and other identifiable information."),
    t("5.3 Foto’s kunnen promotioneel worden gebruikt op bijvoorbeeld de website, Instagram, Facebook of ander marketingmateriaal wanneer de foto’s niet herleidbaar zijn tot een persoon of wanneer de Klant toestemming heeft gegeven.", "5.3 Photos may be used for promotion on the website, Instagram, Facebook or other marketing materials if they cannot be linked to a person or the Customer has consented."),
    t("5.4 De Klant kan voorafgaand aan de opdracht aangeven dat foto’s niet promotioneel gebruikt mogen worden. In dat geval gebruikt Slijpmaat de foto’s alleen intern.", "5.4 Before a job starts, the Customer can ask Slijpmaat to exclude photos from promotional use. In that case, Slijpmaat uses them only internally."),
  ] },
  { heading: t("Artikel 6 - Met wie deelt Slijpmaat persoonsgegevens?", "Article 6 – Who does Slijpmaat share personal data with?"), paragraphs: [
    t("Slijpmaat verkoopt geen persoonsgegevens aan derden.", "Slijpmaat does not sell personal data to third parties."),
    t("Slijpmaat kan persoonsgegevens delen met of laten verwerken door diensten die nodig zijn voor de bedrijfsvoering, zoals:", "Slijpmaat may share personal data with, or have it processed by, services needed to run the business, such as:"),
    t("- e-maildiensten, zoals Outlook of Microsoft;", "- email services such as Outlook or Microsoft;"), t("- WhatsApp Business of Meta-diensten voor klantcontact;", "- WhatsApp Business or Meta services for customer contact;"),
    t("- Google Forms, Google Sheets of Google Drive voor aanmelding, planning en administratie;", "- Google Forms, Google Sheets or Google Drive for submissions, scheduling and administration;"),
    t("- betaal- of bankdiensten voor betaalverzoeken en betalingen;", "- payment or banking services for payment requests and payments;"), t("- boekhoudkundige of administratieve diensten;", "- bookkeeping or administrative services;"),
    t("- website- of hostingdiensten, zoals de aanbieder van de website;", "- website or hosting services, such as the website provider;"),
    t("- socialmediaplatforms wanneer de Klant via social media contact opneemt of wanneer beeldmateriaal wordt geplaatst;", "- social media platforms when the Customer contacts Slijpmaat on social media or when images are published;"),
    t("- bevoegde instanties wanneer Slijpmaat wettelijk verplicht is gegevens te delen.", "- competent authorities when Slijpmaat is legally required to share data."),
    t("Met partijen die namens Slijpmaat persoonsgegevens verwerken, maakt Slijpmaat waar nodig afspraken over beveiliging en vertrouwelijkheid.", "Where required, Slijpmaat makes security and confidentiality arrangements with parties that process personal data on its behalf."),
  ] },
  { heading: t("Artikel 7 - Hoe lang bewaart Slijpmaat persoonsgegevens?", "Article 7 – How long does Slijpmaat keep personal data?"), paragraphs: [
    t("Slijpmaat bewaart persoonsgegevens niet langer dan nodig is voor het doel waarvoor de gegevens zijn verzameld, tenzij een wettelijke bewaartermijn geldt.", "Slijpmaat keeps personal data only as long as needed for the purpose for which it was collected, unless a statutory retention period applies."),
    t("Slijpmaat hanteert in principe de volgende bewaartermijnen:", "Slijpmaat generally applies the following retention periods:"),
    t("- klant- en opdrachtgegevens: tot maximaal 2 jaar na de laatste opdracht, tenzij langer nodig is voor administratie, klachten of geschillen;", "- customer and job data: up to 2 years after the last job, unless needed for longer for administration, complaints or disputes;"),
    t("- facturen, betaalgegevens en administratieve gegevens: 7 jaar, voor zover dit nodig is op basis van fiscale bewaarplichten;", "- invoices, payment details and administrative records: 7 years where required by tax retention obligations;"),
    t("- WhatsApp- en e-mailcommunicatie: tot maximaal 2 jaar na de laatste relevante communicatie, tenzij langer nodig is voor klachten, bewijs of administratie;", "- WhatsApp and email communications: up to 2 years after the last relevant communication, unless needed for longer for complaints, evidence or administration;"),
    t("- foto’s van messen voor interne controle en klachtenafhandeling: tot maximaal 12 maanden na afronding van de opdracht, tenzij langer nodig is vanwege een klacht, schadeclaim of geschil;", "- photos of knives for internal checks and complaints: up to 12 months after job completion, unless needed for longer because of a complaint, claim or dispute;"),
    t("- promotioneel beeldmateriaal waarvoor toestemming is gegeven: totdat de toestemming wordt ingetrokken of totdat Slijpmaat het materiaal niet langer gebruikt;", "- promotional images used with consent: until consent is withdrawn or Slijpmaat stops using the material;"),
    t("- gegevens van personen die contact opnemen maar geen opdracht plaatsen: tot maximaal 12 maanden na het laatste contactmoment.", "- data of people who contact Slijpmaat and place no order: up to 12 months after the last contact."),
    t("Wanneer gegevens niet langer nodig zijn, verwijdert of anonimiseert Slijpmaat deze waar redelijkerwijs mogelijk.", "When data is no longer needed, Slijpmaat deletes or anonymises it where reasonably possible."),
  ] },
  { heading: t("Artikel 8 - Beveiliging", "Article 8 – Security"), paragraphs: [
    t("Slijpmaat neemt passende technische en organisatorische maatregelen om persoonsgegevens te beschermen tegen verlies, misbruik, onbevoegde toegang en ongewenste openbaarmaking.", "Slijpmaat takes appropriate technical and organisational measures to protect personal data from loss, misuse, unauthorised access and unwanted disclosure."),
    t("Voorbeelden hiervan zijn:", "Examples include:"), t("- toegang tot klantgegevens beperken tot personen die deze nodig hebben;", "- limiting access to people who need the customer data;"),
    t("- gebruik van beveiligde accounts en wachtwoorden;", "- using secure accounts and passwords;"), t("- zorgvuldig omgaan met foto’s, formulieren en klantcommunicatie;", "- handling photos, forms and customer communications carefully;"),
    t("- geen onnodige persoonsgegevens publiceren;", "- avoiding unnecessary publication of personal data;"), t("- het verwijderen of anonimiseren van gegevens zodra deze niet meer nodig zijn.", "- deleting or anonymising data once it is no longer needed."),
  ] },
  { heading: t("Artikel 9 - Rechten van de Klant", "Article 9 – Customer rights"), paragraphs: [
    t("De Klant heeft op grond van de AVG verschillende rechten. De Klant kan Slijpmaat vragen om:", "The Customer can exercise the following rights with Slijpmaat under the GDPR:"),
    t("- inzage in de persoonsgegevens die Slijpmaat verwerkt;", "- access to the personal data Slijpmaat processes;"),
    t("- correctie van onjuiste of onvolledige gegevens;", "- correction of inaccurate or incomplete data;"),
    t("- verwijdering van persoonsgegevens;", "- erasure of personal data;"),
    t("- beperking van de verwerking;", "- restriction of processing;"),
    t("- overdracht van gegevens, voor zover van toepassing;", "- data portability where applicable;"),
    t("- bezwaar tegen verwerking op basis van gerechtvaardigd belang;", "- objection to processing based on legitimate interest;"),
    t("- intrekking van eerder gegeven toestemming.", "- withdrawal of previously given consent."),
    t("Een verzoek kan worden gestuurd naar slijpmaat@outlook.com. Slijpmaat reageert in principe binnen één maand na ontvangst van het verzoek. Indien een verzoek complex is of wanneer meerdere verzoeken zijn gedaan, kan deze termijn volgens de AVG worden verlengd.", "Send requests to slijpmaat@outlook.com. Slijpmaat generally responds within one month after receiving a request. The GDPR allows this period to be extended for complex or multiple requests."),
    t("Slijpmaat kan vragen om aanvullende informatie om te controleren of het verzoek door de juiste persoon wordt gedaan.", "Slijpmaat may ask for additional information to verify the identity of the person making the request."),
  ] },
  { heading: t("Artikel 10 - Marketing en klantcontact", "Article 10 – Marketing and customer contact"), paragraphs: [
    t("10.1 Slijpmaat gebruikt contactgegevens voor communicatie over lopende opdrachten, vragen, betalingen en serviceberichten.", "10.1 Slijpmaat uses contact details to communicate about active jobs, enquiries, payments and service messages."),
    t("10.2 Slijpmaat mag klanten die eerder een bestelling hebben geplaatst benaderen met marketingberichten, acties of promotionele berichten over vergelijkbare diensten. Dit gebeurt alleen wanneer dit wettelijk is toegestaan.", "10.2 Slijpmaat may contact existing customers with marketing messages, offers or promotions about similar services where the law permits."),
    t("10.3 De Klant kan zich altijd afmelden voor marketingberichten door dit via WhatsApp of e-mail aan Slijpmaat door te geven.", "10.3 The Customer can opt out of marketing messages at any time by telling Slijpmaat on WhatsApp or by email."),
  ] },
  { heading: t("Artikel 11 - Website en cookies", "Article 11 – Website and cookies"), paragraphs: [
    t("11.1 De website gebruikt functionele browseropslag om de cookievoorkeur van de bezoeker te onthouden. Deze opslag is nodig om de gekozen instelling uit te voeren. De cookievoorkeur wordt maximaal 6 maanden bewaard en daarna opnieuw gevraagd.", "11.1 The website uses functional browser storage to remember the visitor’s cookie preference. This storage is needed to apply the chosen setting. The site stores the preference for up to 6 months and then asks again."),
    t("11.2 Slijpmaat gebruikt Google Analytics 4 met Advanced Consent Mode. De Google Analytics-tag wordt bij ieder bezoek geladen met Analytics-opslag standaard geweigerd. Zolang geen toestemming is gegeven, plaatst of leest Google Analytics geen Analytics-cookies en verstuurt de tag beperkte metingen zonder cookie-ID. Deze metingen kunnen onder meer de bezochte pagina, het tijdstip, de verwijzende pagina, globale locatie, browser- en apparaatgegevens en de toestemmingsstatus bevatten.", "11.2 Slijpmaat uses Google Analytics 4 with Advanced Consent Mode. The Analytics tag loads on every visit with analytics storage denied by default. Until consent is given, Google Analytics does not set or read Analytics cookies. The tag sends limited measurements without a cookie ID. These may include the page visited, time, referring page, approximate location, browser and device data, and consent status."),
    t("11.3 Na actieve toestemming mag Google Analytics de cookies _ga en _ga_<meet-ID> plaatsen om bezoekers en sessies van elkaar te onderscheiden en completere gebruiksstatistieken te leveren. Slijpmaat beperkt de levensduur van deze cookies tot maximaal 90 dagen.", "11.3 After the visitor actively consents, Google Analytics may set the _ga and _ga_<measurement-ID> cookies to distinguish visitors and sessions and provide fuller usage statistics. Slijpmaat limits these cookies to 90 days."),
    t("11.4 Slijpmaat heeft advertentieopslag, Google Signals en advertentiepersonalisatie voor deze implementatie uitgeschakeld. De Analytics-gegevens worden niet gebruikt om op de website gepersonaliseerde advertenties te tonen. Slijpmaat meet daarnaast algemene contact- en aanvraagacties, maar stuurt daarbij geen namen, adressen, telefoonnummers, e-mailadressen of vrije berichttekst naar Google Analytics.", "11.4 Slijpmaat has disabled advertising storage, Google Signals and ad personalisation in this implementation. Analytics data is not used to show personalised advertising on the website. Slijpmaat also measures general contact and enquiry actions, without sending names, addresses, telephone numbers, email addresses or free-text messages to Google Analytics."),
    t("11.5 De bezoeker kan Analytics-cookies weigeren zonder verlies van de normale websitefuncties. In dat geval blijft alleen de beperkte cookieloze meting uit artikel 11.2 actief. Een eerder gegeven keuze kan via “Cookievoorkeuren” in de footer worden gewijzigd. Bij intrekking schakelt de website Analytics-opslag uit en probeert zij bestaande Google Analytics-cookies te verwijderen.", "11.5 Visitors can decline Analytics cookies and retain normal website functionality. In that case, only the limited cookieless measurement in article 11.2 remains active. Visitors can change their choice through ‘Cookie preferences’ in the footer. If consent is withdrawn, the website disables analytics storage and attempts to remove existing Google Analytics cookies."),
    t("11.6 Externe diensten, zoals WhatsApp, Google Maps en socialmediaplatforms, kunnen eigen cookies of vergelijkbare technieken gebruiken nadat de bezoeker bewust naar die externe dienst doorklikt.", "11.6 External services such as WhatsApp, Google Maps and social media platforms may use their own cookies or similar technology after the visitor deliberately follows a link to those services."),
  ] },
  { heading: t("Artikel 12 - Minderjarigen", "Article 12 – Minors"), paragraphs: [t("Slijpmaat richt haar diensten niet specifiek op minderjarigen. Indien een minderjarige gebruik wil maken van de diensten van Slijpmaat, moet hiervoor toestemming zijn van een ouder of wettelijke vertegenwoordiger.", "Slijpmaat does not specifically target its services at minors. A minor who wishes to use Slijpmaat’s services needs permission from a parent or legal representative.")] },
  { heading: t("Artikel 13 - Wijzigingen in deze privacyverklaring", "Article 13 – Changes to this privacy notice"), paragraphs: [t("Slijpmaat mag deze privacyverklaring wijzigen wanneer de dienstverlening, wetgeving of gebruikte systemen veranderen. De meest recente versie wordt beschikbaar gesteld via de website of op verzoek toegestuurd.", "Slijpmaat may update this privacy notice when its services, the law or the systems it uses change. The latest version is available on the website or on request.")] },
  { heading: t("Artikel 14 - Vragen of klachten", "Article 14 – Questions and complaints"), paragraphs: [
    t("Voor vragen over deze privacyverklaring of over de verwerking van persoonsgegevens kan contact worden opgenomen via slijpmaat@outlook.com.", "For questions about this privacy notice or the processing of personal data, email slijpmaat@outlook.com."),
    t("De Klant heeft daarnaast het recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens wanneer de Klant vindt dat Slijpmaat niet zorgvuldig met persoonsgegevens omgaat.", "The Customer also has the right to complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) if they believe Slijpmaat has mishandled their personal data."),
  ] },
];

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const { t } = useTranslation();
  return (
    <LegalDocumentPage
      title={t("Privacyverklaring Slijpmaat", "Slijpmaat privacy notice")}
      subtitle={t("Versie 1.2 · Utrecht · oktober 2026", "English translation · Version 1.2 · Utrecht · October 2026")}
      sections={getSections(t)}
      onNavigate={onNavigate}
    />
  );
};
