import { mkdir, writeFile, copyFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { routeSeo } from "./route-seo.mjs";
import { longDistanceSeo, longDistanceRegionOriginIds } from "./long-distance-seo.mjs";
import { travelGuideContent } from "./travel-guide-content.mjs";
import { editorialContributionLocale } from "./travel-guide-contribution-locales.mjs";
import { borderPassportArticle, borderPassportSources } from "./border-passports-article.mjs";
import { carSanctionsArticle, carSanctionsSources } from "./car-sanctions-article.mjs";
import { ikeaKidsArticle, ikeaKidsProducts, ikeaKidsSources } from "./ikea-kids-customs-article.mjs";
import { cashSixtyArticle, cashSixtySources } from "./cash-eur60-border-article.mjs";
import { cashStoryImageLabels } from "./travel-guide-cash-image-labels.mjs";
import { routeExtras } from "./route-extras.mjs";
import { airportHubLinks } from "./airport-hub-links.mjs";
import { bookingTrustContent, routeOfficialSources, reverseRoutePages } from "./booking-trust-content.mjs";
import { fleetCatalog, fleetCopy, routeScenes, reverseJourneyCopy } from "./fleet-showcase.mjs";
import { additionalLocales } from "./fr-de-localization.mjs";
import { geoAirports } from "./geo-airports.mjs";
import { geoCities } from "./geo-cities.mjs";
import { geoLocale } from "./geo-locales.mjs";
import { heritageRoutePhotos, heritagePhotoByCountry } from "./heritage-route-photos.mjs";
import { belarusDestinations } from "./belarus-destinations.mjs";
import { destinationLocale } from "./destination-locales.mjs";
import { sourceCountryContext, destinationZoneContext, routeModeContext } from "./route-pair-context.mjs";
import { locationCatalog, locationLabels } from "./booking-locations.mjs";
import { bookingPopupUi } from "./booking-popup-i18n.mjs";
import { dirname, join } from "node:path";

const out = new URL("./dist/", import.meta.url).pathname;
const base = "https://bycomfortline.com";
const seoLastmod = "2026-11-03";
const photoLastmod = "2026-11-03";
const phoneDisplay = "+375 29 155 27 76";
const phoneHref = "+375291552776";
const email = "info@comfortline.by";

const destinationLabels = {
  de: "Minsk, Belarus",
  fr: "Minsk, Biélorussie",
  en: "Minsk, Belarus",
  ru: "Минск, Беларусь",
  pl: "Mińsk, Białoruś",
  lt: "Minskas, Baltarusija",
  lv: "Minska, Baltkrievija"
};

const routes = {
  vilnius: { distance: "≈ 175 km", time: "2.5–5 h", airport: "VNO" },
  warsaw: { distance: "≈ 550 km", time: "6–9 h", airport: "WAW / WMI" },
  riga: { distance: "≈ 470 km", time: "5–8 h", airport: "RIX" },
};

const locale = {
  en: {
    code: "en", locale: "en_US", label: "English", home: "/en/",
    nav: { routes: "Routes", service: "How it works", faq: "Questions", contact: "Contact" },
    kicker: "Private international transfers • since 2015",
    hubTitle: "Private transfers to Minsk from Vilnius, Warsaw and Riga",
    hubDescription: "ComfortLine arranges private, door-to-door road transfers from Lithuania, Poland and Latvia to Minsk. Choose your pickup location, book a vehicle for your group and agree on the details in advance.",
    routesTitle: "Choose your transfer route to Minsk",
    routesLead: "Plan your journey to Minsk from Vilnius, Warsaw or Riga, with city or airport pickup and a private car for your group.",
    cardCta: "Explore this transfer",
    trust: ["Licensed transport provider", "Private vehicle for your group", "Child seats on request"],
    facts: { distance: "Distance", time: "Travel time", note: "indicative; traffic and border checks can change it", airport: "Airports" },
    routeNames: { vilnius: "Vilnius – Minsk", warsaw: "Warsaw – Minsk", riga: "Riga – Minsk" },
    fromNames: { vilnius: "Vilnius", warsaw: "Warsaw", riga: "Riga" },
    slugs: { vilnius: "vilnius-minsk-transfer", warsaw: "warsaw-minsk-transfer", riga: "riga-minsk-transfer" },
    routeTitle: key => routeSeo.en[key].h1,
    routeDescriptions: {
      vilnius: "Private car from Vilnius city or Vilnius Airport VNO to a Minsk address, with an agreed pickup plan and assistance with luggage.",
      warsaw: "Private transfer from Warsaw, Chopin Airport WAW or Modlin Airport WMI to your address in Minsk.",
      riga: "Individual car from Riga or Riga Airport RIX to Minsk, with a planned pickup and the vehicle reserved for your group.",
    },
    serviceTitle: "Your journey, planned around you",
    services: [
      ["Pickup at your address", "We agree on where and when to meet, including at airports."],
      ["Just your own group", "Travel without sharing a vehicle with unrelated passengers."],
      ["Room for your luggage", "Discuss sedan, minivan or larger vehicle options when booking."],
      ["Trip coordination", "Our coordinator helps arrange pickup and stays in touch about the journey."],
    ],
    stepsTitle: "How to arrange your transfer",
    steps: [["01", "Send your route", "Tell us the addresses, date, travellers and luggage."], ["02", "Get a quote", "We discuss a suitable vehicle, price and pickup time."], ["03", "Travel door to door", "Meet your driver at the agreed location and travel to your destination."]],
    formTitle: "Request a transfer quote",
    formLead: "Send the details by email or call; we will confirm the route, availability and price.",
    fields: { from: "From", to: "To", date: "Date and time", passengers: "Passengers", phone: "Contact phone" },
    fieldValues: { to: "Minsk", fromPlaceholder: "City, airport or address", passengers: "e.g. 3 adults and a child", phone: "+..." },
    submit: "Send an enquiry", call: "Call us", emailLabel: "Send an email", formNote: "The button opens a pre-filled message in your email app.",
    faqTitle: "Frequently asked questions",
    faqs: [
      ["How much does a private transfer cost?", "Prices depend on the date, pickup and drop-off points, vehicle and group size. We agree on the quote before your journey."],
      ["Do border checks affect the journey time?", "Yes. Any stated duration is an estimate. Checkpoint operation, queues and border regulations can change without notice."],
      ["Can you meet me at an airport?", "Airport pickups can be requested. Please share the airport, flight number and arrival time."],
      ["Can I request child seats or more luggage space?", "Yes, share children's ages and baggage details in advance so we can discuss a suitable vehicle."],
    ],
    otherTitle: "Other routes to Minsk",
    footerText: "Private transfers between Belarus and European cities. Operating since 2015.",
    license: "Transport provider: Murashko Andrey Antonovich · licence No. 02190/1-85358 · UNP 193255422",
    rights: "All rights reserved.",
  },
  ru: {
    code: "ru", locale: "ru_BY", label: "Русский", home: "/ru/",
    nav: { routes: "Маршруты", service: "Как проходит поездка", faq: "Вопросы", contact: "Контакты" },
    kicker: "Международный трансфер • с 2015 года",
    hubTitle: "Частный трансфер в Минск из Вильнюса, Варшавы и Риги",
    hubDescription: "Персональное такси до адреса в Минске из Литвы, Польши и Латвии. Только ваша компания в автомобиле, согласованная подача и поддержка менеджера 24/7.",
    routesTitle: "Выберите маршрут в Минск",
    routesLead: "Поездка от двери до двери — без пересадок, общего расписания и попутчиков.",
    cardCta: "Подробнее о маршруте",
    trust: ["Лицензированный перевозчик", "Машина только для вас", "Детские кресла по запросу"],
    facts: { distance: "Расстояние", time: "Время в пути", note: "с учётом дорожной ситуации и границы", airport: "Аэропорты" },
    routeNames: { vilnius: "Вильнюс — Минск", warsaw: "Варшава — Минск", riga: "Рига — Минск" },
    fromNames: { vilnius: "Вильнюс", warsaw: "Варшава", riga: "Рига" },
    slugs: { vilnius: "vilnius-minsk-transfer", warsaw: "warsaw-minsk-transfer", riga: "riga-minsk-transfer" },
    routeTitle: key => `${locale.ru.routeNames[key]}: частный трансфер и такси`,
    routeDescriptions: {
      vilnius: "Встречаем по адресу в Вильнюсе или в аэропорту VNO и доставляем до нужного адреса в Минске. Индивидуальный автомобиль, помощь с багажом и согласованное время подачи.",
      warsaw: "Забираем по адресу в Варшаве, в аэропорту Шопена WAW или Модлин WMI и доставляем прямо в Минск. Удобно для семьи, деловой поездки и большого багажа.",
      riga: "Встречаем в Риге или аэропорту RIX и везём без пересадок до адреса в Минске. Маршрут и время выезда согласуем с учётом ваших планов.",
    },
    serviceTitle: "Спокойная поездка от двери до двери",
    services: [
      ["Точная подача", "Водитель приезжает к согласованному адресу или встречает в аэропорту."],
      ["Один автомобиль", "Вы едете только своей компанией — без подсадки других пассажиров."],
      ["Подходящий класс", "Седан, минивэн или микроавтобус под количество пассажиров и багажа."],
      ["Связь 24/7", "Менеджер координирует подачу и остаётся на связи по маршруту."],
    ],
    stepsTitle: "Как заказать трансфер",
    steps: [["01", "Оставьте маршрут", "Сообщите адреса, дату, время, пассажиров и багаж."], ["02", "Получите расчёт", "Мы согласуем автомобиль, стоимость и время выезда."], ["03", "Доедьте до адреса", "Водитель встретит вас и доставит без пересадок."]],
    formTitle: "Рассчитать поездку",
    formLead: "Отправьте детали по email или позвоните — менеджер подтвердит возможность и стоимость.",
    fields: { from: "Откуда", to: "Куда", date: "Дата и время", passengers: "Пассажиры", phone: "Телефон для связи" },
    fieldValues: { to: "Минск", fromPlaceholder: "Город, аэропорт или адрес", passengers: "Например, 3 взрослых и ребёнок", phone: "+375 …" },
    submit: "Отправить запрос", call: "Позвонить", emailLabel: "Написать на email", formNote: "Кнопка откроет подготовленное письмо в вашей почтовой программе.",
    faqTitle: "Частые вопросы",
    faqs: [
      ["Сколько стоит частный трансфер?", "Стоимость зависит от точки подачи, даты, класса автомобиля и количества пассажиров. Итоговую цену согласуем до поездки."],
      ["Время на границе входит в расчёт маршрута?", "Указанное время ориентировочное. Очередь и продолжительность пограничного контроля меняются, поэтому точное время прибытия гарантировать невозможно."],
      ["Можно заказать встречу в аэропорту?", "Да. Укажите аэропорт, номер рейса и время прилёта — согласуем удобное место встречи."],
      ["Есть ли детские кресла и место для большого багажа?", "Да, сообщите возраст ребёнка и объём багажа при заказе. Мы подберём подходящий автомобиль и оснащение."],
    ],
    otherTitle: "Другие направления",
    footerText: "Индивидуальные трансферы между Беларусью и Европой. Работаем с 2015 года.",
    license: "ИП Мурашко Андрей Антонович · лицензия № 02190/1-85358 · УНП 193255422",
    rights: "Все права защищены.",
  },
  pl: {
    code: "pl", locale: "pl_PL", label: "Polski", home: "/pl/",
    nav: { routes: "Trasy", service: "Jak wygląda przejazd", faq: "Pytania", contact: "Kontakt" },
    kicker: "Transfer międzynarodowy • od 2015 roku",
    hubTitle: "Prywatny transfer do Mińska z Wilna, Warszawy i Rygi",
    hubDescription: "Taksówka pod wskazany adres w Mińsku z Litwy, Polski lub Łotwy. Samochód wyłącznie dla Państwa grupy, uzgodniona godzina odbioru i całodobowy kontakt z koordynatorem.",
    routesTitle: "Wybierz trasę do Mińska",
    routesLead: "Przejazd od drzwi do drzwi — bez przesiadek, rozkładu jazdy i obcych pasażerów.",
    cardCta: "Zobacz szczegóły trasy",
    trust: ["Licencjonowany przewoźnik", "Samochód tylko dla Państwa", "Foteliki dziecięce na życzenie"],
    facts: { distance: "Odległość", time: "Czas przejazdu", note: "zależnie od drogi i odprawy granicznej", airport: "Lotniska" },
    routeNames: { vilnius: "Wilno – Mińsk", warsaw: "Warszawa – Mińsk", riga: "Ryga – Mińsk" },
    fromNames: { vilnius: "Wilno", warsaw: "Warszawa", riga: "Ryga" },
    slugs: { vilnius: "wilno-minsk-transfer", warsaw: "warszawa-minsk-transfer", riga: "ryga-minsk-transfer" },
    routeTitle: key => `${locale.pl.routeNames[key]}: prywatny transfer i taksówka`,
    routeDescriptions: {
      vilnius: "Odbieramy spod wskazanego adresu w Wilnie lub z lotniska VNO i dowozimy bezpośrednio do Mińska. Prywatny samochód, pomoc z bagażem i uzgodniona godzina odbioru.",
      warsaw: "Odbiór w Warszawie, na Lotnisku Chopina WAW lub w Modlinie WMI i bezpośredni przejazd do Mińska. Wygodnie dla rodziny, podróży służbowej i większego bagażu.",
      riga: "Odbieramy w Rydze lub na lotnisku RIX i jedziemy bez przesiadek pod wskazany adres w Mińsku. Trasę i godzinę wyjazdu dopasujemy do Państwa planów.",
    },
    serviceTitle: "Spokojna podróż od drzwi do drzwi",
    services: [["Punktualny odbiór", "Kierowca przyjeżdża pod uzgodniony adres lub odbiera z lotniska."], ["Prywatny samochód", "Podróżują Państwo tylko we własnej grupie, bez dodatkowych pasażerów."], ["Dopasowana klasa", "Sedan, minivan lub bus odpowiedni do liczby osób i bagażu."], ["Kontakt 24/7", "Koordynator nadzoruje odbiór i pozostaje w kontakcie podczas podróży."]],
    stepsTitle: "Jak zamówić transfer",
    steps: [["01", "Podaj trasę", "Prześlij adresy, datę, godzinę, liczbę pasażerów i bagaż."], ["02", "Odbierz wycenę", "Uzgodnimy samochód, cenę oraz najlepszą godzinę wyjazdu."], ["03", "Jedź pod wskazany adres", "Kierowca odbierze Państwa i dowiezie bez przesiadek."]],
    formTitle: "Poproś o wycenę",
    formLead: "Wyślij szczegóły e-mailem lub zadzwoń — potwierdzimy dostępność i cenę.",
    fields: { from: "Skąd", to: "Dokąd", date: "Data i godzina", passengers: "Pasażerowie", phone: "Telefon kontaktowy" },
    fieldValues: { to: "Mińsk", fromPlaceholder: "Miasto, lotnisko lub adres", passengers: "Np. 3 dorosłych i dziecko", phone: "+48 …" },
    submit: "Wyślij zapytanie", call: "Zadzwoń", emailLabel: "Napisz e-mail", formNote: "Przycisk otworzy gotową wiadomość w domyślnym programie pocztowym.",
    faqTitle: "Najczęstsze pytania",
    faqs: [["Ile kosztuje prywatny transfer?", "Cena zależy od miejsca odbioru, daty, klasy samochodu i liczby pasażerów. Ostateczną kwotę uzgadniamy przed podróżą."], ["Czy czas na granicy jest wliczony w czas trasy?", "Podany czas jest orientacyjny. Kolejka i odprawa graniczna mogą się zmieniać, dlatego nie możemy zagwarantować dokładnej godziny przyjazdu."], ["Czy można zamówić odbiór z lotniska?", "Tak. Prosimy podać lotnisko, numer rejsu i godzinę przylotu — uzgodnimy wygodne miejsce spotkania."], ["Czy są foteliki dziecięce i miejsce na duży bagaż?", "Tak. Przy zamówieniu prosimy podać wiek dziecka i ilość bagażu, aby dobrać odpowiedni samochód i wyposażenie."]],
    otherTitle: "Pozostałe trasy",
    footerText: "Prywatne transfery między Białorusią a Europą. Działamy od 2015 roku.",
    license: "Przewoźnik: Murashko Andrey Antonovich · licencja nr 02190/1-85358 · UNP 193255422",
    rights: "Wszelkie prawa zastrzeżone.",
  },
  lt: {
    code: "lt", locale: "lt_LT", label: "Lietuvių", home: "/lt/",
    nav: { routes: "Maršrutai", service: "Kaip vyksta kelionė", faq: "Klausimai", contact: "Kontaktai" },
    kicker: "Tarptautinis pervežimas • nuo 2015 m.",
    hubTitle: "Privatus pervežimas į Minską iš Vilniaus, Varšuvos ir Rygos",
    hubDescription: "Taksi iki nurodyto adreso Minske iš Lietuvos, Lenkijos ar Latvijos. Automobilis tik jūsų grupei, suderintas paėmimo laikas ir koordinatoriaus pagalba visą parą.",
    routesTitle: "Pasirinkite maršrutą į Minską",
    routesLead: "Kelionė nuo durų iki durų — be persėdimų, tvarkaraščių ir pašalinių keleivių.",
    cardCta: "Maršruto informacija",
    trust: ["Licencijuotas vežėjas", "Automobilis tik jums", "Vaikiškos kėdutės pagal užsakymą"],
    facts: { distance: "Atstumas", time: "Kelionės trukmė", note: "priklauso nuo eismo ir sienos kontrolės", airport: "Oro uostai" },
    routeNames: { vilnius: "Vilnius–Minskas", warsaw: "Varšuva–Minskas", riga: "Ryga–Minskas" },
    fromNames: { vilnius: "Vilnius", warsaw: "Varšuva", riga: "Ryga" },
    slugs: { vilnius: "vilnius-minskas-pervezimas", warsaw: "varsuva-minskas-pervezimas", riga: "ryga-minskas-pervezimas" },
    routeTitle: key => `${locale.lt.routeNames[key]}: privatus pervežimas ir taksi`,
    routeDescriptions: {
      vilnius: "Paimame nurodytu adresu Vilniuje arba Vilniaus oro uoste VNO ir nuvežame tiesiai į Minską. Privatus automobilis, pagalba su bagažu ir iš anksto suderintas paėmimo laikas.",
      warsaw: "Paimame Varšuvoje, Šopeno oro uoste WAW arba Modlino oro uoste WMI ir nuvežame tiesiai į Minską. Patogu šeimai, verslo kelionei ir didesniam bagažui.",
      riga: "Paimame Rygoje arba oro uoste RIX ir be persėdimų nuvežame nurodytu adresu Minske. Maršrutą ir išvykimo laiką suderiname pagal jūsų planus.",
    },
    serviceTitle: "Rami kelionė nuo durų iki durų",
    services: [["Sutartas paėmimas", "Vairuotojas atvyksta nurodytu adresu arba pasitinka oro uoste."], ["Privatus automobilis", "Keliaujate tik su savo grupe, be kitų keleivių."], ["Tinkamas automobilis", "Sedanas, minivenas ar mikroautobusas pagal keleivių ir bagažo kiekį."], ["Ryšys visą parą", "Koordinatorius prižiūri paėmimą ir lieka pasiekiamas kelionės metu."]],
    stepsTitle: "Kaip užsakyti pervežimą",
    steps: [["01", "Nurodykite maršrutą", "Atsiųskite adresus, datą, laiką, keleivių ir bagažo informaciją."], ["02", "Gaukite pasiūlymą", "Suderinsime automobilį, kainą ir tinkamiausią išvykimo laiką."], ["03", "Keliaukite iki adreso", "Vairuotojas pasitiks ir nuveš be persėdimų."]],
    formTitle: "Gauti kelionės kainą",
    formLead: "Atsiųskite informaciją el. paštu arba paskambinkite — patvirtinsime galimybę ir kainą.",
    fields: { from: "Iš kur", to: "Į kur", date: "Data ir laikas", passengers: "Keleiviai", phone: "Kontaktinis telefonas" },
    fieldValues: { to: "Minskas", fromPlaceholder: "Miestas, oro uostas arba adresas", passengers: "Pvz., 3 suaugusieji ir vaikas", phone: "+370 …" },
    submit: "Siųsti užklausą", call: "Skambinti", emailLabel: "Rašyti el. paštu", formNote: "Mygtukas atvers paruoštą laišką jūsų el. pašto programoje.",
    faqTitle: "Dažniausi klausimai",
    faqs: [["Kiek kainuoja privatus pervežimas?", "Kaina priklauso nuo paėmimo vietos, datos, automobilio klasės ir keleivių skaičiaus. Galutinę kainą suderiname prieš kelionę."], ["Ar pasienyje praleistas laikas įskaičiuotas?", "Nurodyta trukmė yra orientacinė. Eilės ir pasienio kontrolės trukmė keičiasi, todėl tikslaus atvykimo laiko garantuoti negalime."], ["Ar galima užsakyti paėmimą oro uoste?", "Taip. Nurodykite oro uostą, skrydžio numerį ir atvykimo laiką — suderinsime patogią susitikimo vietą."], ["Ar yra vaikiškų kėdučių ir vietos dideliam bagažui?", "Taip. Užsakydami nurodykite vaiko amžių ir bagažo kiekį, kad parinktume tinkamą automobilį ir įrangą."]],
    otherTitle: "Kiti maršrutai",
    footerText: "Privatūs pervežimai tarp Baltarusijos ir Europos. Dirbame nuo 2015 m.",
    license: "Vežėjas: Murashko Andrey Antonovich · licencija Nr. 02190/1-85358 · UNP 193255422",
    rights: "Visos teisės saugomos.",
  },
  lv: {
    code: "lv", locale: "lv_LV", label: "Latviešu", home: "/lv/",
    nav: { routes: "Maršruti", service: "Kā notiek brauciens", faq: "Jautājumi", contact: "Kontakti" },
    kicker: "Starptautisks transfērs • kopš 2015. gada",
    hubTitle: "Privāts transfērs uz Minsku no Viļņas, Varšavas un Rīgas",
    hubDescription: "Taksometrs līdz norādītajai adresei Minskā no Lietuvas, Polijas vai Latvijas. Auto tikai jūsu grupai, saskaņots saņemšanas laiks un koordinatora atbalsts visu diennakti.",
    routesTitle: "Izvēlieties maršrutu uz Minsku",
    routesLead: "Brauciens no durvīm līdz durvīm — bez pārsēšanās, grafika un citiem pasažieriem.",
    cardCta: "Skatīt maršruta informāciju",
    trust: ["Licencēts pārvadātājs", "Auto tikai jums", "Bērnu sēdeklīši pēc pieprasījuma"],
    facts: { distance: "Attālums", time: "Brauciena laiks", note: "atkarībā no satiksmes un robežkontroles", airport: "Lidostas" },
    routeNames: { vilnius: "Viļņa–Minska", warsaw: "Varšava–Minska", riga: "Rīga–Minska" },
    fromNames: { vilnius: "Viļņa", warsaw: "Varšava", riga: "Rīga" },
    slugs: { vilnius: "vilna-minska-transfers", warsaw: "varsava-minska-transfers", riga: "riga-minska-transfers" },
    routeTitle: key => `${locale.lv.routeNames[key]}: privāts transfērs un taksometrs`,
    routeDescriptions: {
      vilnius: "Saņemam norādītajā adresē Viļņā vai lidostā VNO un nogādājam tieši uz Minsku. Privāts auto, palīdzība ar bagāžu un iepriekš saskaņots saņemšanas laiks.",
      warsaw: "Saņemam Varšavā, Šopēna lidostā WAW vai Modlinas lidostā WMI un nogādājam tieši uz Minsku. Ērti ģimenei, darījumu braucienam un lielākai bagāžai.",
      riga: "Saņemam Rīgā vai lidostā RIX un bez pārsēšanās nogādājam norādītajā adresē Minskā. Maršrutu un izbraukšanas laiku pielāgojam jūsu plāniem.",
    },
    serviceTitle: "Mierīgs brauciens no durvīm līdz durvīm",
    services: [["Saskaņota saņemšana", "Vadītājs ierodas norādītajā adresē vai sagaida lidostā."], ["Privāts auto", "Braucat tikai savā grupā, bez citiem pasažieriem."], ["Piemērots auto", "Sedans, minivens vai mikroautobuss atbilstoši pasažieru un bagāžas skaitam."], ["Saziņa visu diennakti", "Koordinators pārrauga saņemšanu un ir sasniedzams brauciena laikā."]],
    stepsTitle: "Kā pasūtīt transfēru",
    steps: [["01", "Norādiet maršrutu", "Nosūtiet adreses, datumu, laiku, pasažieru un bagāžas informāciju."], ["02", "Saņemiet piedāvājumu", "Saskaņosim automašīnu, cenu un piemērotāko izbraukšanas laiku."], ["03", "Brauciet līdz adresei", "Vadītājs jūs sagaidīs un nogādās bez pārsēšanās."]],
    formTitle: "Saņemt brauciena cenu",
    formLead: "Nosūtiet informāciju e-pastā vai zvaniet — apstiprināsim pieejamību un cenu.",
    fields: { from: "No kurienes", to: "Uz kurieni", date: "Datums un laiks", passengers: "Pasažieri", phone: "Kontakttālrunis" },
    fieldValues: { to: "Minska", fromPlaceholder: "Pilsēta, lidosta vai adrese", passengers: "Piem., 3 pieaugušie un bērns", phone: "+371 …" },
    submit: "Nosūtīt pieprasījumu", call: "Zvanīt", emailLabel: "Rakstīt e-pastā", formNote: "Poga atvērs sagatavotu vēstuli jūsu e-pasta programmā.",
    faqTitle: "Biežākie jautājumi",
    faqs: [["Cik maksā privāts transfērs?", "Cena ir atkarīga no saņemšanas vietas, datuma, auto klases un pasažieru skaita. Galīgo cenu saskaņojam pirms brauciena."], ["Vai robežkontroles laiks ir iekļauts brauciena laikā?", "Norādītais laiks ir aptuvens. Rindas un robežkontroles ilgums mainās, tādēļ precīzu ierašanās laiku garantēt nevaram."], ["Vai var pasūtīt sagaidīšanu lidostā?", "Jā. Norādiet lidostu, reisa numuru un ielidošanas laiku — saskaņosim ērtu tikšanās vietu."], ["Vai ir bērnu sēdeklīši un vieta lielai bagāžai?", "Jā. Pasūtot norādiet bērna vecumu un bagāžas daudzumu, lai varam izvēlēties piemērotu auto un aprīkojumu."]],
    otherTitle: "Citi maršruti",
    footerText: "Privāti transfēri starp Baltkrieviju un Eiropu. Strādājam kopš 2015. gada.",
    license: "Pārvadātājs: Murashko Andrey Antonovich · licence Nr. 02190/1-85358 · UNP 193255422",
    rights: "Visas tiesības aizsargātas.",
  },
};

const icons = {
  pin: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s7-5.1 7-12A7 7 0 1 0 5 9c0 6.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg>',
  arrow: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  phone: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="m22 6-10 7L2 6"/></svg>',
};

function esc(value) {
  return String(value).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}


const geoPlaces = [
  ...geoAirports.map(place => ({ ...place, type: "airport" })),
  ...geoCities.map(place => ({ ...place, type: "city" }))
];
const geoIds = new Map(geoPlaces.map(place => [place.id, place]));
// All location pages are discoverable in the booking selector too.
for (const place of geoPlaces) {
  if (!locationCatalog.some(other => other.id === place.id)) {
    locationCatalog.push({ id: place.id, type: place.type, names: place.names });
  }
}
for (const lang of Object.keys(locale)) {
  const ui = locationLabels[lang];
  if (!ui) continue;
  ui.fromCities = {
    en: "Cities in Europe", ru: "Города Европы", pl: "Miasta Europy",
    lt: "Europos miestai", lv: "Eiropas pilsētas",
    de: "Städte Europas", fr: "Villes européennes"
  }[lang];
  ui.fromAirports = {
    en: "European airports", ru: "Аэропорты Европы", pl: "Lotniska Europy",
    lt: "Europos oro uostai", lv: "Eiropas lidostas",
    de: "Europäische Flughäfen", fr: "Aéroports européens"
  }[lang];
}
const geoIndexPaths = {
  en: { airport: "airport-transfers", city: "city-transfers" },
  ru: { airport: "transfery-iz-aeroportov", city: "transfery-iz-gorodov" },
  pl: { airport: "transfery-z-lotnisk", city: "transfery-z-miast" },
  lt: { airport: "oro-uostu-pervezimai", city: "miestu-pervezimai" },
  lv: { airport: "lidostu-transferi", city: "pilsetu-transferi" },
  de: { airport: "flughafen-transfers", city: "staedte-transfers" },
  fr: { airport: "transferts-aeroports", city: "transferts-villes" }
};
const geoSlugs = {
  en: { airport: "airport", city: "private-transfer" },
  ru: { airport: "aeroport", city: "taksi" },
  pl: { airport: "lotnisko", city: "transfer" },
  lt: { airport: "oro-uostas", city: "pervezimas" },
  lv: { airport: "lidosta", city: "transfers" },
  de: { airport: "flughafen", city: "privattransfer" },
  fr: { airport: "aeroport", city: "transfert-prive" }
};

const destinationLookup = new Map(belarusDestinations.map(dest=>[dest.id,dest]));
const destinationIndexSlugs = {
  en: "belarus-destinations",
  ru: "goroda-belarusi",
  pl: "miasta-bialorusi",
  lt: "baltarusijos-miestai",
  lv: "baltkrievijas-galamerki",
  de: "ziele-in-belarus",
  fr: "destinations-bielorussie"
};
const destinationRoutePrefixes = {
  en:"transfers",ru:"transfery",pl:"transfery",
  lt:"pervezimai",lv:"transferi",de:"privattransfers",fr:"transferts"
};
const featuredOriginIds = [
  "warsaw","waw","wmi","bialystok","suwalki",
  "vilnius","vno","kaunas","kun",
  "riga","rix","daugavpils",
  "berlin","ber","paris","cdg","ory"
];
const coreOriginCountries = { warsaw:"PL",vilnius:"LT",riga:"LV" };
const coreOriginProfiles = Object.keys(coreOriginCountries).map(id=>({
  id,type:"city",country:coreOriginCountries[id],parent:id,
  names:Object.fromEntries(["en","ru","pl","lt","lv","de","fr"].map(lang=>[lang,(locale[lang]||additionalLocales[lang].site).fromNames[id]])),
  pickup:Object.fromEntries(["en","ru","pl","lt","lv","de","fr"].map(lang=>[lang,(routeExtras[lang]||additionalLocales[lang].extras)[id].pickupContext]))
}));
const featuredOrigins = featuredOriginIds.map(id=>{
  const place=coreOriginProfiles.find(p=>p.id===id)||geoIds.get(id);
  if(!place)throw new Error("Missing featured transfer origin "+id);
  return place;
});
for(const dest of belarusDestinations){
  const entry=locationCatalog.find(x=>x.id===dest.id);
  if(entry)Object.assign(entry.names,dest.names);
}
const destinationIndexPath = lang=>`/${lang}/${destinationIndexSlugs[lang]}/`;
const destinationPath = (lang,dest)=>`${destinationIndexPath(lang)}${typeof dest==="string"?dest:dest.id}/`;
function transferPairPath(lang,origin,dest){
  const a=typeof origin==="string"?origin:origin.id;
  const b=typeof dest==="string"?dest:dest.id;
  return `/${lang}/${destinationRoutePrefixes[lang]}/${a}-${b}/`;
}
function destinationAlternates(dest){
  return [...Object.keys(locale).map(lang=>`<link rel="alternate" hreflang="${lang}" href="${base}${destinationPath(lang,dest)}">`),
    `<link rel="alternate" hreflang="x-default" href="${base}${destinationPath("en",dest)}">`].join("\n");
}
function destinationIndexAlternates(){
  return [...Object.keys(locale).map(lang=>`<link rel="alternate" hreflang="${lang}" href="${base}${destinationIndexPath(lang)}">`),
    `<link rel="alternate" hreflang="x-default" href="${base}${destinationIndexPath("en")}">`].join("\n");
}
function pairAlternates(origin,dest){
  return [...Object.keys(locale).map(lang=>`<link rel="alternate" hreflang="${lang}" href="${base}${transferPairPath(lang,origin,dest)}">`),
    `<link rel="alternate" hreflang="x-default" href="${base}${transferPairPath("en",origin,dest)}">`].join("\n");
}
const localeWords=(text,values)=>String(text).replace(/\{(from|to|dest)\}/g,(_,key)=>values[key]||"");

function geoPath(lang, place) {
  const item = typeof place === "string" ? geoIds.get(place) : place;
  if (!item) throw new Error("Unknown location");
  return `/${lang}/${item.type === "airport"
    ? `${geoSlugs[lang].airport}-${item.id}-minsk`
    : `${item.id}-minsk-${geoSlugs[lang].city}`}/`;
}
function geoIndexPath(lang, type) { return `/${lang}/${geoIndexPaths[lang][type]}/`; }
function geoAlternateLinks(place) {
  const links = Object.keys(locale).map(lang =>
    `<link rel="alternate" hreflang="${lang}" href="${base}${geoPath(lang,place)}">`);
  links.push(`<link rel="alternate" hreflang="x-default" href="${base}${geoPath("en",place)}">`);
  return links.join("\n");
}
function geoIndexAlternates(type) {
  return [...Object.keys(locale).map(lang=>`<link rel="alternate" hreflang="${lang}" href="${base}${geoIndexPath(lang,type)}">`),
    `<link rel="alternate" hreflang="x-default" href="${base}${geoIndexPath("en",type)}">`].join("\n");
}
function geoMenu(lang, type, place) {
  return Object.entries(locale).map(([code,l]) => {
    const href = type === "geo-index" ? geoIndexPath(code,place) : geoPath(code,place);
    return `<a href="${href}" hreflang="${code}" lang="${code}"${code===lang?' aria-current="page"':""}>${l.label}</a>`;
  }).join("");
}

function routePath(lang, key) { return `/${lang}/${locale[lang].slugs[key]}/`; }
function guidePath(lang) { return `/${lang}/travel-guide/`; }
function longDistancePath(lang){return `/${lang}/${longDistanceSeo[lang].slug}/`;}
function longDistanceAlternates(){return [...Object.keys(locale).map(code=>`<link rel="alternate" hreflang="${code}" href="${base}${longDistancePath(code)}">`),`<link rel="alternate" hreflang="x-default" href="${base}${longDistancePath("en")}">`].join("\n");}
const borderStorySlug = "dual-passports-belarus-poland-border";
function borderStoryPath(lang) { return guidePath(lang)+borderStorySlug+"/"; }
const carStorySlug = "lithuania-belarus-car-export-sanctions-165mm";
function carStoryPath(lang) { return guidePath(lang)+carStorySlug+"/"; }
const ikeaStorySlug="ikea-shopping-belarus-customs-limits-frequency";
function ikeaStoryPath(lang){return guidePath(lang)+ikeaStorySlug+"/";}
const cashStorySlug="60-euro-cash-eur-pln-belarus-border-lithuania-latvia";
const cashStoryArt="/assets/stories/euro-60-border-exchange-office-driver.webp";
const cashStoryInfographic="/assets/stories/euro-60-border-cash-rules-infographic.webp";
function cashStoryPath(lang){return guidePath(lang)+cashStorySlug+"/";}
function cashStoryAlternates(){return [...Object.keys(locale).map(code=>`<link rel="alternate" hreflang="${code}" href="${base}${cashStoryPath(code)}">`),`<link rel="alternate" hreflang="x-default" href="${base}${cashStoryPath("en")}">`].join("\n");}
function ikeaStoryAlternates(){return [...Object.keys(locale).map(code=>`<link rel="alternate" hreflang="${code}" href="${base}${ikeaStoryPath(code)}">`),`<link rel="alternate" hreflang="x-default" href="${base}${ikeaStoryPath("en")}">`].join("\n");}
function carStoryAlternates() { return [...Object.keys(locale).map(code=>`<link rel="alternate" hreflang="${code}" href="${base}${carStoryPath(code)}">`), `<link rel="alternate" hreflang="x-default" href="${base}${carStoryPath("en")}">`].join("\n"); }
function borderStoryAlternates() { return [...Object.keys(locale).map(code=>`<link rel="alternate" hreflang="${code}" href="${base}${borderStoryPath(code)}">`), `<link rel="alternate" hreflang="x-default" href="${base}${borderStoryPath("en")}">`].join("\n"); }
function guideAlternates() { return [...Object.keys(locale).map(lang=>`<link rel="alternate" hreflang="${lang}" href="${base}${guidePath(lang)}">`), `<link rel="alternate" hreflang="x-default" href="${base}${guidePath("en")}">`].join("\n"); }

function alternateLinks(pathType, routeKey) {
  const links = Object.keys(locale).map(lang => {
    const href = pathType === "home" ? `${base}/${lang}/` : `${base}${routePath(lang, routeKey)}`;
    return `<link rel="alternate" hreflang="${lang}" href="${href}">`;
  });
  links.push(`<link rel="alternate" hreflang="x-default" href="${pathType === "home" ? `${base}/` : `${base}${routePath("en", routeKey)}`}">`);
  return links.join("\n    ");
}

function languageMenu(lang, type, routeKey) {
  return Object.entries(locale).map(([code, l]) => {
    const href = type === "home" ? l.home
      : type === "long-distance" ? longDistancePath(code)
      : type === "guide" ? guidePath(code)
      : type === "guide-story" ? borderStoryPath(code)
      : type === "car-story" ? carStoryPath(code)
      : type === "ikea-story" ? ikeaStoryPath(code)
      : type === "cash-story" ? cashStoryPath(code)
      : type === "geo" ? geoPath(code,routeKey)
      : type === "geo-index" ? geoIndexPath(code,routeKey)
      : type === "destination-index" ? destinationIndexPath(code)
      : type === "destination" ? destinationPath(code,routeKey)
      : type === "pair" ? transferPairPath(code,routeKey.origin,routeKey.dest)
      : routePath(code,routeKey);
    return `<a href="${href}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="page"' : ""}>${l.label}</a>`;
  }).join("");
}

function header(lang, type = "home", routeKey) {
  const l = locale[lang];
  const menuLabel = { en: "Menu", ru: "Меню", pl: "Menu", lt: "Meniu", lv: "Izvēlne", de: "Menü", fr: "Menu" }[lang];
  return `<header class="site-header">
    <a class="brand" href="${l.home}" aria-label="Comfortline">
      <img class="brand-logo" src="/assets/comfortline-logo-dark.svg" alt="ComfortLine" width="200" height="56">
    </a>
    <nav class="main-nav" aria-label="${esc(l.nav.routes)}">
      <a href="${l.home}#routes">${l.nav.routes}</a><a href="${l.home}#service">${l.nav.service}</a><a href="${l.home}#faq">${l.nav.faq}</a><a href="${longDistancePath(lang)}"${type==="long-distance"?' aria-current="page"':""}>${esc(l.nav.longDistance)}</a><a href="${guidePath(lang)}"${(type==="guide" || type==="guide-story" || type==="car-story" || type==="ikea-story" || type==="cash-story") ? ' aria-current="page"' : ""}>${esc(l.nav.guide)}</a><a href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${l.nav.contact}</a>
    </nav>
    <details class="mobile-nav"><summary aria-label="${esc(menuLabel)}"><span class="mobile-nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><span>${esc(menuLabel)}</span></summary><nav class="mobile-nav-links" aria-label="${esc(menuLabel)}"><a href="${l.home}#routes">${esc(l.nav.routes)}</a><a href="${l.home}#service">${esc(l.nav.service)}</a><a href="${l.home}#faq">${esc(l.nav.faq)}</a><a href="${longDistancePath(lang)}"${type==="long-distance"?' aria-current="page"':""}>${esc(l.nav.longDistance)}</a><a href="${guidePath(lang)}"${(type==="guide" || type==="guide-story" || type==="car-story" || type==="ikea-story" || type==="cash-story") ? ' aria-current="page"' : ""}>${esc(l.nav.guide)}</a><a href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(l.nav.contact)}</a></nav></details>
    <details class="language-menu"><summary aria-label="${esc(l.label)}"><svg class="language-globe" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 4.5 6 4.5 9s-1.5 6-4.5 9c-3-3-4.5-6-4.5-9S9 6 12 3Z"/></svg><span class="language-current">${l.code.toUpperCase()}</span></summary><div class="language-options">${languageMenu(lang, type, routeKey)}</div></details>
  </header>`;
}

function trustStrip(l) {
  return `<div class="trust-strip">${l.trust.map((item, i) => `<span>${esc(item)}</span>`).join("")}</div>`;
}


// Starting fares per vehicle for one-way journeys in either direction.
// Source: ComfortLine's published city and airport tariffs, 24 November 2026.
// Tallinn: published reference tariffs less EUR 1. NBRB EUR/BYN 3.3066, 2026-12-09.
const routeFares = {
  tallinn: [549,699,849,1149,699,899].map(eur => [eur, Math.round(eur * 3.3066 / 10) * 10]),
  vilnius: [[249,820], [299,990], [399,1320], [549,1810], [399,1320], [499,1650]],
  warsaw: [[399,1320], [499,1650], [649,2140], [799,2630], [549,1810], [699,2310]],
  riga: [[349,1150], [449,1480], [549,1810], [649,2140], [499,1650], [649,2140]],
};
const airportFareRoutes = { vno: "vilnius", waw: "warsaw", wmi: "warsaw", rix: "riga" };
const fareCopy = {
  en: ["One-way fares per vehicle", "Vehicle class", "From", "Economy|Comfort|Business|VIP|Comfort minivan|Business minivan", "EUR amounts are for reference. Payment is in BYN. Request a quote for your date, addresses, passengers and luggage. We confirm the final fare before departure."],
  ru: ["Цены за автомобиль в одну сторону", "Класс автомобиля", "От", "Эконом|Комфорт|Бизнес|VIP|Минивэн Комфорт|Минивэн Бизнес", "Суммы в EUR приведены для ориентира. Оплата в BYN. Укажите дату, адреса, число пассажиров и багаж в заявке. Подтвердим итоговую стоимость до выезда."],
  pl: ["Ceny za samochód w jedną stronę", "Klasa pojazdu", "Od", "Ekonomiczna|Komfort|Biznes|VIP|Minivan komfort|Minivan biznes", "Kwoty w EUR są orientacyjne. Płatność w BYN. W zapytaniu podaj datę, adresy, liczbę pasażerów i bagaż. Potwierdzimy cenę przed wyjazdem."],
  lt: ["Kelionės į vieną pusę kaina už automobilį", "Automobilio klasė", "Nuo", "Ekonominė|Komforto|Verslo|VIP|Komforto klasės mikroautobusas|Verslo klasės mikroautobusas", "Sumos eurais yra orientacinės. Atsiskaitoma Baltarusijos rubliais (BYN). Užklausoje nurodykite datą, adresus, keleivių skaičių ir bagažą. Galutinę kainą patvirtinsime prieš išvykimą."],
  lv: ["Cena par automašīnu vienā virzienā", "Auto klase", "No", "Ekonomiskā|Komforta|Biznesa|VIP|Komforta minivens|Biznesa minivens", "Summas eiro ir orientējošas. Maksājumi tiek veikti Baltkrievijas rubļos (BYN). Pieprasījumā norādiet datumu, adreses, pasažieru skaitu un bagāžu. Gala cenu apstiprināsim pirms izbraukšanas."],
  de: ["Preise pro Fahrzeug und einfacher Fahrt", "Fahrzeugklasse", "Ab", "Economy|Komfort|Business|VIP|Komfort-Minivan|Business-Minivan", "Eurobeträge dienen zur Orientierung. Die Zahlung erfolgt in BYN. Geben Sie bei der Anfrage Datum, Adressen, Personenzahl und Gepäck an. Den Endpreis bestätigen wir vor der Abfahrt."],
  fr: ["Tarifs par véhicule pour un aller simple", "Classe du véhicule", "Dès", "Économique|Confort|Affaires|VIP|Minivan confort|Minivan affaires", "Les montants en euros sont indicatifs. Le règlement se fait en BYN. Précisez la date, les adresses, le nombre de passagers et les bagages dans votre demande. Nous confirmons le prix final avant le départ."],
};

const vilniusSearchCopy = {
  "ru": {
    "cityTitle": "Такси Вильнюс — Минск: трансфер",
    "airportTitle": "Аэропорт Вильнюса (VNO) — Минск",
    "from": "от €",
    "cityLead": "Частное такси из Вильнюса в Минск",
    "airportLead": "Трансфер из аэропорта Вильнюса в Минск",
    "cityDetails": "за автомобиль в одну сторону. Подача у отеля, ж/д вокзала или автовокзала. Итоговую цену подтвердим в BYN.",
    "airportDetails": "за автомобиль. Для встречи сообщите номер рейса, время прилёта и адрес в Минске. Оплата в BYN.",
    "stationPickup": "В Вильнюсе два вокзала рядом. Если приезжаете поездом, укажите ж/д вокзал (Geležinkelio g. 16), если автобусом — автовокзал (Sodų g. 22). Сообщите время прибытия и согласуйте точку посадки. Для подачи к отелю укажите его название и адрес.",
    "priceQuestion": "Сколько стоит трансфер из Вильнюса в Минск?",
    "guideNote": "Если планируете оставить машину в Литве, посмотрите варианты поездки до Минска."
  },
  "lt": {
    "cityTitle": "Privatus pervežimas iš Vilniaus į Minską",
    "airportTitle": "Vilniaus oro uostas (VNO) – Minskas",
    "from": "nuo €",
    "cityLead": "Privatus taksi iš Vilniaus į Minską",
    "airportLead": "Pervežimas iš Vilniaus oro uosto į Minską",
    "cityDetails": "už automobilį į vieną pusę. Paimame iš viešbučio, autobusų ar geležinkelio stoties. Galutinę kainą patvirtiname BYN.",
    "airportDetails": "už automobilį. Nurodykite skrydžio numerį, atvykimo laiką ir adresą Minske. Atsiskaitoma BYN.",
    "stationPickup": "Vilniaus geležinkelio ir autobusų stotys yra greta. Jei atvykstate traukiniu, nurodykite Geležinkelio g. 16, o jei autobusu – Sodų g. 22. Praneškite atvykimo laiką ir sutarkite tikslią susitikimo vietą. Jei vykstate iš viešbučio, nurodykite jo pavadinimą ir adresą.",
    "priceQuestion": "Kiek kainuoja privatus pervežimas Vilnius–Minskas?",
    "guideNote": "Jei automobilį planuojate palikti Lietuvoje, galite užsisakyti kelionę į Minską."
  },
  "en": {
    "cityTitle": "Vilnius to Minsk Taxi & Private Transfer",
    "airportTitle": "Vilnius Airport (VNO) to Minsk Transfer",
    "from": "from €",
    "cityLead": "Private taxi from Vilnius to Minsk",
    "airportLead": "Private transfer from Vilnius Airport to Minsk",
    "cityDetails": "per car, one way. Choose pickup at a hotel, railway station or bus station. Final fare confirmed in BYN.",
    "airportDetails": "per car. Send your flight number, arrival time and Minsk address to arrange pickup. Payment in BYN.",
    "stationPickup": "Vilnius railway station (Geležinkelio g. 16) and the bus station (Sodų g. 22) are close together. Specify which station you arrive at, send your arrival time and agree on the exact meeting point with your driver. For hotel pickup, send the hotel name and street address.",
    "priceQuestion": "How much is a private Vilnius to Minsk transfer?",
    "guideNote": "If you plan to leave your car in Lithuania, you can arrange a transfer to Minsk."
  }
};

const vilniusPickupDetails = {
  ...vilniusSearchCopy,
  pl: {
    stationPickup: "Dworzec kolejowy w Wilnie (Geležinkelio g. 16) i dworzec autobusowy (Sodų g. 22) znajdują się blisko siebie. Podaj nazwę dworca i godzinę przyjazdu, aby uzgodnić miejsce odbioru.",
    guideNote: "Jeśli zostawiasz samochód na Litwie, sprawdź możliwości dojazdu do Mińska.",
    cityTitle: "Transfer Wilno – Mińsk", airportTitle: "Lotnisko w Wilnie (VNO) – Mińsk"
  },
  lv: {
    stationPickup: "Viļņas dzelzceļa stacija (Geležinkelio g. 16) un autoosta (Sodų g. 22) atrodas blakus. Norādiet, kurā stacijā un cikos ieradīsieties, lai vienotos par satikšanās vietu.",
    guideNote: "Ja automašīnu atstājat Lietuvā, apskatiet brauciena iespējas uz Minsku.",
    cityTitle: "Transfērs Viļņa–Minska", airportTitle: "Viļņas lidosta (VNO) – Minska"
  },
  de: {
    stationPickup: "Der Bahnhof von Vilnius (Geležinkelio g. 16) und der Busbahnhof (Sodų g. 22) liegen nahe beieinander. Geben Sie bei der Buchung den Bahnhof und die Ankunftszeit an, damit Sie den Treffpunkt mit dem Fahrer vereinbaren können.",
    guideNote: "Wenn Sie Ihr Auto in Litauen lassen, finden Sie hier Abholmöglichkeiten für die Weiterfahrt nach Minsk.",
    cityTitle: "Privattransfer von Vilnius nach Minsk", airportTitle: "Flughafen Vilnius (VNO) nach Minsk"
  },
  fr: {
    stationPickup: "La gare ferroviaire de Vilnius (Geležinkelio g. 16) et la gare routière (Sodų g. 22) sont proches. Précisez votre gare et votre heure d’arrivée pour convenir du lieu de rendez-vous avec le chauffeur.",
    guideNote: "Si vous laissez votre voiture en Lituanie, consultez les possibilités de transfert vers Minsk.",
    cityTitle: "Transfert de Vilnius à Minsk", airportTitle: "De l’aéroport de Vilnius (VNO) à Minsk"
  },
};

function vilniusSummary(lang, airport = false) {
  const t = vilniusSearchCopy[lang];
  const [eur, byn] = routeFares.vilnius[0];
  const price = lang === "lt" ? `nuo ${eur} €` : t.from + eur;
  return {
    title: `${airport ? t.airportTitle : t.cityTitle} ${price} | ComfortLine`,
    description: `${airport ? t.airportLead : t.cityLead} ${price} ${airport ? t.airportDetails : t.cityDetails}`,
    answer: `${t.cityLead} ${price} (${byn} BYN) ${t.cityDetails}`,
  };
}
const regionalCopy = {
  en: ["Private transfer", "Departures for Minsk", "Arrival options", "per vehicle, one way. Payment in BYN."],
  ru: ["Индивидуальный трансфер", "Откуда можно уехать в Минск", "Куда можно приехать", "за автомобиль в одну сторону. Оплата в BYN."],
  pl: ["Prywatny transfer", "Miejsca wyjazdu do Mińska", "Miejsca docelowe", "za samochód w jedną stronę. Płatność w BYN."],
  lt: ["Privatus pervežimas", "Išvykimo vietos kelionei į Minską", "Atvykimo vietos", "už automobilį į vieną pusę. Atsiskaitoma BYN."],
  lv: ["Privāts transfērs", "Izbraukšanas vietas braucienam uz Minsku", "Ierašanās vietas", "par automašīnu vienā virzienā. Samaksa BYN."],
  de: ["Privattransfer", "Abfahrtsorte für die Fahrt nach Minsk", "Mögliche Ausstiegsorte", "pro Fahrzeug und einfacher Fahrt. Zahlung in BYN."],
  fr: ["Transfert privé", "Points de départ vers Minsk", "Lieux de dépose", "par véhicule pour un aller simple. Paiement en BYN."],
};
const regionalCountries = new Set(Object.values(coreOriginCountries));
const minskDestination = belarusDestinations.find(dest => dest.id === "minsk");
const airportCity = {
  waw:"warsaw", wmi:"warsaw", krk:"krakow", gdn:"gdansk", ktw:"katowice",
  wro:"wroclaw", poz:"poznan", rze:"rzeszow", luz:"lublin", lcj:"lodz",
  szz:"szczecin", bzg:"bydgoszcz", vno:"vilnius", kun:"kaunas", plq:"klaipeda", rix:"riga",
};

function originLabel(lang, origin) {
  return origin.names[lang] + (origin.code ? ` (${origin.code})` : "");
}

function regionalFareSeo(lang, origin, fareKey) {
  const [service, , , unit] = regionalCopy[lang];
  const euro = new Intl.NumberFormat(lang, {style:"currency", currency:"EUR", maximumFractionDigits:0}).format(routeFares[fareKey][0][0]);
  const fare = `${fareCopy[lang][2].toLocaleLowerCase(lang)} ${euro}`;
  const route = `${originLabel(lang,origin)} → ${minskDestination.names[lang]}`;
  return {title:`${route} · ${service} ${fare} | ComfortLine`, description:`${route}. ${service} ${fare} ${unit}`};
}

function countryDepartures(lang, origin) {
  const places = geoPlaces.filter(p => p.country === origin.country);
  const groups = ["city","airport"].map(type => {
    const links = places.filter(p => p.type === type).sort((a,b) => a.names[lang].localeCompare(b.names[lang],lang))
      .map(p => `<a href="${geoPath(lang,p)}">${esc(originLabel(lang,p))}</a>`).join("");
    const t = geoLocale[lang];
    return `<h3>${esc(type === "city" ? t.directoryCities : t.directoryAirports)}</h3><div>${links}</div>`;
  });
  return `<section class="section geo-related"><h2>${esc(regionalCopy[lang][1])} · ${esc(geoLocale[lang].countryLabels[origin.country])}</h2>${groups.join("")}</section>`;
}

const airportNames = {
  vno: ["Вильнюса", "Vilnius"], waw: ["Варшавы Шопен", "Warsaw Chopin"],
  wmi: ["Варшавы Модлин", "Warsaw Modlin"], rix: ["Риги", "Riga"]
};
function airportPlan(lang,id) {
  if (!Object.hasOwn(airportNames,id) || !["ru","en"].includes(lang)) return null;
  const ru = lang === "ru", code = id.toUpperCase(), key = airportFareRoutes[id];
  const price = routeFares[key][0][0], van = routeFares[key][4][0];
  const [local,english] = airportNames[id];
  const other = {waw:"wmi",wmi:"waw"}[id];
  const city = {vilnius:["Вильнюса","Vilnius"],warsaw:["Варшавы","Warsaw"],riga:["Риги","Riga"]}[key];
  const pickup = {
    vno: ["Если часть группы приезжает поездом, укажите, кто ждёт в аэропорту, а кто на вокзале Вильнюса. Согласуйте вторую остановку до расчёта цены.", "If some passengers arrive by train, tell us who will be at VNO and who needs a pickup at Vilnius station. Confirm the extra stop before agreeing on the fare."],
    waw: ["Проверьте код WAW в билете. Если прилёт в Шопен, а попутчики ждут у Warszawa Centralna, укажите оба места встречи.", "Check for WAW on your ticket. If you land at Chopin and others join at Warszawa Centralna, include both pickup points in your request."],
    wmi: ["Если в билете указан WMI, выбирайте Модлин. Для рейса после полуночи укажите дату посадки в Польше, даже если вылет был накануне.", "Choose Modlin for a ticket marked WMI. For an arrival after midnight, give the landing date in Poland even if you took off the day before."],
    rix: ["Для встречи в аэропорту укажите RIX. Если перед выездом в Минск нужно забрать багаж из отеля в Риге, добавьте его адрес как отдельную остановку.", "Use RIX for an airport pickup. If you need to collect bags at a Riga hotel before leaving for Minsk, include the hotel address as a separate stop."]
  }[id];
  const switchAirport = other ? `<p><a href="${geoPath(lang,other)}">${ru ? "Другой аэропорт Варшавы" : "Other Warsaw airport"} · ${airportNames[other][ru?0:1]} (${other.toUpperCase()})</a></p>` : "";
  return {
    title: ru ? `Трансфер из аэропорта ${local} (${code}) в Минск от ${price} €` : `${english} Airport (${code}) to Minsk taxi from €${price} | ComfortLine`,
    description: ru ? `Такси из аэропорта ${local} (${code}) в Минск от ${price} € за машину, минивэн от ${van} €. Сообщите номер рейса и адрес в Минске. Оплата в BYN.` :
      `Private transfer from ${english} Airport (${code}) to your Minsk address from €${price} per car or €${van} for a minivan. Send your flight number for pickup. Pay in BYN.`,
    html: `<section class="section geo-related"><h2>${ru ? "Как договориться о встрече в" : "Arranging pickup at"} ${code}</h2>
      <p>${pickup[ru?0:1]}</p><p>${ru ? "Пришлите номер рейса, местное время прилёта, количество пассажиров и чемоданов. До выезда согласуйте с водителем место встречи и итоговую стоимость в BYN." : "Send the flight number, local arrival time, passenger count and number of bags. Agree on a meeting point and the final BYN fare with the driver before departure."}</p>
      ${switchAirport}<p><a href="${routePath(lang,key)}">${ru ? "Такси из центра " + city[0] + " в Минск" : city[1] + " city centre to Minsk by taxi"}</a></p></section>`
  };
}

function cityRouteSeo(lang, key) {
  const seo = routeSeo[lang][key];
  if ((lang === "en" && ["warsaw","riga"].includes(key)) || (lang === "ru" && key === "riga")) {
    const price = routeFares[key][0][0], van = routeFares[key][4][0];
    const city = key === "riga" ? "Riga" : "Warsaw";
    const pickup = key === "riga" ? "your hotel, Riga Central Station or RIX airport" : "your hotel, Warszawa Centralna, Chopin (WAW) or Modlin (WMI)";
    const description = lang === "ru" ? `Такси из Риги в Минск от ${price} € за автомобиль, минивэн от ${van} €. Встреча у отеля, на вокзале или в аэропорту RIX. Оплата в BYN.` :
      `Private transfer from ${city} to Minsk from €${price} per car or €${van} for a minivan. Pickup at ${pickup}. Pay in BYN.`;
    return { ...seo, description, intro:description,
      title: lang === "ru" ? `Такси Рига — Минск от ${price} € за машину | ComfortLine` : `${city} to Minsk taxi from €${price} | Private transfer | ComfortLine`,
      pickupText: lang === "ru" ? "Если приезжаете на Центральный вокзал Риги, сообщите номер поезда и время прибытия. Для встречи на автовокзале укажите рейс автобуса и согласуйте выход с водителем." :
        key === "riga" ? "Riga Central Station and the international coach station are separate pickup points. Send your train or coach number and agree on an exit with the driver." :
        "For a train arrival, send the train number and agree on an exit at Warszawa Centralna. For flights, check your ticket for WAW or WMI before choosing the pickup point."
    };
  }
  if (lang === "ru" && key === "warsaw") {
    const [economy, byn] = routeFares.warsaw[0];
    const minivan = routeFares.warsaw[4][0];
    const priceAnswer = `Эконом — от ${economy} €, минивэн «Комфорт» — от ${minivan} € за автомобиль в одну сторону. Оплата в белорусских рублях. Итоговую сумму менеджер подтвердит по дате, адресам и багажу.`;
    return { ...seo,
      title: `Трансфер Варшава — Минск: такси от ${economy} € | ComfortLine`,
      h1: "Индивидуальный трансфер Варшава — Минск",
      pickupText: "Если приезжаете поездом на Warszawa Centralna (Aleje Jerozolimskie 54), сообщите номер поезда, время прибытия и выход, у которого вас встретить. Если в билете указана Warszawa Zachodnia, укажите также, едете вы поездом или автобусом. Водитель согласует с вами место посадки у нужного вокзала.",
      description: `Трансфер из Варшавы в Минск от ${economy} € за автомобиль. Подача по адресу, у вокзала Warszawa Centralna или в аэропортах Шопен и Модлин. Оплата в BYN.`,
      intro: `Заберём вас у дома, в отеле или у вокзала Warszawa Centralna и довезём до вашего адреса в Минске. Ориентир за машину экономкласса в одну сторону — от ${economy} € (от ${byn.toLocaleString("ru")} BYN). Оплата в BYN. Если прилетаете в Варшаву, укажите аэропорт — Шопен (WAW) или Модлин (WMI).`,
      faqs: [
        ["Сколько времени занимает поездка на такси из Варшавы в Минск?", "Расстояние между городами — около 550 км. Ориентир для планирования — 6–9 часов. Очередь на границе может значительно увеличить время в пути. Если в Минске вас ждёт поезд или самолёт, укажите время отправления и вокзал или аэропорт при заказе."],
        ["Как рассчитать стоимость трансфера из Варшавы для четырёх человек?", `Минивэн «Комфорт» стоит от ${minivan} € за машину. Если разделить начальную цену на четверых, получится ${(minivan / 4).toLocaleString("ru")} € на человека. В заявке укажите количество чемоданов и детских кресел. Оплата только в BYN за весь автомобиль.`],
        ...seo.faqs.map(([q, a]) => [q, q === "Сколько стоит такси Варшава–Минск?" ? priceAnswer : a])
      ]
    };
  }
  const t = vilniusSearchCopy[lang];
  if (key !== "vilnius" || !t) {
    const origin = coreOriginProfiles.find(p => p.id === key);
    if (!origin) return seo;
    const summary = regionalFareSeo(lang,origin,key);
    return { ...seo, ...summary, ...(key === "vilnius" ? {pickupText:vilniusPickupDetails[lang].stationPickup} : {}) };
  }
  const { title, description, answer } = vilniusSummary(lang);
  const economy = routeFares.vilnius[0][0], minivan = routeFares.vilnius[4][0];
  const cityIntro = {
    ru: `Заберём вас у отеля, дома, железнодорожного или автобусного вокзала Вильнюса и довезём до вашего адреса в Минске. Ориентир за машину в одну сторону: эконом — от ${economy} €, минивэн «Комфорт» — от ${minivan} €. Итоговую сумму в BYN согласуем до поездки.`,
    en: `Book a private taxi from your Vilnius hotel, home, railway station or bus station to your address in Minsk. One-way fares start at €${economy} for an Economy car and €${minivan} for a Comfort minivan. We confirm the final fare in BYN before departure.`
  };
  const timing = {
    ru: ["Сколько ехать на такси из Вильнюса в Минск?", "Между Вильнюсом и Минском около 175 км. Для планирования закладывайте 2,5–5 часов с дополнительным запасом на границу. Если вы едете к вылету из аэропорта Минск (MSQ), сообщите время вылета и выберите аэропорт вместо центра Минска."],
    en: ["How long does a taxi from Vilnius to Minsk take?", "The city-to-city journey covers about 175 km. Allow roughly 2.5–5 hours and extra time for border queues. For a flight from Minsk National Airport (MSQ), select the airport as your destination and include your flight time so the driver can plan the pickup."]
  };
  const faqs = seo.faqs.map(([q, a]) => [q, q === t.priceQuestion ? answer : a]);
  if (timing[lang]) {
    const pickupTime = lang === "ru"
      ? ["По какому времени указывать выезд из Вильнюса в Минск?", "Укажите местное время Вильнюса и дату встречи. Например, если поезд прибывает в 23:50, а машину вы хотите к 00:15, выберите уже следующий день. Если нужно быть в Минске к определённому часу, отдельно укажите этот час по минскому времени и оставьте запас на границу."]
      : ["Which time should I use for a Vilnius pickup?", "Use the local date and time in Vilnius. If your train arrives at 23:50 and you want a pickup at 00:15, choose the following date. Give any arrival deadline separately in Minsk local time and allow extra time for border checks."];
    faqs.unshift(timing[lang], pickupTime);
  }
  const snippets = {
    en: `Vilnius to Minsk taxi from €${economy} per car or €${minivan} for a private minivan. Pickup at your hotel, station or VNO airport. Final fare confirmed in BYN.`,
    ru: `Трансфер Вильнюс — Минск от ${economy} € за машину, минивэн от ${minivan} €. Встреча у отеля, на вокзале или в аэропорту VNO. Оплата только в BYN.`
  };
  return { ...seo, title, description: snippets[lang] || description, intro: cityIntro[lang] || description, pickupText: t.stationPickup,
    faqs };
}

function startingFare(lang, key) {
  const [euros, rubles] = routeFares[key][0];
  return `${fareCopy[lang][2]} €${euros} · ${rubles.toLocaleString(lang)} BYN`;
}

const vilniusTripOptions = {
  en:["Plan your Vilnius to Minsk transfer","Two travellers sharing an Economy car","Four travellers sharing a Comfort minivan","per person when sharing the starting fare equally","Tell us your pickup time, luggage and any child seats you need. We confirm the vehicle and total in BYN before departure.","Vilnius to Minsk taxi from a hotel or station","Pickup at Vilnius Airport (VNO)","Going to Minsk Airport (MSQ)?","Request a quote on WhatsApp","Date and pickup time","Passengers and bags","Drop-off address"],
  ru:["Как спланировать трансфер из Вильнюса в Минск","Два пассажира в автомобиле экономкласса","Четыре пассажира в минивэне «Комфорт»","на человека, если разделить начальную цену поровну","Укажите время подачи, количество чемоданов и нужны ли детские кресла. Машину и итоговую сумму в BYN согласуем до выезда.","Такси из Вильнюса в Минск с подачей в городе","Встреча в аэропорту Вильнюса (VNO)","Едете в аэропорт Минска (MSQ)?","Уточнить цену в WhatsApp","Дата и время подачи","Пассажиры и багаж","Адрес прибытия"],
  lt:["Kaip suplanuoti kelionę iš Vilniaus į Minską","Du keleiviai ekonominės klasės automobilyje","Keturi keleiviai komforto klasės mikroautobuse","asmeniui, jei pradinę kainą pasidalysite po lygiai","Nurodykite paėmimo laiką, bagažą ir ar reikės vaikiškų kėdučių. Prieš išvykstant patvirtinsime automobilį ir galutinę kainą BYN.","Paėmimas mieste arba prie stoties","Paėmimas Vilniaus oro uoste (VNO)","Vykstate į Minsko oro uostą (MSQ)?","Teirautis kainos per WhatsApp","Data ir paėmimo laikas","Keleiviai ir bagažas","Atvykimo adresas"],
  pl:["Zaplanuj transfer z Wilna do Mińska","Dwie osoby w samochodzie klasy ekonomicznej","Cztery osoby w minivanie klasy komfort","na osobę przy równym podziale ceny początkowej","Podaj godzinę odbioru, liczbę walizek i potrzebne foteliki. Przed wyjazdem potwierdzimy pojazd i pełną cenę w BYN.","Odbiór w mieście lub na dworcu","Odbiór na lotnisku w Wilnie (VNO)","Jedziesz na lotnisko w Mińsku (MSQ)?","Zapytaj o cenę przez WhatsApp","Data i godzina odbioru","Pasażerowie i bagaż","Adres docelowy"],
  lv:["Plānojiet braucienu no Viļņas uz Minsku","Divi pasažieri ekonomiskās klases automašīnā","Četri pasažieri komforta klases minivenā","par personu, dalot sākumcenu vienādās daļās","Norādiet izbraukšanas laiku, bagāžas daudzumu un vajadzīgos bērnu sēdeklīšus. Pirms izbraukšanas apstiprināsim automašīnu un kopējo cenu BYN.","Izbraukšana no pilsētas vai stacijas","Sagaidīšana Viļņas lidostā (VNO)","Dodaties uz Minskas lidostu (MSQ)?","Jautāt cenu WhatsApp","Datums un izbraukšanas laiks","Pasažieri un bagāža","Galamērķa adrese"],
  de:["Transfer von Vilnius nach Minsk planen","Zwei Personen im Economy-Wagen","Vier Personen im Komfort-Minivan","pro Person bei gleichmäßiger Aufteilung des Einstiegspreises","Nennen Sie Abholzeit, Gepäck und benötigte Kindersitze. Fahrzeug und Gesamtpreis in BYN bestätigen wir vor der Abfahrt.","Abholung in der Stadt oder am Bahnhof","Abholung am Flughafen Vilnius (VNO)","Sie fahren zum Flughafen Minsk (MSQ)?","Preis per WhatsApp anfragen","Datum und Abholzeit","Fahrgäste und Gepäck","Zieladresse"],
  fr:["Préparer votre transfert de Vilnius à Minsk","Deux passagers en voiture économique","Quatre passagers en minivan confort","par personne en partageant le tarif de départ à parts égales","Précisez l’heure de départ, les bagages et les sièges enfant nécessaires. Nous confirmerons le véhicule et le prix total en BYN avant le départ.","Départ en ville ou à la gare","Accueil à l’aéroport de Vilnius (VNO)","Vous allez à l’aéroport de Minsk (MSQ) ?","Demander un devis sur WhatsApp","Date et heure de départ","Passagers et bagages","Adresse de destination"],
};
function vilniusTripPlanner(lang, originId) {
  const [heading, pair, group, split, details, city, airport, msq, quote, date, bags, address] = vilniusTripOptions[lang];
  const isAirport = originId === "vno";
  const from = isAirport ? originLabel(lang,geoIds.get("vno")) : locale[lang].fromNames.vilnius;
  const route = `${from} → ${minskDestination.names[lang]}`;
  const message = [route,date + ": ",bags + ": ",address + ": "].join("\n");
  const whatsapp = socialChannels.find(channel => channel.id === "whatsapp").url;
  const money = new Intl.NumberFormat(lang,{style:"currency",currency:"EUR"});
  const examples = [[pair,0,2],[group,4,4]].map(([label,index,count]) => {
    const amount = money.format(routeFares.vilnius[index][0] / count);
    return `<li>${esc(label)} — <strong>${esc(amount)}</strong> ${esc(split)}.</li>`;
  }).join("");
  return `<section class="section geo-how-book" id="vilnius-trip"><h2>${esc(heading)}</h2>
    <ul>${examples}</ul><p>${esc(details)}</p>
    <p><a href="${isAirport ? routePath(lang,"vilnius") : geoPath(lang,"vno")}">${esc(isAirport ? city : airport)}</a> ·
    <a href="${transferPairPath(lang,originId,"msq")}">${esc(msq)}</a></p>
    <a class="button primary" href="${whatsapp}?text=${encodeURIComponent(message)}">${esc(quote)}</a></section>`;
}

function fareTable(lang, key) {
  const [heading, vehicle, from, labels, note] = fareCopy[lang];
  const classes = labels.split("|");
  const rows = routeFares[key].map(([eur, byn], index) =>
    `<tr><th scope="row">${classes[index]}</th><td>${eur}</td><td>${byn.toLocaleString(lang)}</td></tr>`
  ).join("");
  return `<section class="section route-fares"><h2>${heading}</h2><table aria-label="${heading}"><thead><tr><th scope="col">${vehicle}</th><th scope="col">${from} EUR</th><th scope="col">${from} BYN</th></tr></thead><tbody>${rows}</tbody></table><p>${note}</p></section>`;
}

function routeCards(lang, current) {
  const l = locale[lang];
  return Object.keys(routes).filter(key => key !== current).map(key => {
    const r = routes[key];
    const cardTitle = !current && lang === "ru" && ["vilnius","warsaw"].includes(key)
      ? "Трансфер " + l.routeNames[key]
      : !current && lang === "en" && key === "vilnius" ? "Vilnius to Minsk taxi" : l.routeNames[key];
    return `<a class="route-card" href="${routePath(lang, key)}"><span class="route-card-top"><span>${esc(l.fromNames[key])}</span><span>${r.airport}</span></span><strong>${esc(cardTitle)}</strong><span class="route-line"><i></i><i></i></span><span class="route-meta"><span>${r.distance}</span><span>${r.time}</span></span><span class="route-price">${startingFare(lang,key)}</span><span class="route-link">${esc(l.cardCta)} ${icons.arrow}</span></a>`;
  }).join("");
}


const socialChannels = [
  { id: "whatsapp", icon: "whatsapp.svg", label: "WhatsApp", url: "https://wa.me/375291552776" },
  { id: "viber", icon: "viber.png", label: "Viber", url: "viber://chat?number=%2B375291552776" },
  { id: "telegram", icon: "telegram.svg", label: "Telegram", url: "https://t.me/transfer_comfortline" },
  { id: "instagram", icon: "instagram.webp", label: "Instagram", url: "https://www.instagram.com/transfer_comfortline/" },
  { id: "messenger", icon: "messenger.ico", label: "Facebook Messenger", url: "https://m.me/103816619260365" },
  { id: "threads", icon: "threads.webp", label: "Threads", url: "https://www.threads.com/@transferwarsaw_taxi" },
];

function socialLink(channel, context) {
  const target = channel.url.startsWith("https://") ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="social-link ${context} social-${channel.id}" href="${channel.url}"${target} aria-label="${channel.label}" title="${channel.label}" data-name="${channel.label}"><img src="/assets/social/official/${channel.icon}" alt="" aria-hidden="true" width="23" height="23"><span class="social-label">${channel.label}</span></a>`;
}

function messengerButtons() {
  return `<div class="messenger-buttons">${socialChannels.map(channel => socialLink(channel, "social-inline")).join("")}</div>`;
}

const bookingLabels = {
  en: {
    from: "From", to: "To", date: "Trip date & time", passengers: "Passengers", car: "Vehicle class",
    quickButton: "Book a transfer", detailTitle: "Your transfer details",
    departure: "Pickup city or airport", pickupAddress: "Exact pickup address", dropAddress: "Address in Minsk",
    flight: "Flight number (if airport pickup)", luggage: "Suitcases", seats: "Child seats",
    name: "Your name", phone: "Contact phone", email: "Email (optional)", notes: "Additional requests",
    sedan: "Sedan", minivan: "Minivan / minibus", premium: "Premium",
    whatsapp: "Send via WhatsApp",
    submit: "Send booking enquiry", info: "Choose email or WhatsApp to open a pre-filled enquiry. Please send it; a booking is confirmed only after our manager replies.",
    airport: { vno: "Vilnius Airport (VNO)", waw: "Warsaw Chopin Airport (WAW)", wmi: "Warsaw Modlin Airport (WMI)", rix: "Riga Airport (RIX)" }
  },
  ru: {
    from: "Откуда", to: "Куда", date: "Дата и время поездки", passengers: "Пассажиры", car: "Класс автомобиля",
    quickButton: "Заказать трансфер", detailTitle: "Детали поездки",
    departure: "Город или аэропорт подачи", pickupAddress: "Точный адрес подачи", dropAddress: "Адрес в Минске",
    flight: "Номер рейса (если аэропорт)", luggage: "Чемоданы", seats: "Детские кресла",
    name: "Ваше имя", phone: "Телефон для связи", email: "Email (необязательно)", notes: "Пожелания к поездке",
    sedan: "Седан", minivan: "Минивэн / микроавтобус", premium: "Премиум",
    whatsapp: "Отправить в WhatsApp",
    submit: "Отправить заявку", info: "Выберите email или WhatsApp, чтобы подготовить заявку. Отправьте сообщение; бронирование подтверждает менеджер после ответа.",
    airport: { vno: "Аэропорт Вильнюса (VNO)", waw: "Варшава Шопен (WAW)", wmi: "Варшава Модлин (WMI)", rix: "Аэропорт Риги (RIX)" }
  },
  pl: {
    from: "Skąd", to: "Dokąd", date: "Data i godzina", passengers: "Pasażerowie", car: "Klasa samochodu",
    quickButton: "Zamów transfer", detailTitle: "Szczegóły przejazdu",
    departure: "Miasto lub lotnisko odbioru", pickupAddress: "Dokładny adres odbioru", dropAddress: "Adres w Mińsku",
    flight: "Numer lotu (odbiór z lotniska)", luggage: "Walizki", seats: "Foteliki dziecięce",
    name: "Imię i nazwisko", phone: "Telefon kontaktowy", email: "Email (opcjonalnie)", notes: "Dodatkowe uwagi",
    sedan: "Sedan", minivan: "Minivan / bus", premium: "Premium",
    whatsapp: "Wyślij przez WhatsApp",
    submit: "Wyślij zapytanie", info: "Wybierz e-mail lub WhatsApp, aby przygotować zapytanie. Wyślij wiadomość; rezerwację potwierdzi nasz koordynator.",
    airport: { vno: "Lotnisko Wilno (VNO)", waw: "Warszawa Chopin (WAW)", wmi: "Warszawa Modlin (WMI)", rix: "Lotnisko Ryga (RIX)" }
  },
  lt: {
    from: "Iš kur", to: "Į kur", date: "Kelionės data ir laikas", passengers: "Keleiviai", car: "Automobilio klasė",
    quickButton: "Užsakyti pervežimą", detailTitle: "Kelionės duomenys",
    departure: "Paėmimo miestas ar oro uostas", pickupAddress: "Tikslus paėmimo adresas", dropAddress: "Adresas Minske",
    flight: "Skrydžio numeris (oro uostui)", luggage: "Lagaminai", seats: "Vaikiškos kėdutės",
    name: "Jūsų vardas", phone: "Kontaktinis telefonas", email: "El. paštas (nebūtina)", notes: "Papildomi pageidavimai",
    sedan: "Sedanas", minivan: "Minivenas / mikroautobusas", premium: "Premium",
    whatsapp: "Siųsti per WhatsApp",
    submit: "Siųsti užklausą", info: "Pasirinkite el. paštą arba WhatsApp paruoštai užklausai atidaryti. Išsiųskite ją; užsakymą patvirtina vadybininkas.",
    airport: { vno: "Vilniaus oro uostas (VNO)", waw: "Varšuvos Šopeno oro uostas (WAW)", wmi: "Varšuvos Modlino oro uostas (WMI)", rix: "Rygos oro uostas (RIX)" }
  },
  lv: {
    from: "No kurienes", to: "Uz kurieni", date: "Brauciena datums un laiks", passengers: "Pasažieri", car: "Auto klase",
    quickButton: "Pasūtīt transfēru", detailTitle: "Brauciena informācija",
    departure: "Saņemšanas pilsēta vai lidosta", pickupAddress: "Precīza saņemšanas adrese", dropAddress: "Adrese Minskā",
    flight: "Reisa numurs (lidostai)", luggage: "Koferi", seats: "Bērnu sēdeklīši",
    name: "Jūsu vārds", phone: "Kontakttālrunis", email: "E-pasts (nav obligāts)", notes: "Papildu vēlmes",
    sedan: "Sedans", minivan: "Minivens / mikroautobuss", premium: "Premium",
    whatsapp: "Sūtīt ar WhatsApp",
    submit: "Nosūtīt pieprasījumu", info: "Izvēlieties e-pastu vai WhatsApp, lai atvērtu sagatavotu pieprasījumu. Nosūtiet ziņu; rezervāciju apstiprina koordinators.",
    airport: { vno: "Viļņas lidosta (VNO)", waw: "Varšavas Šopēna lidosta (WAW)", wmi: "Varšavas Modlinas lidosta (WMI)", rix: "Rīgas lidosta (RIX)" }
  }
};

for (const lang of ["de", "fr"]) {
  const translations = additionalLocales[lang];
  locale[lang] = { ...translations.site,
    routeTitle: key => translations.seo[key].h1
  };
  bookingLabels[lang] = translations.booking;
  bookingPopupUi[lang] = translations.popup;
  locationLabels[lang] = translations.location;
  routeSeo[lang] = translations.seo;
  routeExtras[lang] = translations.extras;
  airportHubLinks[lang] = translations.airportHub;
  bookingTrustContent[lang] = translations.trust;
  fleetCopy[lang] = translations.fleet;
  reverseJourneyCopy[lang] = translations.reverse;
}
for(const lang of Object.keys(locale)) {
  locale[lang].nav.guide = travelGuideContent[lang].nav;
  locale[lang].nav.longDistance = longDistanceSeo[lang].nav;
}
// City and airport names remain searchable in their original spelling as well.
for (const place of locationCatalog) {
  place.names.de ??= place.names.en;
  place.names.fr ??= place.names.en;
  if (place.id === "minsk") place.names.fr = "Minsk";
}

function locationField(lang, field, scope, initialValue) {
  const id = `${scope}-${field}-${lang}`;
  const menuId = `${id}-suggestions`;
  const labels = locationLabels[lang];
  const inputLabel = field === "fromPreset" ? bookingLabels[lang].from : bookingLabels[lang].to;
  return `<div class="location-control" data-location-picker data-location-mode="${field === "to" ? "to" : "from"}">
    <span class="location-leading-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>
    <input id="${id}" type="text" name="${field}" value="${esc(initialValue)}"
      placeholder="${esc(labels.type)}" autocomplete="off" spellcheck="false" enterkeyhint="next"
      role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-expanded="false"
      aria-controls="${menuId}" aria-label="${esc(inputLabel)}" required>
    <button type="button" class="location-clear" aria-label="${esc(labels.custom)}" title="${esc(labels.custom)}" hidden>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
    <div class="location-suggestions" role="listbox" id="${menuId}" aria-label="${esc(labels.search)}" hidden></div>
  </div>`;
}

function destinationPopup(lang) {
  // Compact, client-filtered suggestions replace the former full-screen city modal.
  // Provide all-language names and airport codes for cross-script search.
  const fromIds = new Set([...geoPlaces.map(place => place.id), "warsaw", "vilnius", "riga"]);
  const toIds = new Set(belarusDestinations.map(dest => dest.id));
  const entries = locationCatalog.filter(place => fromIds.has(place.id) || toIds.has(place.id))
    .map(place => ({
      id: place.id,
      mode: toIds.has(place.id) ? "to" : "from",
      type: place.type,
      label: place.names[lang] || place.names.en,
      terms: [place.id, ...new Set(Object.values(place.names)), ...geoPlaces.filter(item => item.id === place.id).map(item => item.code).filter(Boolean)].join(" "),
      country: belarusDestinations.some(dest => dest.id === place.id)
        ? "Belarus"
        : (geoPlaces.find(item => item.id === place.id)?.country || {warsaw:"PL",vilnius:"LT",riga:"LV"}[place.id] || ""),
      popular: (toIds.has(place.id) ? ["minsk","grodno","brest","msq","lida","vitebsk"] : ["warsaw","vilnius","riga","waw","vno","rix"]).includes(place.id)
    }));
  const data = {
    entries,
    text: {
      popular: locationLabels[lang].popular,
      custom: locationLabels[lang].custom,
      search: locationLabels[lang].search,
      city: locationLabels[lang].cities,
      airport: locationLabels[lang].airports,
      noResults: locationLabels[lang].empty,
      country: geoLocale[lang].countryLabels
    }
  };
  return `<script type="application/json" id="location-autocomplete-data">${JSON.stringify(data).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026")}</script>`;
}

function locationFormField(lang, field, scope, initialValue, className = "") {
  const id = `${scope}-${field}-${lang}`;
  const label = field === "fromPreset" ? bookingLabels[lang].from : bookingLabels[lang].to;
  return `<div class="location-form-field ${className}"><label for="${id}">${esc(label)}</label>${locationField(lang, field, scope, initialValue)}</div>`;
}

function carOptions(lang) {
  const l = bookingLabels[lang];
  return `<option value="sedan">${esc(l.sedan)}</option><option value="minivan">${esc(l.minivan)}</option><option value="premium">${esc(l.premium)}</option>`;
}

function passengerPicker(lang, scope) {
  const ui = bookingLabels[lang], words = bookingPopupUi[lang].passengerPicker;
  const id = `passenger-panel-${scope}-${lang}`;
  const counters = [
    ["adults", words.adults, 1],
    ["children", words.children, 0],
    ["infants", words.infants, 0],
    ["pets", words.pets, 0],
    ["luggage", words.suitcases, 1]
  ];
  const rows = counters.map(([name, label, defaultCount]) => `<div class="passenger-count-row" data-count-row="${name}">
    <span class="passenger-count-label">${esc(label)}</span>
    <div class="passenger-counter">
      <button type="button" data-step="-1" data-field="${name}" aria-label="${esc(label)} −">−</button>
      <output data-count-output="${name}">${defaultCount}</output>
      <button type="button" data-step="1" data-field="${name}" aria-label="${esc(label)} +">+</button>
    </div>
  </div>`).join("");
  const classes = ["any", "comfort", "business", "premium"];
  const options = classes.map((value, index) => `<button type="button" data-vehicle-class="${value}" aria-pressed="${index === 0 ? "true" : "false"}">${esc(words[value])}</button>`).join("");
  return `<div class="passenger-field" data-passenger-picker data-language="${lang}"
      data-passenger-one="${esc(words.passengerOne)}" data-passenger-many="${esc(words.passengerMany)}"
      data-max-warning="${esc(words.maxWarning)}">
    <span class="passenger-label">${esc(ui.passengers)}, ${esc(ui.car)}</span>
    <button type="button" class="passenger-toggle" aria-expanded="false" aria-controls="${id}" aria-label="${esc(words.open)}">
      <span data-passenger-summary>1 ${esc(words.passengerOne)} · ${esc(words.any)}</span>
      <span class="passenger-chevron" aria-hidden="true"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 7 5 5 5-5"/></svg></span>
    </button>
    <div class="passenger-panel" id="${id}" hidden>
      <div class="passenger-counters">${rows}</div>
      <fieldset class="passenger-class">
        <legend>${esc(words.classTitle)}</legend>
        <div class="passenger-class-grid">${options}</div>
      </fieldset>
      <p class="passenger-limit-warning" role="status" hidden>${esc(words.maxWarning)}</p>
      <button type="button" class="passenger-apply" data-apply-passengers>${esc(words.apply)}</button>
    </div>
    <input type="hidden" name="passengers" value="1">
    <input type="hidden" name="adults" value="1">
    <input type="hidden" name="children" value="0">
    <input type="hidden" name="infants" value="0">
    <input type="hidden" name="pets" value="0">
    <input type="hidden" name="luggage" value="1">
    <input type="hidden" name="carClass" value="any">
  </div>`;
}

function quickBooking(lang, routeKey = "vilnius", originOverride = null, destinationOverride = null) {
  const l = locale[lang], ui = bookingLabels[lang];
  return `<form class="quick-booking" data-lang="${lang}" action="#booking-dialog">
    ${locationFormField(lang, "fromPreset", "quick", originOverride !== null ? originOverride : l.fromNames[routeKey], "quick-from")}
    ${locationFormField(lang, "to", "quick", destinationOverride !== null ? destinationOverride : l.fieldValues.to, "quick-to")}
    <button type="submit" class="quick-submit">${esc(ui.quickButton)}</button>
  </form>`;
}

const compactBookingCopy = {
  "en": [
    "Book a transfer",
    "Route",
    "Travel date",
    "Contact details",
    "Leave your contact details and our team will get back to you.",
    "Additional trip details",
    "I agree to the",
    "privacy policy",
    "and the",
    "public offer",
    "Country code"
  ],
  "ru": [
    "Оформление трансфера",
    "Маршрут",
    "Дата поездки",
    "Контактные данные",
    "Оставьте контакты — менеджер свяжется с вами для подтверждения поездки.",
    "Дополнительные пожелания",
    "Я согласен с",
    "политикой конфиденциальности",
    "и",
    "публичной офертой",
    "Код страны"
  ],
  "pl": [
    "Zamów transfer",
    "Trasa",
    "Data podróży",
    "Dane kontaktowe",
    "Zostaw dane kontaktowe, a skontaktujemy się z Tobą w sprawie przejazdu.",
    "Dodatkowe informacje",
    "Akceptuję",
    "politykę prywatności",
    "i",
    "warunki oferty",
    "Numer kierunkowy"
  ],
  "lt": [
    "Užsakyti pervežimą",
    "Maršrutas",
    "Kelionės data",
    "Kontaktiniai duomenys",
    "Palikite kontaktinius duomenis ir susisieksime dėl kelionės.",
    "Papildoma informacija",
    "Sutinku su",
    "privatumo politika",
    "ir",
    "viešojo pasiūlymo sąlygomis",
    "Šalies kodas"
  ],
  "lv": [
    "Pieteikt transfēru",
    "Maršruts",
    "Brauciena datums",
    "Kontaktinformācija",
    "Atstājiet kontaktinformāciju, un mēs ar jums sazināsimies par braucienu.",
    "Papildu informācija",
    "Piekrītu",
    "privātuma politikai",
    "un",
    "publiskā piedāvājuma noteikumiem",
    "Valsts kods"
  ],
  "fr": [
    "Réserver un transfert",
    "Trajet",
    "Date du trajet",
    "Coordonnées",
    "Laissez vos coordonnées pour que nous puissions confirmer le trajet avec vous.",
    "Précisions sur le trajet",
    "J’accepte la",
    "politique de confidentialité",
    "et les",
    "conditions de l’offre",
    "Indicatif du pays"
  ],
  "de": [
    "Transfer buchen",
    "Strecke",
    "Reisedatum",
    "Kontaktdaten",
    "Hinterlassen Sie Ihre Kontaktdaten. Wir melden uns bei Ihnen zur Bestätigung der Fahrt.",
    "Weitere Fahrtwünsche",
    "Ich akzeptiere die",
    "Datenschutzerklärung",
    "und die",
    "Angebotsbedingungen",
    "Ländervorwahl"
  ]
};
const bookingDialCodes = [["BY", "+375"], ["LT", "+370"], ["PL", "+48"], ["LV", "+371"], ["AT", "+43"], ["AZ", "+994"], ["BE", "+32"], ["CZ", "+420"], ["DE", "+49"], ["DK", "+45"], ["EE", "+372"], ["ES", "+34"], ["FI", "+358"], ["FR", "+33"], ["GB", "+44"], ["GE", "+995"], ["GR", "+30"], ["HR", "+385"], ["HU", "+36"], ["IE", "+353"], ["IL", "+972"], ["IT", "+39"], ["KG", "+996"], ["KZ", "+7"], ["MD", "+373"], ["NL", "+31"], ["NO", "+47"], ["PT", "+351"], ["RO", "+40"], ["RU", "+7"], ["SE", "+46"], ["SK", "+421"], ["TR", "+90"], ["UA", "+380"], ["US", "+1"], ["UZ", "+998"]];
function bookingForm(lang, routeKey = "vilnius", originOverride = null, destinationOverride = null) {
  const l = locale[lang], ui = bookingLabels[lang], popup = bookingPopupUi[lang];
  const [title,route,date,contact,intro,extras,agree,privacy,and,offer,codeLabel] = compactBookingCopy[lang];
  return `<dialog class="booking-dialog" id="booking-dialog" aria-labelledby="booking-dialog-title">
    <div class="booking-dialog-shell">
      <div class="booking-dialog-header"><h2 id="booking-dialog-title">${esc(title)}</h2>
        <button type="button" class="booking-dialog-close" data-close-booking aria-label="${esc(popup.close)}"><span aria-hidden="true">×</span></button>
      </div>
      <form class="booking-form" data-lang="${lang}" data-email="${email}" data-sending="${esc(popup.sending)}" data-send-error="${esc(popup.sendError)}" data-storage-success="${esc(popup.storageSuccess)}" data-invalid-phone="${esc(popup.invalidPhone)}" data-invalid-route="${esc(popup.invalidRoute)}" data-invalid-form="${esc(popup.invalidForm)}" data-rate-limited="${esc(popup.rateLimited)}" data-service-unavailable="${esc(popup.serviceUnavailable)}" data-network-error="${esc(popup.networkError)}" data-capacity-error="${esc(fleetCopy[lang].capacityError)}" action="/api/booking" method="post">
        <h3 class="full">${esc(route)}</h3>
        ${locationFormField(lang, "fromPreset", "details", originOverride !== null ? originOverride : l.fromNames[routeKey])}
        ${locationFormField(lang, "to", "details", destinationOverride !== null ? destinationOverride : l.fieldValues.to)}
        <label class="full"><span>${esc(date)}</span><input type="date" name="date" required></label>
        ${passengerPicker(lang, "details")}
        <details class="booking-extras full"><summary>${esc(extras)}</summary>
        <label class="vehicle-model-field full"><span>${esc(fleetCopy[lang].choiceLabel)}</span>
          <select name="vehicleModel" aria-describedby="vehicle-choice-note">
            <option value="">${esc(fleetCopy[lang].placeholder)}</option>
            ${fleetCatalog.map(car => `<option value="${car.id}" data-seats="${car.seats}">${esc(car.name)} · ${car.seats} ${esc(fleetCopy[lang].seats)}</option>`).join("")}
          </select>
          <small id="vehicle-choice-note">${esc(fleetCopy[lang].choiceNote)}</small>
        </label>
        <label><span>${esc(ui.seats)}</span><input type="number" min="0" max="8" name="childSeats" value="0"></label>
        <label><span>${esc(ui.flight)}</span><input name="flight" placeholder="VNO / WAW / WMI / RIX"></label>
        </details>
        <div class="booking-contact-intro full"><h3>${esc(contact)}</h3><p>${esc(intro)}</p></div>
        <input class="full" name="customerName" autocomplete="name" placeholder="${esc(ui.name)}" aria-label="${esc(ui.name)}" required>
        <input type="email" name="customerEmail" autocomplete="email" placeholder="${esc(ui.email)}" aria-label="${esc(ui.email)}">
        <div class="booking-telephone"><select data-dial-code aria-label="${esc(codeLabel)}">${bookingDialCodes.map(([iso,code])=>`<option value="${code}">${iso} ${code}</option>`).join("")}</select><input type="tel" name="phone" autocomplete="tel" inputmode="tel" maxlength="50" placeholder="${esc(ui.phone)}" aria-label="${esc(ui.phone)}" required></div>
        <textarea class="full" name="notes" rows="2" placeholder="${esc(ui.notes)}" aria-label="${esc(ui.notes)}"></textarea>
        <label class="booking-consent full"><input type="checkbox" required><span>${esc(agree)} <a href="https://comfortline.by/privacy" target="_blank" rel="noopener">${esc(privacy)}</a> ${esc(and)} <a href="https://comfortline.by/terms" target="_blank" rel="noopener">${esc(offer)}</a></span></label>
        <div class="booking-spam-trap" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <button type="submit" class="booking-prepare">${esc(ui.submit)} ${icons.arrow}</button>
        <p class="booking-status" role="status" aria-live="polite" hidden></p>
        <small class="booking-explanation">${esc(popup.formNotice)}</small>
      </form>
    </div>
  </dialog>`;
}

function faq(l) {
  return `<section class="section faq-section" id="faq"><div class="section-head"><span class="eyebrow">FAQ</span><h2>${esc(l.faqTitle)}</h2></div><div class="faq-list">${l.faqs.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join("")}</div></section>`;
}

function footer(l) {
  return `<footer id="operator-info"><div class="footer-grid"><div><a class="brand footer-brand" href="${l.home}"><img class="brand-logo" src="/assets/comfortline-logo-dark.svg" alt="ComfortLine" width="200" height="56"></a><p>${esc(l.footerText)}</p></div><div><strong>${esc(l.nav.contact)}</strong><a href="tel:${phoneHref}">${phoneDisplay}</a><a href="mailto:${email}">${email}</a><a href="https://comfortline.by" rel="noopener">comfortline.by</a>${messengerButtons()}</div><div><strong>${esc(l.nav.routes)}</strong>${Object.keys(routes).map(key => `<a href="${routePath(l.code, key)}">${esc(l.routeNames[key])}</a>`).join("")}<a href="${geoIndexPath(l.code,"airport")}">${esc(geoLocale[l.code].browseAirports)}</a><a href="${geoIndexPath(l.code,"city")}">${esc(geoLocale[l.code].browseCities)}</a><a href="${destinationIndexPath(l.code)}">${esc(destinationLocale[l.code].browse)}</a><a href="${longDistancePath(l.code)}">${esc(l.nav.longDistance)}</a><a href="${guidePath(l.code)}">${esc(l.nav.guide)}</a></div></div><div class="legal"><span>${esc(l.license)}</span><span>© 2026 ComfortLine. ${esc(l.rights)}</span></div></footer>`;
}

function floatingContact() {
  return `<nav class="floating-social" aria-label="ComfortLine messaging and social profiles">${socialChannels.map(channel => socialLink(channel, "social-floating")).join("")}</nav>`;
}

function layout({ lang, title, description, canonical, alternates, body, schema, routeKey = "vilnius", originOverride = null, destinationOverride = null, ogImage = null }) {
  const l = locale[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="byComfortLine"><meta property="og:locale" content="${esc(l.locale)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${esc(ogImage||base+"/assets/comfortline-transfer-van.webp")}"><meta name="twitter:image" content="${esc(ogImage||base+"/assets/comfortline-transfer-van.webp")}"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${canonical}">${alternates}<meta name="theme-color" content="#081a2d"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/baltic-atlas.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script><script src="/assets/app.js" defer></script></head><body>${body}${bookingForm(lang, routeKey, originOverride, destinationOverride)}${destinationPopup(lang)}${floatingContact()}</body></html>`;
}

function businessSchema(lang, url) {
  const l = locale[lang];
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": base + "/#business",
    name: "ComfortLine",
    alternateName: "byComfortLine",
    url: base + "/",
    telephone: phoneHref,
    email,
    foundingDate: "2015",
    areaServed: ["Belarus", "Lithuania", "Poland", "Latvia"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Фёдорова, 19-10",
      addressLocality: "Минск",
      addressCountry: "BY"
    },
    sameAs: [
      reviewProfiles.google, reviewProfiles.tripadvisor,
      "https://www.instagram.com/transfer_comfortline/",
      "https://t.me/transfer_comfortline",
      "https://m.me/103816619260365",
      "https://www.threads.com/@transferwarsaw_taxi"
    ],
    slogan: l.footerText
  };
}



function renderBorderStoryCitation(text) {
  return esc(text).replace(/\[(\d{1,2})\]/g,(_,num)=>`<a class="guide-article-ref" href="#guide-source-${num}" aria-label="Source ${num}">[${num}]</a>`);
}
const tripAdvice = {
  en: ["Private transfers to Minsk", "Choosing a vehicle", "Send the number of passengers and the dimensions of bulky items. Before booking, confirm the luggage space, waiting fees if your flight is delayed and cancellation terms."],
  ru: ["Индивидуальные трансферы в Минск", "Как выбрать машину", "Укажите число пассажиров и размеры крупного багажа. Перед бронированием уточните, поместятся ли все вещи, сколько стоит ожидание при задержке рейса и как отменить заказ."],
  pl: ["Prywatne transfery do Mińska", "Jak wybrać samochód", "Podaj liczbę pasażerów i wymiary dużego bagażu. Przed rezerwacją zapytaj o miejsce na walizki, koszt oczekiwania w razie opóźnienia lotu i warunki anulowania."],
  lt: ["Privatūs pervežimai į Minską", "Kaip pasirinkti automobilį", "Nurodykite keleivių skaičių ir didelių daiktų matmenis. Prieš užsakydami pasitikslinkite, ar tilps bagažas, kiek kainuos laukimas vėluojant skrydžiui ir kokios yra atšaukimo sąlygos."],
  lv: ["Privātie transfēri uz Minsku", "Kā izvēlēties automašīnu", "Norādiet pasažieru skaitu un lielās bagāžas izmērus. Pirms rezervācijas noskaidrojiet, vai pietiks vietas bagāžai, cik maksā gaidīšana lidojuma kavēšanās gadījumā un kādi ir atcelšanas noteikumi."],
  de: ["Private Transfers nach Minsk", "Welches Fahrzeug passt?", "Nennen Sie die Personenzahl und die Maße sperriger Gepäckstücke. Klären Sie vor der Buchung den Platzbedarf, die Wartekosten bei Flugverspätung und die Stornobedingungen."],
  fr: ["Transferts privés vers Minsk", "Quel véhicule choisir ?", "Indiquez le nombre de voyageurs et les dimensions des bagages encombrants. Avant de réserver, vérifiez la place disponible, les frais d’attente en cas de retard du vol et les conditions d’annulation."]
};

function minskLinks(lang, cities, airports = []) {
  const links = cities.map(key =>
    `<a href="${routePath(lang,key)}">${esc(locale[lang].routeNames[key])} · ${esc(startingFare(lang,key))}</a>`);
  for (const id of airports) {
    links.push(`<a href="${geoPath(lang,id)}">${esc(originLabel(lang,geoIds.get(id)))} → ${esc(minskDestination.names[lang])}</a>`);
  }
  return links.join(" · ");
}

function guideTransfers(lang, cities, airports) {
  return `<aside class="guide-article-checklist"><h2>${esc(tripAdvice[lang][0])}</h2>
    <p>${minskLinks(lang,cities,airports)}</p><p>${esc(fareCopy[lang][4])}</p></aside>`;
}

const vehicleHeadings = {
  en: ["Vehicle","Seats","Suitcases"], ru: ["Автомобиль","Места","Чемоданы"],
  pl: ["Samochód","Miejsca","Walizki"], lt: ["Automobilis","Vietos","Lagaminai"],
  lv: ["Auto","Vietas","Koferi"], de: ["Fahrzeug","Sitzplätze","Koffer"],
  fr: ["Véhicule","Places","Valises"]
};

function vehicleChoice(lang,key) {
  const [,heading,advice] = tripAdvice[lang];
  const columns = vehicleHeadings[lang].map(label => `<th scope="col">${esc(label)}</th>`).join("");
  const rows = fleetCatalog.map(car =>
    `<tr><th scope="row">${esc(car.name)}</th><td>${car.seats}</td><td>${car.bags}</td></tr>`).join("");
  const whatsapp = socialChannels.find(channel => channel.id === "whatsapp").url;
  const [quote, date, bags, address] = vilniusTripOptions[lang].slice(8);
  const message = [locale[lang].routeNames[key],date + ": ",bookingLabels[lang].pickupAddress + ": ",bags + ": ",address + ": "].join("\n");
  return `<section class="section route-fares"><h2>${esc(heading)}</h2>
    <table><thead><tr>${columns}</tr></thead>
    <tbody>${rows}</tbody></table><p>${esc(advice)}</p>
    ${key === "warsaw" ? `<a class="button primary" href="${whatsapp}?text=${encodeURIComponent(message)}">${esc(quote)}</a>` : ""}
  </section>`;
}

function borderStoryPage(lang) {
  const l=locale[lang], c=borderPassportArticle[lang];
  const canonical=base+borderStoryPath(lang);
  const title=c.title+" | ComfortLine";
  const sections=c.sections.map(([heading,...paragraphs],i)=>`<section class="guide-article-section" id="section-${i+1}"><h2>${esc(heading)}</h2>${paragraphs.map(paragraph=>`<p>${renderBorderStoryCitation(paragraph)}</p>`).join("")}</section>`).join("");
  const checklist=c.checks.map(line=>`<li>${esc(line)}</li>`).join("");
  const sources=borderPassportSources.map((source,i)=>`<li id="guide-source-${i+1}"><span class="guide-article-source-number">[${i+1}]</span><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} </a></li>`).join("");
  const body=`${header(lang,"guide-story",borderStorySlug)}<main class="guide-article-root" id="main-content">
    <article class="guide-article" itemscope itemtype="https://schema.org/BlogPosting">
    <div class="guide-article-header">
      <nav class="guide-article-breadcrumb" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span aria-hidden="true">/</span><a href="${guidePath(lang)}">${esc(l.nav.guide)}</a></nav>
      <span class="guide-article-kicker">${esc(c.tag)}</span><h1 itemprop="headline">${esc(c.title)}</h1>
      <p class="guide-article-lead" itemprop="description">${esc(c.description)}</p><div class="guide-article-meta"><span>ComfortLine</span><span aria-hidden="true">·</span><time datetime="2026-11-03" itemprop="datePublished">${esc(c.reviewed)} · 03.11.2026</time></div>
    </div>
    <div class="guide-article-body">
      <aside class="guide-article-warning" aria-label="${esc(c.disclaimerTitle)}"><strong>${esc(c.disclaimerTitle)}</strong><p>${esc(c.disclaimer)}</p></aside>
      <figure class="guide-article-cartoon guide-article-cartoon--passport">
        <img src="${passportStoryIllustration}" width="1280" height="960" loading="eager" decoding="async" fetchpriority="high" alt="${esc(passportStoryCaptions[lang])}">
        <figcaption>${esc(passportStoryCaptions[lang])}</figcaption>
      </figure>
      ${sections}
      <section class="guide-article-checklist" aria-label="${esc(c.checklist)}"><h2>${esc(c.checklist)}</h2><ul>${checklist}</ul></section>
      <section class="guide-article-sources" id="official-sources" aria-label="${esc(c.sources)}"><h2>${esc(c.sources)}</h2><ol>${sources}</ol></section>
      ${guideTransfers(lang,["warsaw"],["waw","wmi"])}
    <div class="guide-article-back"><a href="${guidePath(lang)}">← ${esc(c.back)}</a></div>
    </div></article></main>${footer(l)}`;
  const schema={"@context":"https://schema.org","@graph":[
    businessSchema(lang,canonical),
    {"@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":canonical},"headline":c.title,"description":c.description,
     "datePublished":"2026-11-03","dateModified":"2026-11-03","inLanguage":lang,"image":base+passportStoryIllustration,"author":{"@type":"Organization","name":"ComfortLine"},"publisher":{"@type":"Organization","name":"ComfortLine","url":base+"/"},
     "citation":borderPassportSources.map(source=>source.url)},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
      {"@type":"ListItem","position":2,"name":l.nav.guide,"item":base+guidePath(lang)},
      {"@type":"ListItem","position":3,"name":c.shortTitle,"item":canonical}
    ]}
  ]};
  return layout({lang,title,description:c.description,canonical,alternates:borderStoryAlternates(),body,schema,ogImage:base+passportStoryIllustration});
}


const carStoryIllustration="/assets/stories/lithuania-belarus-165mm-border.webp";
const passportStoryIllustration="/assets/stories/dual-passport-no-departure.webp";
const passportStoryCaptions={"en":"Satirical illustration: a dual citizen discovers that leaving a second passport at home may disrupt a border crossing. Document requirements depend on the person and the country.","ru":"Сатирическая иллюстрация: путешественник с двойным гражданством забыл второй паспорт дома и столкнулся с проблемой на границе. Требования зависят от гражданства и страны.","pl":"Ilustracja satyryczna: podróżny z podwójnym obywatelstwem zapomniał drugiego paszportu i napotkał problem na granicy. Wymagania zależą od państwa i sytuacji.","lt":"Satyrinė iliustracija: dvigubą pilietybę turintis keliautojas pamiršo antrąjį pasą ir susidūrė su problema pasienyje. Reikalavimai priklauso nuo valstybės ir aplinkybių.","lv":"Satīriska ilustrācija: ceļotājs ar dubultpilsonību mājās aizmirsa otru pasi un saskārās ar robežas problēmu. Prasības atkarīgas no valsts un situācijas.","de":"Satirische Illustration: Ein Reisender mit doppelter Staatsangehörigkeit hat den zweiten Pass zu Hause vergessen und erlebt Probleme an der Grenze. Die Anforderungen sind länder- und fallabhängig.","fr":"Illustration satirique : un voyageur ayant une double nationalité a oublié son deuxième passeport et rencontre une difficulté à la frontière. Les règles varient selon les pays et les situations."};
function renderCarStoryText(text){
  return esc(text).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\[(\d{1,2})\]/g,(_,num)=>`<a class="guide-article-ref" href="#guide-source-${num}" aria-label="Source ${num}">[${num}]</a>`);
}
function carStoryPage(lang){
  const l=locale[lang],c=carSanctionsArticle[lang],canonical=base+carStoryPath(lang);
  const sections=c.sections.map(([heading,...paragraphs],i)=>`<section class="guide-article-section" id="section-${i+1}"><h2>${esc(heading)}</h2>${paragraphs.map(text=>`<p>${renderCarStoryText(text)}</p>`).join("")}</section>`).join("");
  const checklist=c.checks.map(text=>`<li>${esc(text)}</li>`).join("");
  const sources=carSanctionsSources.map((source,i)=>`<li id="guide-source-${i+1}"><span class="guide-article-source-number">[${i+1}]</span><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} </a></li>`).join("");
  const body=`${header(lang,"car-story",carStorySlug)}<main class="guide-article-root" id="main-content">
  <article class="guide-article" itemscope itemtype="https://schema.org/BlogPosting">
  <div class="guide-article-header">
    <nav class="guide-article-breadcrumb" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span aria-hidden="true">/</span><a href="${guidePath(lang)}">${esc(l.nav.guide)}</a></nav>
    <span class="guide-article-kicker">${esc(c.tag)}</span><h1 itemprop="headline">${esc(c.title)}</h1><p class="guide-article-lead" itemprop="description">${esc(c.description)}</p>
    <div class="guide-article-meta"><span>ComfortLine</span><span aria-hidden="true">·</span><time datetime="2026-11-03" itemprop="datePublished">${esc(c.reviewed)}</time></div>
  </div>
  <div class="guide-article-body">
    <aside class="guide-article-warning" aria-label="${esc(c.disclaimerTitle)}"><strong>${esc(c.disclaimerTitle)}</strong><p>${esc(c.disclaimer)}</p></aside>
    <figure class="guide-article-cartoon">
      <img src="${carStoryIllustration}" width="1440" height="810" loading="eager" decoding="async" fetchpriority="high" alt="${esc(c.illustrationCaption)}">
      <figcaption>${esc(c.illustrationCaption)}</figcaption>
    </figure>
    ${sections}
    <section class="guide-article-checklist" aria-label="${esc(c.checklist)}"><h2>${esc(c.checklist)}</h2><ul>${checklist}</ul></section>
    <section class="guide-article-sources" id="official-sources" aria-label="${esc(c.sources)}"><h2>${esc(c.sources)}</h2><ol>${sources}</ol></section>
    ${guideTransfers(lang,["vilnius"],["vno"])}
    <div class="guide-article-back"><a href="${guidePath(lang)}">← ${esc(c.back)}</a></div>
  </div></article></main>${footer(l)}`;
  const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
    {"@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":canonical},"headline":c.title,"description":c.description,
      "datePublished":"2026-11-03","dateModified":"2026-11-03","inLanguage":lang,
      "image":base+carStoryIllustration,"author":{"@type":"Organization","name":"ComfortLine"},
      "publisher":{"@type":"Organization","name":"ComfortLine","url":base+"/"},
      "citation":carSanctionsSources.map(source=>source.url)},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
      {"@type":"ListItem","position":2,"name":l.nav.guide,"item":base+guidePath(lang)},
      {"@type":"ListItem","position":3,"name":c.shortTitle,"item":canonical}
    ]}]};
  return layout({lang,title:c.title+" | ComfortLine",description:c.description,canonical,alternates:carStoryAlternates(),body,schema,ogImage:base+carStoryIllustration});
}


const ikeaStoryKinds = {"ru":["столешница стульчика","сиденье стульчика","ножки стульчика","горшок","деревянная железная дорога","детские приборы","детская ступенька","мягкая игрушка","счёты","игрушечная касса","игрушка","корзина с игрушечными продуктами","детское сиденье на унитаз","цветные карандаши","мелки","фломастеры"],"en":["high-chair tray","high-chair seat","high-chair legs","children's potty","wooden railway","children's cutlery","children's step stool","green soft toy","abacus","toy cash register","toy","play shopping basket","children's toilet seat","coloured pencils","chalk","felt-tip pens"],"pl":["blat krzesełka","siedzisko krzesełka","nogi krzesełka","nocnik","drewniana kolejka","sztućce dziecięce","podnóżek dla dzieci","zielona przytulanka","liczydło","kasa do zabawy","zabawka","koszyk do zabawy w sklep","nakładka na sedes","kredki ołówkowe","kreda","flamastry"],"lt":["kėdutės padėklas","kėdutės sėdynė","kėdutės kojos","puodukas","medinis traukinukas","vaikiški stalo įrankiai","laiptelis","žalias minkštas žaislas","skaitytuvai","žaislinė kasa","žaislas","žaislinis pirkinių krepšelis","tualeto dangčio sėdynė","spalvoti pieštukai","kreidelės","flomasteriai"],"lv":["krēsliņa paplāte","krēsliņa sēdeklis","krēsliņa kājas","bērnu podiņš","koka dzelzceļš","bērnu galda piederumi","bērnu pakāpiens","zaļa mīkstā rotaļlieta","skaitīkļi","rotaļu kase","rotaļlieta","rotaļu iepirkumu grozs","tualetes sēdekļa uzlika","krāsainie zīmuļi","krītiņi","flomāsteri"],"de":["Hochstuhl-Tablett","Hochstuhl-Sitz","Hochstuhl-Beine","Kindertöpfchen","Holzeisenbahn","Kinderbesteck","Kindertritt","grünes Stofftier","Abakus","Spielkasse","Spielzeug","Spiel-Einkaufskorb","Toilettensitz für Kinder","Buntstifte","Kreide","Filzstifte"],"fr":["plateau de chaise haute","siège de chaise haute","pieds de chaise haute","pot pour enfant","train en bois","couverts pour enfant","marchepied","peluche verte","boulier","caisse jouet","jouet","panier d'aliments jouets","réducteur de toilettes","crayons de couleur","craies","feutres"]};
const ikeaStoryFactsLabels = {"en":["Personal-use value ceiling","Personal-use weight ceiling","Products on the shopping list"],"ru":["Лимит стоимости для личных товаров","Лимит веса для личных товаров","Артикулов в списке покупок"],"pl":["Limit wartości zakupów osobistych","Limit masy zakupów osobistych","Artykułów na liście"],"lt":["Asmeninių prekių vertės riba","Asmeninių prekių svorio riba","Prekių sąraše"],"lv":["Personīgo preču vērtības robeža","Personīgo preču svara robeža","Preces sarakstā"],"de":["Wertgrenze für persönlichen Bedarf","Gewichtsgrenze für persönlichen Bedarf","Artikel auf der Einkaufsliste"],"fr":["Plafond de valeur pour usage personnel","Plafond de poids pour usage personnel","Références sur la liste"]};
function ikeaStoryPage(lang){
 const l=locale[lang],c=ikeaKidsArticle[lang],canonical=base+ikeaStoryPath(lang);
 const kinds=ikeaStoryKinds[lang];
 const list=ikeaKidsProducts.map(([sku,name],i)=>`<li class="guide-ikea-product"><span class="guide-ikea-sku">${esc(sku)}</span><span class="guide-ikea-item"><strong>${esc(name)}</strong><small>${esc(kinds[i])}</small></span></li>`).join("");
 const inventory=`<section class="guide-ikea-inventory" id="ikea-shopping-list"><h2>${esc(c.productsTitle)}</h2><p>${esc(c.productsIntro)}</p><ol>${list}</ol></section>`;
 const sections=c.sections.map(([heading,...paragraphs],i)=>`<section class="guide-article-section" id="section-${i+1}"><h2>${esc(heading)}</h2>${paragraphs.map(text=>`<p>${renderCarStoryText(text)}</p>`).join("")}</section>`+(i===0?inventory:"")).join("");
 const checklist=c.checklist.map(item=>`<li>${esc(item)}</li>`).join("");
 const sources=ikeaKidsSources.map((source,i)=>`<li id="guide-source-${i+1}"><span class="guide-article-source-number">[${i+1}]</span><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} </a></li>`).join("");
 const body=`${header(lang,"ikea-story",ikeaStorySlug)}<main class="guide-article-root" id="main-content"><article class="guide-article" itemscope itemtype="https://schema.org/BlogPosting">
 <div class="guide-article-header"><nav class="guide-article-breadcrumb" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span aria-hidden="true">/</span><a href="${guidePath(lang)}">${esc(l.nav.guide)}</a></nav>
 <span class="guide-article-kicker">${esc(c.tag)}</span><h1 itemprop="headline">${esc(c.title)}</h1><p class="guide-article-lead" itemprop="description">${esc(c.description)}</p>
 <div class="guide-article-meta"><span>ComfortLine</span><span aria-hidden="true">·</span><time datetime="2026-11-03" itemprop="datePublished">${esc(c.reviewed)}</time></div></div>
 <div class="guide-article-body">
 <aside class="guide-article-warning" aria-label="${esc(c.disclaimerTitle)}"><strong>${esc(c.disclaimerTitle)}</strong><p>${esc(c.disclaimer)}</p></aside>
 <div class="guide-ikea-facts"><div><strong>500 €</strong><span>${esc(ikeaStoryFactsLabels[lang][0])}</span></div><div><strong>25 kg</strong><span>${esc(ikeaStoryFactsLabels[lang][1])}</span></div><div><strong>16 IKEA</strong><span>${esc(ikeaStoryFactsLabels[lang][2])}</span></div></div>
 ${sections}
 <section class="guide-article-checklist" aria-label="${esc(c.checklistTitle)}"><h2>${esc(c.checklistTitle)}</h2><ul>${checklist}</ul></section>
 <section class="guide-article-sources" id="official-sources" aria-label="${esc(c.sources)}"><h2>${esc(c.sources)}</h2><ol>${sources}</ol></section>
 ${guideTransfers(lang,["vilnius","warsaw"])}
    <div class="guide-article-back"><a href="${guidePath(lang)}">← ${esc(c.back)}</a></div>
 </div></article></main>${footer(l)}`;
 const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
 {"@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":canonical},"headline":c.title,"description":c.description,
 "datePublished":"2026-11-03","dateModified":"2026-11-03","inLanguage":lang,"author":{"@type":"Organization","name":"ComfortLine"},"publisher":{"@type":"Organization","name":"ComfortLine","url":base+"/"},"citation":ikeaKidsSources.map(item=>item.url)},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},{"@type":"ListItem","position":2,"name":l.nav.guide,"item":base+guidePath(lang)},{"@type":"ListItem","position":3,"name":c.shortTitle,"item":canonical}]}]};
 return layout({lang,title:c.title+" | ComfortLine",description:c.description,canonical,alternates:ikeaStoryAlternates(),body,schema});
}


function cashStoryPage(lang){
  const l=locale[lang],c=cashSixtyArticle[lang],canonical=base+cashStoryPath(lang),media=cashStoryImageLabels[lang];
  const sections=c.sections.map(([heading,...paragraphs],i)=>`<section class="guide-article-section" id="section-${i+1}"><h2>${esc(heading)}</h2>${paragraphs.map(text=>`<p>${renderCarStoryText(text)}</p>`).join("")}</section>`+(i===6?`<figure class="guide-article-cartoon guide-article-cartoon--cash-guide">
      <a class="guide-image-enlarge" href="${cashStoryInfographic}" target="_blank" rel="noopener noreferrer" aria-label="${esc(media.view)}">
        <img src="${cashStoryInfographic}" width="1672" height="941" loading="lazy" decoding="async" alt="${esc(media.caption)}">
      </a>
      <figcaption>${esc(media.caption)}</figcaption>
    </figure>`:"")).join("");
  const checklist=c.checklist.map(item=>`<li>${esc(item)}</li>`).join("");
  const sources=cashSixtySources.map((source,i)=>`<li id="guide-source-${i+1}"><span class="guide-article-source-number">[${i+1}]</span><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title)} </a></li>`).join("");
  const factValues=["€60?","€10,000","$10,000"];
  const facts=c.facts.map((label,i)=>`<div><strong>${factValues[i]}</strong><span>${esc(label)}</span></div>`).join("");
  const body=`${header(lang,"cash-story",cashStorySlug)}<main class="guide-article-root" id="main-content"><article class="guide-article" itemscope itemtype="https://schema.org/BlogPosting">
    <div class="guide-article-header">
      <nav class="guide-article-breadcrumb" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span aria-hidden="true">/</span><a href="${guidePath(lang)}">${esc(l.nav.guide)}</a></nav>
      <span class="guide-article-kicker">${esc(c.tag)}</span><h1 itemprop="headline">${esc(c.title)}</h1><p class="guide-article-lead" itemprop="description">${esc(c.description)}</p>
      <div class="guide-article-meta"><span>ComfortLine</span><span aria-hidden="true">·</span><time datetime="2026-11-03" itemprop="datePublished">${esc(c.reviewed)}</time></div>
    </div>
    <div class="guide-article-body">
      <aside class="guide-article-warning" aria-label="${esc(c.disclaimerTitle)}"><strong>${esc(c.disclaimerTitle)}</strong><p>${esc(c.disclaimer)}</p></aside>
      <figure class="guide-article-cartoon guide-article-cartoon--cash">
        <a class="guide-image-enlarge" href="${cashStoryArt}" target="_blank" rel="noopener noreferrer" aria-label="${esc(media.view)}"><img src="${cashStoryArt}" width="1672" height="941" loading="eager" decoding="async" fetchpriority="high" alt="${esc(c.figureCaption)}"></a>
        <figcaption>${esc(c.figureCaption)}</figcaption>
      </figure>
      <div class="guide-cash-facts">${facts}</div>
      ${sections}
      <section class="guide-article-checklist" aria-label="${esc(cashChecklistHeading[lang])}"><h2>${esc(cashChecklistHeading[lang])}</h2><ul>${checklist}</ul></section>
      <section class="guide-article-sources" id="official-sources" aria-label="${esc(c.sources||cashSourcesHeading[lang])}"><h2>${esc(c.sources||cashSourcesHeading[lang])}</h2><ol>${sources}</ol></section>
      ${guideTransfers(lang,["vilnius","riga"])}
    <div class="guide-article-back"><a href="${guidePath(lang)}">← ${esc(c.back)}</a></div>
    </div></article></main>${footer(l)}`;
  const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
    {"@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":canonical},"headline":c.title,"description":c.description,
    "datePublished":"2026-11-03","dateModified":"2026-11-03","inLanguage":lang,"image":base+cashStoryArt,
    "author":{"@type":"Organization","name":"ComfortLine"},"publisher":{"@type":"Organization","name":"ComfortLine","url":base+"/"},
    "citation":cashSixtySources.map(item=>item.url)},
    {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
     {"@type":"ListItem","position":2,"name":l.nav.guide,"item":base+guidePath(lang)},
     {"@type":"ListItem","position":3,"name":c.shortTitle,"item":canonical}]}]};
  return layout({lang,title:c.title+" | ComfortLine",description:c.description,canonical,alternates:cashStoryAlternates(),body,schema,ogImage:base+cashStoryArt});
}
const cashSourcesHeading={ru:"Официальные источники и первоисточники",en:"Official sources and original legal texts",pl:"Dokumenty urzędowe i źródła",lt:"Oficialūs teisės aktai ir šaltiniai",lv:"Oficiālie avoti un tiesību akti",de:"Amtliche Quellen und Gesetzestexte",fr:"Sources officielles et textes de loi"};
const cashChecklistHeading={ru:"Перед поездкой: проверочный список",en:"Pre-departure cash checklist",pl:"Lista kontrolna przed wyjazdem",lt:"Patikrinimai prieš kelionę",lv:"Pirms izbraukšanas pārbaudiet",de:"Checkliste vor der Abreise",fr:"À vérifier avant le départ"};

function travelGuideContributionForm(lang) {
  const c=editorialContributionLocale[lang];
  return `<section class="travel-guide-contribute" id="share-your-story" aria-labelledby="travel-guide-contribute-title">
    <div class="travel-guide-contribute-heading">
      <span class="travel-guide-eyebrow">COMFORTLINE · ${esc(travelGuideContent[lang].nav)}</span>
      <h2 id="travel-guide-contribute-title">${esc(c.heading)}</h2>
      <p>${esc(c.intro)}</p>
    </div>
    <form class="travel-guide-story-form" data-travel-guide-submission data-lang="${lang}" data-sending="${esc(c.sending)}" data-success="${esc(c.success)}" data-error="${esc(c.error)}" data-validation="${esc(c.validation)}" data-rate-limited="${esc(c.tooMany)}" method="post" action="/api/travel-guide-submission">
      <div class="guide-story-form-grid">
        <label class="guide-story-form-field guide-story-type">
          <span>${esc(c.type)}</span>
          <select name="type" required>
            <option value="idea">${esc(c.idea)}</option>
            <option value="story">${esc(c.story)}</option>
          </select>
        </label>
        <label class="guide-story-form-field guide-story-title">
          <span>${esc(c.title)}</span>
          <input type="text" name="title" minlength="6" maxlength="140" placeholder="${esc(c.titlePlaceholder)}" autocomplete="off" required>
        </label>
        <label class="guide-story-form-field guide-story-message">
          <span>${esc(c.message)}</span>
          <textarea name="message" minlength="25" maxlength="4000" rows="7" placeholder="${esc(c.messagePlaceholder)}" required></textarea>
        </label>
        <label class="guide-story-form-field">
          <span>${esc(c.name)}</span>
          <input type="text" name="name" maxlength="100" placeholder="${esc(c.namePlaceholder)}" autocomplete="name">
        </label>
        <label class="guide-story-form-field">
          <span>${esc(c.email)}</span>
          <input type="email" name="email" maxlength="190" placeholder="${esc(c.emailPlaceholder)}" autocomplete="email">
        </label>
        <div class="guide-story-honeypot" aria-hidden="true"><label>Website <input name="website" autocomplete="off" tabindex="-1"></label></div>
        <label class="guide-story-consent"><input type="checkbox" name="consent" value="yes" required><span>${esc(c.consent)}</span></label>
      </div>
      <p class="guide-story-privacy">${esc(c.privacy)}</p>
      <div class="guide-story-submit-row">
        <button class="button primary guide-story-submit" type="submit">${esc(c.send)}</button>
        <p class="guide-story-form-status" role="status" aria-live="polite" hidden></p>
      </div>
    </form>
  </section>`;
}

function travelGuidePage(lang) {
  const l=locale[lang], c=travelGuideContent[lang];
  const canonical=base+guidePath(lang);
  const title=c.metaTitle+" | ComfortLine";
  const body=`${header(lang,"guide")}<main class="travel-guide-root" id="main-content">
    <section class="travel-guide-hero">
      <div class="travel-guide-hero-inner">
        <nav class="travel-guide-breadcrumb" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span aria-hidden="true">/</span><span>${esc(c.nav)}</span></nav>
        <span class="travel-guide-eyebrow">${esc(c.eyebrow)}</span>
        <h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p>
      </div>
    </section>
    <section class="travel-guide-featured travel-guide-featured-cash" aria-label="${esc(cashSixtyArticle[lang].tag)}">
      <div class="travel-guide-featured-copy">
        <span class="travel-guide-featured-label">${esc(cashSixtyArticle[lang].tag)} · <time datetime="2026-11-03">03.11.2026</time></span>
        <h2><a href="${cashStoryPath(lang)}">${esc(cashSixtyArticle[lang].shortTitle)}</a></h2><p>${esc(cashSixtyArticle[lang].description)}</p>
        <a class="travel-guide-featured-link" href="${cashStoryPath(lang)}">${esc(cashSixtyArticle[lang].read)} ${icons.arrow}</a>
      </div>
      <a class="travel-guide-featured-thumbnail travel-guide-featured-thumbnail--cash" href="${cashStoryPath(lang)}" aria-label="${esc(cashSixtyArticle[lang].read)}"><img src="${cashStoryArt}" width="1672" height="941" loading="lazy" decoding="async" alt=""></a>
    </section>
    <section class="travel-guide-featured" aria-label="${esc(borderPassportArticle[lang].tag)}">
      <div class="travel-guide-featured-copy"><span class="travel-guide-featured-label">${esc(borderPassportArticle[lang].tag)} · <time datetime="2026-11-03">03.11.2026</time></span>
      <h2><a href="${borderStoryPath(lang)}">${esc(borderPassportArticle[lang].shortTitle)}</a></h2><p>${esc(borderPassportArticle[lang].description)}</p>
      <a class="travel-guide-featured-link" href="${borderStoryPath(lang)}">${esc(borderPassportArticle[lang].read)} ${icons.arrow}</a></div>
      <a class="travel-guide-featured-thumbnail travel-guide-featured-thumbnail--passport" href="${borderStoryPath(lang)}" aria-label="${esc(borderPassportArticle[lang].read)}"><img src="${passportStoryIllustration}" width="1280" height="960" loading="lazy" decoding="async" alt=""></a>
    </section>
    <section class="travel-guide-featured travel-guide-featured-car" aria-label="${esc(carSanctionsArticle[lang].tag)}">
      <div class="travel-guide-featured-copy"><span class="travel-guide-featured-label">${esc(carSanctionsArticle[lang].tag)} · <time datetime="2026-11-03">03.11.2026</time></span>
      <h2><a href="${carStoryPath(lang)}">${esc(carSanctionsArticle[lang].shortTitle)}</a></h2><p>${esc(carSanctionsArticle[lang].description)}</p>
      <a class="travel-guide-featured-link" href="${carStoryPath(lang)}">${esc(carSanctionsArticle[lang].read)} ${icons.arrow}</a></div>
      <a class="travel-guide-featured-thumbnail" href="${carStoryPath(lang)}" aria-label="${esc(carSanctionsArticle[lang].read)}"><img src="${carStoryIllustration}" width="1440" height="810" loading="lazy" decoding="async" alt=""></a>
    </section>
    <section class="travel-guide-featured travel-guide-featured-ikea" aria-label="${esc(ikeaKidsArticle[lang].tag)}">
      <div class="travel-guide-featured-copy"><span class="travel-guide-featured-label">${esc(ikeaKidsArticle[lang].tag)} · <time datetime="2026-11-03">03.11.2026</time></span>
      <h2><a href="${ikeaStoryPath(lang)}">${esc(ikeaKidsArticle[lang].shortTitle)}</a></h2><p>${esc(ikeaKidsArticle[lang].description)}</p>
      <a class="travel-guide-featured-link" href="${ikeaStoryPath(lang)}">${esc(ikeaKidsArticle[lang].read)} ${icons.arrow}</a></div>
      <a class="guide-ikea-feature-symbol" href="${ikeaStoryPath(lang)}" aria-label="${esc(ikeaKidsArticle[lang].read)}"><span aria-hidden="true">IKEA</span><span aria-hidden="true">16</span></a>
    </section>
    ${travelGuideContributionForm(lang)}
    <section class="travel-guide-disclaimer" aria-label="${esc(c.disclaimerHeading)}">
      <span class="travel-guide-note-icon" aria-hidden="true">i</span>
      <div><h2>${esc(c.disclaimerHeading)}</h2><p>${esc(c.disclaimer)}</p></div>
    </section>
    <section class="travel-guide-cta">
      <div><h2>${esc(c.routesHeading)}</h2><p>${esc(c.routesIntro)}</p></div>
      <div class="travel-guide-actions">
        <a class="button primary" href="${l.home}#routes">${esc(c.routesLink)}</a>
        <a class="button ghost" href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(c.contact)}</a>
      </div>
    </section>
    </main>${footer(l)}`;
  const schema={"@context":"https://schema.org","@graph":[
    businessSchema(lang,canonical),
    {"@type":"CollectionPage","name":c.title,"description":c.metaDescription,"url":canonical,"inLanguage":lang,
      "isPartOf":{"@id":base+"/#business"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
      {"@type":"ListItem","position":2,"name":c.nav,"item":canonical}
    ]}
  ]};
  return layout({lang,title,description:c.metaDescription,canonical,alternates:guideAlternates(),body,schema});
}


function longDistanceTeaser(lang,{from="",to="",isAirport=false}={}){
  const c=longDistanceSeo[lang];
  const title=from?c.customHeading.replace("{place}",from):c.routeCrossHeading;
  const description=from
    ?(to?c.customPairText.replace("{from}",from).replace("{to}",to)
       :(isAirport?c.customAirport:c.customCity).replace("{place}",from))
    :c.routeCrossText;
  return `<aside class="long-distance-teaser" aria-label="${esc(c.nav)}">
    <div><span class="eyebrow">ComfortLine · 300+ km</span><h2>${esc(title)}</h2><p>${esc(description)}</p></div>
    <a class="button primary" href="${longDistancePath(lang)}">${esc(c.customLink)} ${icons.arrow}</a>
  </aside>`;
}
function longDistanceCountryDirectory(lang){
  const c=longDistanceSeo[lang];
  return longDistanceRegionOriginIds.map(region=>{
    const name=geoLocale[lang].countryLabels[region.id];
    const context=sourceCountryContext[region.id][lang];
    const links=region.originIds.map(id=>{
      const place=coreOriginProfiles.find(item=>item.id===id)||geoIds.get(id);
      if(!place || place.country!==region.id)throw Error("Invalid long-distance hub origin "+id);
      const href=coreOriginProfiles.some(item=>item.id===id)?routePath(lang,id):geoPath(lang,place);
      const display=place.names[lang]+(place.code?" ("+place.code+")":"");
      return `<a class="long-distance-origin-link" href="${href}">${esc(display)} </a>`;
    }).join("");
    return `<section class="long-distance-country" id="departure-${region.id.toLowerCase()}">
      <h3>${esc(name)}</h3><p>${esc(context)}</p><div class="long-distance-origin-links">${links}</div>
    </section>`;
  }).join("");
}
function longDistancePage(lang){
  const l=locale[lang],c=longDistanceSeo[lang],canonical=base+longDistancePath(lang);
  const serviceType=lang==="ru"?"Междугородний трансфер по индивидуальному запросу":"Private intercity and cross-border transfer enquiry";
  const destinations=belarusDestinations.map(dest=>
    `<a href="${destinationPath(lang,dest)}">${esc(dest.names[lang])} </a>`).join("");
  const benefits=c.benefits.map(([h,p])=>`<article class="long-distance-benefit"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  const steps=c.steps.map(([h,p],i)=>`<li><span>${String(i+1).padStart(2,"0")}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("");
  const faq=c.faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
    {"@type":"Service","@id":canonical+"#service","name":c.h1,"serviceType":serviceType,
     "description":c.meta,"url":canonical,"provider":{"@id":base+"/#business"},
     "areaServed":["Belarus","Lithuania","Latvia","Poland","Germany","France"],
     "availableChannel":{"@type":"ServiceChannel","serviceUrl":canonical}},
    {"@type":"BreadcrumbList","itemListElement":[
     {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
     {"@type":"ListItem","position":2,"name":c.nav,"item":canonical}
    ]}
  ]};
  const body=`${header(lang,"long-distance")}<main>
    <section class="long-distance-hero"><div class="long-distance-hero-inner">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span><span>${esc(c.nav)}</span></nav>
      <span class="eyebrow light">${esc(c.kicker)}</span>
      <h1>${esc(c.h1)}</h1>
      <p>${esc(c.lead)}</p>
      <div class="hero-actions"><a href="#booking-dialog" class="button primary" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(c.quote)} ${icons.arrow}</a></div>
      ${quickBooking(lang,"vilnius","","")}
    </div></section>
    <section class="section long-distance-landmark" aria-label="${esc(destinationLabels[lang])}">${cityPhotoFigure(lang,"minsk")}</section>
    <section class="section long-distance-overview" id="long-distance-service">
      <div class="section-head"><span class="eyebrow">ComfortLine · 300+ km</span><h2>${esc(c.whoHeading)}</h2><p>${esc(c.whoIntro)}</p></div>
      <div class="long-distance-benefits">${benefits}</div>
    </section>
    <section class="section long-distance-costs"><h2>${esc(c.conditionsHeading)}</h2><p>${esc(c.conditionsText)}</p></section>
    <section class="section long-distance-departures" id="departures">
      <div class="section-head"><span class="eyebrow">${esc(c.countryHeading)}</span>
        <h2>${esc(c.coverageHeading)}</h2><p>${esc(c.coverageIntro)}</p></div>
      <div class="long-distance-country-grid">${longDistanceCountryDirectory(lang)}</div>
      <h2 class="long-distance-destinations-title">${esc(destinationLocale[lang].section)}</h2>
      <div class="long-distance-destination-links">${destinations}</div>
    </section>
    <section class="section long-distance-steps" id="request-a-quote">
      <div class="section-head"><span class="eyebrow">${esc(c.kicker)}</span><h2>${esc(c.stepsHeading)}</h2></div>
      <ol>${steps}</ol><a href="#booking-dialog" class="button primary" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(c.quote)} ${icons.arrow}</a>
    </section>
    <section class="section long-distance-faq" id="faq"><h2>${esc(c.faqHeading)}</h2><div class="long-distance-faq-list">${faq}</div>
      <p class="long-distance-disclaimer">${esc(c.evidence)}</p>
      <a href="${guidePath(lang)}">${esc(l.nav.guide)}</a>
    </section>
    ${homeBookingTransparency(lang)}
   </main>${footer(l)}`;
  return layout({lang,title:c.title,description:c.meta,canonical,alternates:longDistanceAlternates(),
    body,schema,routeKey:"vilnius",originOverride:"",destinationOverride:"",ogImage:cityPhotoPreviewUrl("minsk")});
}

const reviewProfiles = {
  google: "https://www.google.com/maps?cid=8221901216004637668",
  tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g294448-d34505679-Reviews-ComfortLine-Minsk_Minsk_Region.html"
};
const passengerReviews = [
  {author:"Малена Асе",date:"2026-12-21",source:"google",link:"xDCWRpyaKhkr9AiKA",text:{
    ru:"Малена рассказала, что Евгений уже ждал их в аэропорту. Ей понравились чистота машины и комфортная поездка до самого дома.",
    en:"Malena said Evgeny was already waiting at the airport. She appreciated the clean car and comfortable ride all the way home.",
    pl:"Malena napisała, że Jewgienij już czekał na lotnisku. Doceniła czyste auto i wygodną podróż pod sam dom.",
    lt:"Malena pasakojo, kad Jevgenijus jau laukė oro uoste. Jai patiko švarus automobilis ir patogi kelionė iki pat namų.",
    lv:"Malena rakstīja, ka Jevgeņijs jau gaidīja lidostā. Viņai patika tīrais auto un ērtais brauciens līdz pat mājām.",
    de:"Malena berichtete, dass Jewgeni schon am Flughafen wartete. Sie lobte das saubere Auto und die bequeme Fahrt bis nach Hause.",
    fr:"Malena raconte qu’Evgueni les attendait déjà à l’aéroport. Elle a apprécié la propreté de la voiture et le confort du trajet jusqu’à la maison."
  }},
  {author:"Darya Ch",date:"2026-12-19",source:"google",link:"RYFAuY5Bi6Vw5TM76",origin:"vilnius",text:{
    ru:"Дарья ехала из Вильнюса в Минск с Евгением. Она отметила его аккуратное вождение и тактичность. В тот день границу прошли без задержек.",
    en:"Darya appreciated Evgeny’s careful driving and considerate manner on her trip from Vilnius to Minsk. She reported no delays at the border that day.",
    pl:"Podczas podróży z Wilna do Mińska Daria doceniła ostrożną jazdę i takt Jewgienija. Tego dnia na granicy nie było opóźnień.",
    lt:"Keliaudama iš Vilniaus į Minską Darja įvertino atsargų Jevgenijaus vairavimą ir taktiškumą. Tą dieną sieną kirto be trukdžių.",
    lv:"Braucienā no Viļņas uz Minsku Darja novērtēja Jevgeņija uzmanīgo braukšanu un taktiskumu. Todien robežu šķērsoja bez kavēšanās.",
    de:"Auf der Fahrt von Vilnius nach Minsk schätzte Darja Jewgenis umsichtige Fahrweise und seine rücksichtsvolle Art. An diesem Tag gab es an der Grenze keine Verzögerungen.",
    fr:"Sur le trajet de Vilnius à Minsk, Darya a apprécié la conduite prudente et la discrétion d’Evgueni. Ce jour-là, le passage de la frontière s’est fait sans retard."
  }},
  {author:"Sandra Glinka",date:"2026-12-14",source:"google",link:"es16YBhgpya7P8dt5",text:{
    ru:"Сандра поблагодарила команду за помощь и подробные объяснения. Ей особенно понравилась чистота автомобиля.",
    en:"Sandra appreciated the team’s help and clear explanations. She also singled out the cleanliness of the car.",
    pl:"Sandra doceniła pomoc i jasne wyjaśnienia zespołu. Zwróciła też uwagę na czystość samochodu.",
    lt:"Sandra padėkojo komandai už pagalbą ir aiškius paaiškinimus. Ji taip pat pagyrė automobilio švarą.",
    lv:"Sandra pateicās komandai par palīdzību un skaidrajiem paskaidrojumiem. Viņa uzslavēja arī automašīnas tīrību.",
    de:"Sandra lobte die Hilfe und die verständlichen Erklärungen des Teams. Auch das saubere Auto fiel ihr positiv auf.",
    fr:"Sandra a apprécié l’aide de l’équipe et la clarté des explications. Elle a aussi souligné la propreté du véhicule."
  }},
  {id:"1071614783",author:"Vitali B",date:"2026-08-05",origin:"warsaw",text:{
    ru:"Виталий рассказал, что после долгого перелёта через Атлантику поездка из Варшавы в Минск с семьёй стала для него настоящим отдыхом.",
    en:"Vitali described the drive from Warsaw to Minsk with his family as a welcome rest after a long transatlantic flight.",
    pl:"Dla Witalija podróż z rodziną z Warszawy do Mińska była chwilą wytchnienia po długim locie przez Atlantyk.",
    lt:"Vitalijus pasakojo, kad po ilgo skrydžio per Atlantą keliaudamas su šeima iš Varšuvos į Minską galėjo pailsėti.",
    lv:"Vitālijs stāsta, ka brauciens ar ģimeni no Varšavas uz Minsku ļāva atpūsties pēc garā lidojuma pāri Atlantijas okeānam.",
    de:"Vitali empfand die Fahrt mit seiner Familie von Warschau nach Minsk nach einem langen Transatlantikflug als erholsam.",
    fr:"Vitali a trouvé le trajet en famille de Varsovie à Minsk reposant après un long vol transatlantique."
  }},
{
  "author": "Анна Максимович", "link": "LuwZPKYjkFJobVc37",
  "date": "2026-09-13",
  "source": "google",
  "origin": "kaunas",
  "text": {
    "en": "Anna travelled from Minsk to Kaunas and back with Andrei. For the return trip they arranged the pickup in advance, and the car was waiting when she arrived in Kaunas.",
    "ru": "Анна ездила с Андреем из Минска в Каунас и обратно. Обратную встречу согласовали заранее, и по прибытии в Каунас ей не пришлось ждать машину.",
    "pl": "Anna jechała z Andriejem z Mińska do Kowna i z powrotem. Odbiór w drodze powrotnej uzgodnili wcześniej, więc po przyjeździe do Kowna samochód już czekał.",
    "lt": "Ana su Andrejumi keliavo iš Minsko į Kauną ir atgal. Dėl kelionės atgal jie susitarė iš anksto, tad jai atvykus į Kauną automobilis jau laukė.",
    "lv": "Anna kopā ar Andreju brauca no Minskas uz Kauņu un atpakaļ. Par atpakaļceļu viņi vienojās iepriekš, un, kad viņa ieradās Kauņā, automašīna jau gaidīja.",
    "de": "Anna fuhr mit Andrei von Minsk nach Kaunas und zurück. Die Abholung für die Rückfahrt war vorher vereinbart. Als sie in Kaunas ankam, wartete der Wagen bereits.",
    "fr": "Anna a fait l’aller-retour entre Minsk et Kaunas avec Andreï. Ils avaient convenu du rendez-vous pour le retour et la voiture l’attendait à son arrivée à Kaunas."
  }
},
{
  "author": "Максим Максимович", "link": "aWoYabSG1i4APass6",
  "date": "2026-09-13",
  "source": "google",
  "origin": "kaunas",
  "text": {
    "en": "Maksim made the Minsk–Kaunas round trip with his family of four. He appreciated that Andrei stayed in touch, monitored the border queue and helped with their luggage.",
    "ru": "Максим ездил из Минска в Каунас и обратно с семьёй из четырёх человек. Он отметил, что Андрей оставался на связи, следил за очередью на границе и помогал с багажом.",
    "pl": "Maksim podróżował z czteroosobową rodziną na trasie Mińsk–Kowno w obie strony. Docenił kontakt z Andriejem, który śledził kolejkę na granicy i pomagał z bagażem.",
    "lt": "Maksimas su keturių asmenų šeima keliavo iš Minsko į Kauną ir atgal. Jis įvertino tai, kad Andrejus palaikė ryšį, stebėjo eilę pasienyje ir padėjo su bagažu.",
    "lv": "Maksims ar savu četru cilvēku ģimeni brauca no Minskas uz Kauņu un atpakaļ. Viņš novērtēja to, ka Andrejs uzturēja sakarus, sekoja rindai uz robežas un palīdzēja ar bagāžu.",
    "de": "Maksim reiste mit seiner vierköpfigen Familie von Minsk nach Kaunas und zurück. Er schätzte, dass Andrei in Kontakt blieb, die Warteschlange an der Grenze im Blick behielt und beim Gepäck half.",
    "fr": "Maksim a fait l’aller-retour Minsk–Kaunas avec sa famille de quatre personnes. Il a apprécié qu’Andreï reste en contact, surveille la file à la frontière et les aide avec leurs bagages."
  }
},
{
  "author": "Arnold Petkow", "link": "VyFfXEmwfyK6dbEh9",
  "date": "2026-07-01",
  "source": "google",
  "text": {
    "en": "Arnold recommended the service and said his own border crossing went quickly.",
    "ru": "Арнольд рекомендовал сервис и написал, что во время его поездки пограничный контроль прошёл быстро.",
    "pl": "Arnold polecił usługę i napisał, że podczas jego podróży odprawa graniczna przebiegła szybko.",
    "lt": "Arnoldas rekomendavo šią paslaugą ir rašė, kad per jo kelionę patikra pasienyje vyko greitai.",
    "lv": "Arnolds ieteica šo pakalpojumu un rakstīja, ka viņa braucienā robežkontrole noritēja ātri.",
    "de": "Arnold empfahl den Service und berichtete, dass die Grenzkontrolle bei seiner Fahrt schnell ging.",
    "fr": "Arnold recommande le service et précise que, lors de son trajet, le contrôle à la frontière a été rapide."
  }
},
  {id:"1086175411", author:"Mike S", date:"2026-11-20", text:{
    en:"Mike appreciated the punctual service on his business trip.", ru:"Майк отметил пунктуальность во время деловой поездки.", pl:"Mike docenił punktualność podczas podróży służbowej.", lt:"Mike’as įvertino punktualumą per savo verslo kelionę.", lv:"Maiks atzinīgi novērtēja punktualitāti komandējuma laikā.", de:"Mike schätzte die Pünktlichkeit auf seiner Geschäftsreise.", fr:"Mike a apprécié la ponctualité lors de son déplacement professionnel."
  }},
  {id:"1077496087", author:"Максим М", date:"2026-09-12", text:{
    en:"Maksim found the ride comfortable and said he arrived on time.", ru:"Максим рассказал, что поездка прошла с комфортом и он приехал вовремя.", pl:"Maksim wspomina wygodną podróż i przyjazd na czas.", lt:"Maksimas rašo, kad kelionė buvo patogi ir jis atvyko laiku.", lv:"Maksims raksta, ka brauciens bija ērts un viņš ieradās laikā.", de:"Maksim beschreibt die Fahrt als angenehm und berichtet, dass er pünktlich ankam.", fr:"Maksim a trouvé le trajet confortable et indique être arrivé à l’heure."
  }},
  {id:"1067254519", author:"Arnold P", date:"2026-07-06", origin:"kaunas", text:{
    en:"On his trip from Kaunas to Minsk, Arnold said the driver arrived on time. He found the advice about goods and banknotes helpful at the border.", ru:"Арнольд ехал из Каунаса в Минск. По его словам, водитель приехал вовремя, а советы о товарах и наличных пригодились на границе.", pl:"Arnold jechał z Kowna do Mińska. Jak wspomina, kierowca przyjechał na czas, a wskazówki dotyczące towarów i gotówki przydały się na granicy.", lt:"Arnoldas keliavo iš Kauno į Minską. Jis rašo, kad vairuotojas atvyko laiku, o patarimai dėl prekių ir grynųjų pinigų pravertė pasienyje.", lv:"Arnolds brauca no Kauņas uz Minsku. Viņš raksta, ka vadītājs ieradās laikā un padomi par precēm un skaidru naudu noderēja uz robežas.", de:"Arnold fuhr von Kaunas nach Minsk. Er berichtet, dass der Fahrer pünktlich kam und ihm die Hinweise zu Waren und Bargeld an der Grenze halfen.", fr:"Arnold a voyagé de Kaunas à Minsk. Il raconte que le chauffeur est arrivé à l’heure et que ses conseils sur les marchandises et les espèces lui ont été utiles à la frontière."
  }},
];
const reviewLabels = {
  en:["Passenger reviews","Read the original on Tripadvisor"], ru:["Отзывы пассажиров","Читать оригинал на Tripadvisor"],
  pl:["Opinie pasażerów","Przeczytaj oryginał na Tripadvisor"],lt:["Keleivių atsiliepimai","Skaityti originalą Tripadvisor svetainėje"],
  lv:["Pasažieru atsauksmes","Lasīt oriģinālu vietnē Tripadvisor"],de:["Erfahrungen unserer Fahrgäste","Original auf Tripadvisor lesen"],
  fr:["Avis des passagers","Lire l’avis original sur Tripadvisor"]
};
const googleReviewLabels = {
  en:"Read on Google Maps", ru:"Читать на Google Картах", pl:"Przeczytaj w Mapach Google",
  lt:"Skaityti „Google“ žemėlapiuose", lv:"Lasīt pakalpojumā Google Maps",
  de:"Auf Google Maps lesen", fr:"Lire sur Google Maps"
};
function reviewRouteLink(lang,key) {
  if (!key) return "";
  const isCity = Object.hasOwn(routes,key);
  const href = isCity ? routePath(lang,key) : geoPath(lang,key);
  const label = isCity ? locale[lang].routeNames[key] : geoIds.get(key).names[lang] + " – " + minskDestination.names[lang];
  return `<p><a href="${href}">${esc(label)}</a></p>`;
}
function passengerReviewSection(lang,origin) {
  const reviews = origin ? passengerReviews.filter(review => review.origin === origin) : [...passengerReviews].sort((a,b)=>b.date.localeCompare(a.date));
  if (!reviews.length) return "";
  const [heading,source] = reviewLabels[lang];
  const dateFormat = new Intl.DateTimeFormat(lang,{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});
  return `<section class="section" id="passenger-reviews"><h2>${esc(heading)}</h2>
    <p><a href="${reviewProfiles.google}">Google Maps</a> · <a href="${reviewProfiles.tripadvisor}">Tripadvisor</a></p>
    <div class="geo-detail-grid"${reviews.length===1 ? ' style="grid-template-columns:1fr"' : ""}>${reviews.map(review => {
    const google = review.source === "google";
    const url = google ? `https://maps.app.goo.gl/${review.link}` : `https://www.tripadvisor.com/ShowUserReviews-g294448-d34505679-r${review.id}-ComfortLine-Minsk_Minsk_Region.html`;
    return `<article class="geo-detail-card"><h3>${esc(review.author)}</h3>${google ? '<span aria-label="5/5">★★★★★</span> · ' : ""}<time datetime="${review.date}">${esc(dateFormat.format(new Date(review.date)))}</time><p>${esc(review.text[lang])}</p>${origin ? "" : reviewRouteLink(lang,review.origin)}<a href="${esc(url)}">${esc(google ? googleReviewLabels[lang] : source)}</a></article>`;
  }).join("")}</div></section>`;
}

function atlasPlate(lang, origin) {
  if (origin.country === "EE") {
    if (origin.id !== "tallinn") return atlasPlate(lang,{id:"minsk"});
    const label = {
  "en": "Council chamber of Tallinn Town Hall",
  "ru": "Зал совета Таллинской ратуши",
  "pl": "Sala rady w ratuszu w Tallinnie",
  "lt": "Talino rotušės tarybos salė",
  "lv": "Tallinas rātsnama domes zāle",
  "de": "Ratssaal im Tallinner Rathaus",
  "fr": "Salle du conseil de l’hôtel de ville de Tallinn"
}[lang];
    const file = "Tallinna_raekoja_raesaal._Tallinn_Town_Hall_Council_Chamber.jpg";
    return `<figure class="atlas-landmark"><img src="/assets/tallinn-council.webp" width="960" height="537" alt="${esc(label)}"><figcaption><strong>${esc(label)}</strong><small><a href="https://commons.wikimedia.org/wiki/File:${file}">Raekoda</a> · <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · WebP</small></figcaption></figure>`;
  }
  const city = airportCity[origin.id] || ({ber:"berlin",cdg:"paris",ory:"paris"})[origin.id] || origin.id;
  const winter = city === "vilnius";
  const photo = winter ? {
    labels: {en:"Christmas lights on Cathedral Square in Vilnius",ru:"Рождественские огни на Кафедральной площади Вильнюса",lt:"Kalėdų šviesos Vilniaus Katedros aikštėje",lv:"Ziemassvētku gaismas Viļņas Katedrāles laukumā",pl:"Świąteczne światła na placu Katedralnym w Wilnie",de:"Weihnachtslichter auf dem Domplatz in Vilnius",fr:"Illuminations de Noël sur la place de la Cathédrale à Vilnius"},
    credit:"Guillaume Speurt", license:"CC BY-SA 2.0", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/",
    sourcePage:"https://commons.wikimedia.org/wiki/File:The_Vilnius_Cathedral_square_at_night_in_winter.jpg"
  } : curatedCityPhotos[city];
  const src = winter ? "/assets/vilnius-cathedral-christmas.webp" : "/assets/cities/"+photo.base+"-1200.webp";
  const srcset = winter ? "" : ` srcset="/assets/cities/${esc(photo.base)}-640.webp 640w, ${esc(src)} 1200w" sizes="(max-width:760px) 92vw, 48vw"`;
  return `<figure class="atlas-landmark"><img src="${esc(src)}"${srcset} alt="${esc(photo.labels[lang])}" fetchpriority="high" decoding="async">
    <figcaption><strong>${esc(photo.labels[lang])}</strong><small><a href="${esc(photo.sourcePage)}">${esc(photo.credit)}</a> · <a href="${esc(photo.licenseUrl)}" rel="license">${esc(photo.license)}</a> · WebP</small></figcaption></figure>`;
}

function instagramGallery(lang) {
  const labels = {
    en:["Stories from the road","Discover our latest posts and Reels.","View on Instagram","Instagram post"],
    ru:["Истории в пути","Наши новые публикации и Reels.","Смотреть в Instagram","Публикация Instagram"],
    pl:["Historie z podróży","Zobacz nasze najnowsze posty i rolki.","Zobacz na Instagramie","Post na Instagramie"],
    lt:["Kelionių istorijos","Naujausi mūsų įrašai ir Reels.","Žiūrėti Instagram","Instagram įrašas"],
    lv:["Ceļojumu stāsti","Jaunākie ieraksti un Reels.","Skatīt Instagram","Instagram ieraksts"],
    de:["Geschichten von unterwegs","Unsere neuesten Beiträge und Reels.","Auf Instagram ansehen","Instagram-Beitrag"],
    fr:["Histoires de voyage","Nos dernières publications et Reels.","Voir sur Instagram","Publication Instagram"]
  };
  const [title,intro,view,post] = labels[lang] || labels.en;
  return `<section class="section instagram-journal" id="instagram-journal" aria-labelledby="instagram-journal-title"><div class="instagram-journal-header"><div><span class="eyebrow">COMFORTLINE · INSTAGRAM</span><h2 id="instagram-journal-title">${esc(title)}</h2><p>${esc(intro)}</p></div><a class="instagram-profile" href="https://www.instagram.com/transfer_comfortline/" target="_blank" rel="noopener noreferrer" aria-label="${esc(view)}: @transfer_comfortline"><img src="/assets/social/official/instagram.webp" width="26" height="26" alt="">@transfer_comfortline</a></div><div class="instagram-journal-grid" data-instagram-feed data-post-label="${esc(post)}" hidden></div><a class="instagram-journal-link" href="https://www.instagram.com/transfer_comfortline/" target="_blank" rel="noopener noreferrer"><span>${esc(view)}</span> ${icons.arrow}</a></section>`;
}

function hubPage(lang) {
  const l = locale[lang];
  const canonical = `${base}/${lang}/`;
  const title = `${l.hubTitle} | ComfortLine`;
  const body = `${header(lang)}<main>
    <section class="atlas-hero"><div class="atlas-shell"><div class="atlas-copy"><span class="eyebrow light">${esc(l.kicker)}</span><h1>${esc(l.hubTitle)}</h1><p>${esc(l.hubDescription)}</p></div>${atlasPlate(lang,coreOriginProfiles.find(p=>p.id==="vilnius"))}${quickBooking(lang)}</div></section>
    ${trustStrip(l)}
    <section class="section route-cultural-story" aria-label="${esc(destinationLabels[lang])}">${cityPhotoFigure(lang,"minsk")}</section>
    <section class="section routes-section" id="routes"><div class="section-head"><span class="eyebrow">Comfortline routes</span><h2>${esc(l.routesTitle)}</h2><p>${esc(l.routesLead)}</p></div><div class="route-grid three">${routeCards(lang)}</div></section>
    ${airportRouteLinks(lang)}
    ${geoHubDirectoryLinks(lang)}
    ${longDistanceTeaser(lang)}
    ${destinationCardList(lang)}
    ${fleetShowcase(lang)}
    <section class="service-section" id="service"><div class="service-intro"><span class="eyebrow light">Door to door</span><h2>${esc(l.serviceTitle)}</h2></div><div class="service-grid">${l.services.map(([h, p], i) => `<article><span>0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}</div></section>
    <section class="section steps-section"><div class="section-head"><span class="eyebrow">3 steps</span><h2>${esc(l.stepsTitle)}</h2></div><div class="steps">${l.steps.map(([n, h, p]) => `<article><span>${n}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}</div></section>
    ${homeBookingTransparency(lang)}
    ${passengerReviewSection(lang)}
    ${instagramGallery(lang)}
    ${faq(l)}</main>${footer(l)}`;
  return layout({ lang, title, description: l.hubDescription, canonical, alternates: alternateLinks("home"), body,
    schema: {"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),cityPhotoObject(lang,"minsk")]},
    ogImage:cityPhotoPreviewUrl("minsk") });
}



function airportRouteLinks(lang) {
  const content = airportHubLinks[lang];
  return `<section class="section airport-links-section" id="airport-transfers">
    <div class="section-head"><span class="eyebrow">VNO · WAW · WMI · RIX</span><h2>${esc(content.heading)}</h2><p>${esc(content.intro)}</p></div>
    <div class="airport-links-grid">${content.items.map(([key,title,text],i) =>
      `<article class="airport-link-card"><span class="airport-link-icon" aria-hidden="true">✈</span><h3><a href="${geoPath(lang,["vno","waw","wmi","rix"][i])}">${esc(title)}</a></h3><p>${esc(text)}</p></article>`
    ).join("")}</div>
  </section>`;
}


function homeBookingTransparency(lang) {
  const d = bookingTrustContent[lang];
  return `<section class="section booking-confidence-home" id="booking-guide">
    <span class="eyebrow">${esc(d.kicker)}</span>
    <h2>${esc(d.hubTitle)}</h2>
    <p>${esc(d.hubText)}</p>
    <div class="booking-confidence-home-contact">
      <a href="mailto:${email}" class="booking-confidence-link">${esc(email)}</a>
    </div>
    ${messengerButtons()}
  </section>`;
}

function routeBookingTransparency(lang,key) {
  const copy = bookingTrustContent[lang], references = routeOfficialSources[key];
  const quoteRows = copy.quoteItems.map(([heading,detail]) =>
    `<li class="booking-price-item"><strong>${esc(heading)}</strong><span>${esc(detail)}</span></li>`).join("");
  const steps = copy.process.map(([number,title,description]) =>
    `<li class="booking-process-step"><span aria-hidden="true">${esc(number)}</span>
      <div><h3>${esc(title)}</h3><p>${esc(description)}</p></div></li>`).join("");
  const official = references.map(([name,url]) =>
    `<li><a href="${esc(url)}" rel="noopener noreferrer">${esc(name)}</a></li>`).join("");
  const checklist = copy.safetyChecklist.map(line=>`<li>${esc(line)}</li>`).join("");
  return `<section class="booking-confidence section" id="booking-guide" aria-labelledby="booking-guide-title">
    <div class="section-head">
      <span class="eyebrow">${esc(copy.kicker)}</span>
      <h2 id="booking-guide-title">${esc(copy.title)}</h2>
      <p>${esc(copy.intro)}</p>
    </div>
    <div class="booking-confidence-layout">
      <article class="booking-confidence-card booking-quote-clarity">
        <h3>${esc(copy.quoteHeading)}</h3>
        <p>${esc(copy.quoteIntro)}</p>
        <ul class="booking-price-list">${quoteRows}</ul>
      </article>
      <article class="booking-confidence-card booking-process-clarity">
        <h3>${esc(copy.processHeading)}</h3>
        <ol class="booking-process-list">${steps}</ol>
      </article>
    </div>
    <aside class="booking-border-guidance">
      <div><h3>${esc(copy.safetyHeading)}</h3><p>${esc(copy.safetyLead)}</p>
        <ul class="booking-border-checklist">${checklist}</ul></div>
      <div class="booking-official-sources">
        <strong>${esc(copy.sourceName)}</strong>
        <ul>${official}</ul>
      </div>
    </aside>
    <aside class="booking-operator-identity">
      <div>
        <h3>${esc(copy.identityHeading)}</h3>
        <p>${esc(copy.identityText)}</p>
        <p class="booking-operator-legal">${esc(locale[lang].license)}</p>
        <a class="booking-license-source" href="https://license.gov.by/onelicense/157966" rel="noopener noreferrer">${esc(copy.registryLabel)}</a>
        <small>${esc(copy.licensingNote)}</small>
      </div>
      <div class="booking-operator-contact">
        <a href="mailto:${email}">${esc(email)}</a>
      </div>
    </aside>
  </section>`;
}


function fleetShowcase(lang) {
  const ui = fleetCopy[lang];
  const cards = fleetCatalog.map(car => {
    const label = ui.descriptions[car.id];
    return `<article class="fleet-show-card" data-fleet-model="${esc(car.id)}">
      <div class="fleet-photo">
        <img src="${esc(car.image)}" loading="lazy" decoding="async"
          width="860" height="550" alt="${esc(car.name + " — " + label)}">
        <span class="fleet-photo-chip">${esc(ui.category[car.kind])}</span>
      </div>
      <div class="fleet-card-body">
        <h3>${esc(car.name)}</h3><p>${esc(label)}</p>
        <div class="fleet-capacity"><span>♙ ${car.seats} ${esc(ui.seats)}</span>
          <span>▣ ${car.bags} ${esc(ui.bags)}</span></div>
        <strong class="fleet-on-request">${esc(ui.price)}</strong>
        <div class="fleet-card-actions">
          <button type="button" class="fleet-select-button" data-request-model="${car.id}"
            data-request-class="${car.kind}" data-request-seats="${car.seats}">${esc(ui.choose)}</button>
          <a href="${esc(car.detail)}" rel="noopener noreferrer" target="_blank">${esc(ui.showMore)}</a>
        </div>
      </div>
    </article>`;
  }).join("");
  return `<section class="fleet-showcase section" id="fleet" aria-labelledby="fleet-heading">
    <div class="section-head">
      <span class="eyebrow">ComfortLine · Fleet</span>
      <h2 id="fleet-heading">${esc(ui.title)}</h2>
      <p>${esc(ui.lead)}</p>
    </div>
    <div class="fleet-show-grid">${cards}</div>
    <p class="fleet-photo-footnote">${esc(ui.photoNote)}</p>
  </section>`;
}


function returnTripInfo(lang,key) {
  const data = reverseJourneyCopy[lang];
  const link = reverseRoutePages[key];
  return `<aside class="return-trip-panel" id="return-transfer">
    <div class="return-trip-route"><span>${esc(destinationLabels[lang])}</span><span aria-hidden="true">→</span><span>${esc(locale[lang].fromNames[key])}</span></div>
    <div class="return-trip-main"><div>
      <h2>${esc(data.heading)}</h2>
      <p>${esc(data.intro)}</p>
      <p class="return-trip-detail">${esc(data.extras[key])}</p>
      <p class="return-trip-terms">${esc(data.terms)}</p>
    </div>
    <div class="return-trip-action">
      <strong>${esc(data.label)}</strong>
      <a href="${esc(link)}" rel="noopener noreferrer" target="_blank">${esc(data.view)}</a>
    </div></div>
  </aside>`;
}

const sceneTranslations = {
  de: { warsaw: "Warschauer Altstadt und Schlossplatz in Polen", vilnius: "Blick über die Altstadt von Vilnius in Litauen", riga: "Luftaufnahme des Doms und der Altstadt von Riga in Lettland" },
  fr: { warsaw: "Vieille ville de Varsovie et place du Château royal en Pologne", vilnius: "Panorama de la vieille ville de Vilnius en Lituanie", riga: "Vue aérienne de la cathédrale et de la vieille ville de Riga en Lettonie" }
};

function routeScene(lang, key) {
  const scene = routeScenes[key];
  const caption = scene.alt[lang] ?? sceneTranslations[lang]?.[key] ?? scene.alt.en;
  const note = scene.credit
    ? `<a href="${esc(scene.credit)}" target="_blank" rel="noopener noreferrer">${esc(scene.source)}</a>`
    : `<span>${esc(scene.source)}</span>`;
  return `<figure class="route-local-scene">
    <img src="${esc(scene.src)}" width="1400" height="740" decoding="async" loading="lazy" alt="${esc(caption)}">
    <figcaption><span>${esc(caption)}</span>${note}</figcaption>
  </figure>`;
}

function routeIntentDetails(lang, key) {
  const copy = routeExtras[lang], extra = copy[key], ui = copy.ui;
  const city = locale[lang].fromNames[key];
  const pickupHeading = ui.pickupTitle.replace("{city}", city);
  const alternateRoutes = Object.keys(routes).filter(id => id !== key)
    .map(id => `<a href="${routePath(lang,id)}">${esc(locale[lang].routeNames[id])}</a>`).join("");
  return `<div class="route-intent-guide">
    ${routeScene(lang,key)}
    <section class="route-intent-section" id="pickup-options">
      <div class="route-intent-copy">
        <h2>${esc(pickupHeading)}</h2><p>${esc(extra.pickupContext)}</p>
      </div>
      <ul class="route-pickup-chips">${extra.pickupPlaces.map(place => { const airport = ["vno","waw","wmi","rix"].find(id=>place.includes("("+id.toUpperCase()+")")); return `<li>${airport?`<a href="${geoPath(lang,airport)}">${esc(place)}</a>`:esc(place)}</li>`; }).join("")}</ul>
    </section>
    <div class="route-intent-cards">
      <section class="route-intent-card">
        <h2>${esc(ui.vehicleTitle)}</h2><p>${esc(extra.vehicleContext)}</p>
      </section>
      <section class="route-intent-card">
        <h2>${esc(ui.quoteTitle)}</h2><p>${esc(extra.quoteContext)}</p>
      </section>
    </div>
    <section class="route-intent-arrival">
      <h2>${esc(ui.arrivalTitle)}</h2><p>${esc(extra.arrivalContext)}</p>
      <p class="route-intent-disclaimer">${esc(ui.notLocalTaxi)}</p>
      <a class="button primary route-intent-cta" href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(ui.miniCta)} ${icons.arrow}</a>
    </section>
    <nav class="route-intent-related" aria-label="${esc(ui.otherLinks)}">
      <strong>${esc(ui.otherLinks)}</strong><div>${alternateRoutes}</div>
    </nav>
  </div>`;
}

function routeEditorial(lang, key) {
  const seo = cityRouteSeo(lang,key), ui = routeSeo[lang].ui;
  return `<section class="route-editorial section" id="route-guide">
    <div class="section-head"><span class="eyebrow">${esc(ui.overview)}</span><h2>${esc(ui.overview)}: ${esc(locale[lang].routeNames[key])}</h2>${(key === "vilnius" && vilniusSearchCopy[lang]) || (["warsaw","riga"].includes(key) && ["ru","en"].includes(lang)) ? "" : `<p>${esc(seo.intro)}</p>`}</div>
    <div class="route-editorial-grid">
      <article><span class="route-detail-symbol" aria-hidden="true">⌖</span><h3>${esc(ui.pickup)}</h3><p>${esc(seo.pickupText)}</p></article>
      <article id="airport-pickup"><span class="route-detail-symbol" aria-hidden="true">✈</span><h3>${esc(ui.airport)}</h3><p>${esc(seo.airportText)}</p></article>
      <article><h3>${esc(ui.planning)}</h3><p>${esc(seo.planningText)}</p></article>
    </div>
    <div class="route-checklist"><div><h3>${esc(ui.prepare)}</h3><ul>${ui.checklist.map(text => `<li>${esc(text)}</li>`).join("")}</ul></div><p>${esc(ui.border)}</p></div>
    ${routeIntentDetails(lang,key)}
    <div class="route-specific-faq"><h3>${esc(ui.faqs)}</h3><div class="route-specific-questions">${seo.faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}</div></div>
  </section>`;
}

function destSeoName(dest,lang){
 const raw=dest.names[lang];
 return raw.replace(/,\s*(?:Belarus|Беларусь|Białoruś|Baltarusija|Baltkrievija|Biélorussie)$/u,"");
}

function destinationRouteUrl(lang,origin,dest){
 if(dest.id==="minsk"){
   if(["warsaw","vilnius","riga"].includes(origin.id))return routePath(lang,origin.id);
   return geoPath(lang,origin);
 }
 return transferPairPath(lang,origin,dest);
}

function destinationCardList(lang,origin=null){
 const ui=destinationLocale[lang];
 return `<section class="section dest-discovery" id="destinations" aria-labelledby="dest-list-heading">
    <div class="section-head"><span class="eyebrow">ComfortLine · Belarus</span>
      <h2 id="dest-list-heading">${esc(ui.section)}</h2>
      <p>${esc(ui.unlisted)} <a href="${destinationIndexPath(lang)}">${esc(ui.browse)}</a></p></div>
    <div class="dest-mini-grid">${belarusDestinations.map(dest=>{
      const name=dest.names[lang],href=origin&&featuredOriginIds.includes(origin.id)?destinationRouteUrl(lang,origin,dest):destinationPath(lang,dest);
      return `<a href="${href}" class="dest-mini-item"><span aria-hidden="true">${dest.type==="airport"?"✈":"⌖"}</span>
        <strong>${esc(name)}</strong></a>`;
    }).join("")}</div>
  </section>`;
}

function destinationIndexPage(lang){
 const l=locale[lang],ui=destinationLocale[lang];
 const canonical=base+destinationIndexPath(lang);
 const schemas={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
  {"@type":"CollectionPage","name":ui.section,"url":canonical,"description":ui.hubLead},
  {"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
   {"@type":"ListItem","position":2,"name":ui.section,"item":canonical}
  ]}
 ]};
 const body=`${header(lang,"destination-index")}<main>
  <section class="dest-index-hero"><div class="dest-index-hero-inner">
    <nav class="breadcrumbs"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span><span>${esc(ui.browse)}</span></nav>
    <span class="eyebrow light">ComfortLine · Belarus</span>
    <h1>${esc(ui.section)}</h1><p>${esc(ui.hubLead)}</p>
    <a href="#dest-index-list" class="button primary">${esc(ui.browse)} ${icons.arrow}</a>
  </div></section>
  <section class="section route-cultural-story" aria-label="Minsk, Belarus">${cityPhotoFigure(lang,"minsk")}</section>
  <section class="section dest-index-section" id="dest-index-list">
    <div class="dest-index-grid">${belarusDestinations.map(dest=>`
    <article class="dest-index-card">
      ${curatedCityPhotos[dest.id]?cityPhotoThumbnail(lang,dest.id):`<span class="dest-index-icon" aria-hidden="true">${dest.type==="airport"?"✈":"⌖"}</span>`}
      <h2><a href="${destinationPath(lang,dest)}">${esc(dest.names[lang])}</a></h2>
      <p>${esc(dest.specifics[lang])}</p>
      <a class="dest-index-read" href="${destinationPath(lang,dest)}">${esc(ui.keyOrigin.replace("{dest}",destSeoName(dest,lang)))}</a>
    </article>`).join("")}</div>
  </section>
  <section class="section dest-journey-note" id="service">
    <h2>${esc(ui.safety)}</h2><p>${esc(ui.borderAdvice)}</p>
    <p>${esc(ui.priceAdvice)}</p>
    <a href="#booking-dialog" data-open-booking aria-controls="booking-dialog" aria-haspopup="dialog" class="button primary">${esc(ui.booking)} ${icons.arrow}</a>
  </section>
  ${faq(l)}
  </main>${footer(l)}`;
 return layout({lang,title:ui.section+" | byComfortLine",description:ui.hubMeta.replace("{dest}",ui.section),
   canonical,alternates:destinationIndexAlternates(),body,schema:schemas,
   originOverride:"",destinationOverride:"",ogImage:cityPhotoPreviewUrl("minsk")});
}

const minskArrivals = {
  pl: {
    title: "Warszawa – Mińsk (Białoruś) i Wilno – Mińsk | ComfortLine",
    heading: "Prywatny transfer do Mińska na Białorusi",
    intro: "W Warszawie podaj miejsce odbioru przy dworcu Warszawa Centralna lub adres hotelu. Jeśli przylatujesz samolotem, wybierz Lotnisko Chopina (WAW) lub Modlin (WMI) i podaj numer lotu.",
    cities: ["warsaw","vilnius"], airports: ["waw","wmi"]
  },
  lt: {
    title: "Vilnius–Minskas taksi ir privatūs pervežimai | ComfortLine",
    heading: "Privatus pervežimas į Minską iš Vilniaus ir Varšuvos",
    intro: "Vilniuje nurodykite, kur jus pasitikti – prie geležinkelio stoties (Geležinkelio g. 16), autobusų stoties (Sodų g. 22) ar viešbučio. Jei atskrendate, pasirinkite Vilniaus oro uostą (VNO) ir įrašykite skrydžio numerį.",
    cities: ["vilnius","warsaw"], airports: ["vno"]
  }
};

function destinationPage(lang,dest){
 const l=locale[lang],ui=destinationLocale[lang],to=dest.names[lang],short=destSeoName(dest,lang),values={dest:short,to:short};
 const canonical=base+destinationPath(lang,dest);
 const arrival=dest.id==="minsk" && minskArrivals[lang];
 const title=arrival?.title || localeWords(ui.hubTitle,values);
 const heading=arrival?.heading || localeWords(ui.hubHeading,values);
 const description=arrival ? heading + " · " + startingFare(lang,arrival.cities[0]) + ". " + fareCopy[lang][4] : localeWords(ui.hubMeta,values);
 const intro=arrival?.intro || localeWords(ui.hubLead,values);
 const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
  {"@type":"Service","name":heading,"description":description,"url":canonical,
    "serviceType":ui.service,"provider":{"@id":base+"/#business"},
    "areaServed":{"@type":"Place","name":to}},
  {"@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
    {"@type":"ListItem","position":2,"name":ui.section,"item":base+destinationIndexPath(lang)},
    {"@type":"ListItem","position":3,"name":to,"item":canonical}
  ]}
 ]};
 const byCountry=["PL","LT","LV","EE","DE","FR"].map(country=>{
  const from=featuredOrigins.filter(origin=>origin.country===country);
  return !from.length?"":`<section class="dest-origin-group">
    <h3>${esc(geoLocale[lang].countryLabels[country])}</h3>
    <div class="dest-route-grid">${from.map(origin=>`
      <a href="${destinationRouteUrl(lang,origin,dest)}">
        <span class="dest-route-symbol" aria-hidden="true">${origin.type==="airport"?"✈":"⌖"}</span>
        <span><strong>${esc(origin.names[lang])} → ${esc(to)}</strong>
         <small>${esc(ui.price)} · ${esc(origin.type==="airport"?ui.airportCode:ui.fromLabel)}</small></span>
        
      </a>`).join("")}</div>
  </section>`;
 }).join("");
 const siblingLinks=belarusDestinations.filter(x=>x.id!==dest.id).map(x=>`<a href="${destinationPath(lang,x)}">${esc(x.names[lang])}</a>`).join("");
 const safetySources=[...new Map(Object.values(routeOfficialSources).flat().map(([label,url])=>[url,label])).entries()].slice(0,5)
   .map(([url,label])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join("");
 if(cityPhotoObject(lang,dest.id))schema["@graph"].push(cityPhotoObject(lang,dest.id));
 const body=`${header(lang,"destination",dest)}<main>
  <section class="dest-hero"><div class="dest-hero-inner">
    <nav class="breadcrumbs"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span>
      <a href="${destinationIndexPath(lang)}">${esc(ui.section)}</a><span>/</span><span>${esc(to)}</span></nav>
    <span class="eyebrow light">${esc(ui.section)}</span>
    <h1>${esc(heading)}</h1>${cityPhotoFigure(lang,dest.id)}<p>${esc(intro)}</p>
    <div class="hero-actions"><a href="#booking-dialog" class="button primary"
      data-open-booking aria-controls="booking-dialog" aria-haspopup="dialog">${esc(ui.booking)} ${icons.arrow}</a></div>
    ${quickBooking(lang,arrival ? arrival.cities[0] : "vilnius",arrival ? null : "",to)}
    ${arrival ? `<p>${minskLinks(lang,arrival.cities,arrival.airports)}</p><p>${esc(fareCopy[lang][4])}</p>` : ""}
  </div></section>
  <section class="section dest-local-guide" id="service">
    <div class="dest-guide-grid">
      <article><span class="dest-card-eyebrow">${esc(ui.arrivalTitle)}</span><h2>${esc(to)}</h2>
        <p>${esc(ui.arrivalLead)}</p><p class="dest-arrival-places">${esc(dest.arrivalOptions[lang])}</p></article>
      <article><span class="dest-card-eyebrow">${esc(ui.whyTitle)}</span><h2>${esc(ui.routePractical)}</h2>
        <p>${esc(dest.specifics[lang])}</p><p>${esc(destinationZoneContext[dest.zone][lang])}</p><p class="dest-arrival-note">${esc(ui.toMinsk)}</p></article>
    </div>
  </section>
  <section class="section dest-origin-directory" id="departure-routes">
    <div class="section-head"><span class="eyebrow">${esc(ui.findByOrigin)}</span>
      <h2>${esc(localeWords(ui.keyOrigin,values))}</h2><p>${esc(ui.available)}</p></div>
    ${byCountry}
    <p class="dest-directory-help">${esc(ui.unlisted)}</p>
    ${longDistanceTeaser(lang)}
  </section>
  <section class="section dest-border-guide"><h2>${esc(ui.safety)}</h2>
    <p>${esc(ui.borderAdvice)}</p><p>${esc(ui.priceAdvice)}</p>
    <div class="dest-safety-links">${safetySources}</div>
  </section>
  <section class="section dest-switcher">
    <h2>${esc(ui.destinationsLink)}</h2><div>${siblingLinks}</div>
    <a href="${destinationIndexPath(lang)}">${esc(ui.browse)}</a>
  </section>
  ${faq(l)}
  </main>${footer(l)}`;
 return layout({lang,title,description,canonical,alternates:destinationAlternates(dest),
   body,schema,routeKey:"vilnius",originOverride:"",destinationOverride:to,ogImage:cityPhotoPreviewUrl(dest.id)});
}

function transferPairPage(lang,origin,dest){
 const l=locale[lang],ui=destinationLocale[lang];
 const from=origin.names[lang],to=dest.names[lang],short=destSeoName(dest,lang);
 const values={from,to:short,dest:short};
 const canonical=base+transferPairPath(lang,origin,dest);
 const title=localeWords(ui.routeTitle,values)+" | byComfortLine";
 const regional = regionalCountries.has(origin.country);
 const description = regional
   ? `${localeWords(ui.routeTitle,{...values,from:originLabel(lang,origin)})}. ${regionalCopy[lang][2]}: ${dest.arrivalOptions[lang]}.`
   : localeWords(ui.routeMeta,values);
 const h1=localeWords(ui.routeH1,values);
 const facts=origin.type==="airport"?origin.facts[lang]:origin.pickup[lang];
 const originAirport=origin.type==="airport";
 const advice=routeOfficialSources[origin.parent]||[];
 const adviceLinks=advice.map(([text,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`).join("");
 const similar=featuredOrigins.filter(o=>o.id!==origin.id&&o.country===origin.country).slice(0,5);
 const siblings=belarusDestinations.filter(d=>d.id!==dest.id).slice(0,6);
 const schema={"@context":"https://schema.org","@graph":[
   businessSchema(lang,canonical),
   {"@type":"Service","name":h1,"description":description,"url":canonical,"serviceType":ui.service,
    "provider":{"@id":base+"/#business"},
    "areaServed":[{"@type":"Place","name":from},{"@type":"Place","name":to}]},
   {"@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
    {"@type":"ListItem","position":2,"name":ui.section,"item":base+destinationIndexPath(lang)},
    {"@type":"ListItem","position":3,"name":to,"item":base+destinationPath(lang,dest)},
    {"@type":"ListItem","position":4,"name":h1,"item":canonical}
   ]}
 ]};
 const relevantPhoto=curatedCityPhotos[dest.id]?dest.id:null;
 const heritagePhoto=heritageForRoute(origin,dest.id);
 if(heritagePhoto) schema["@graph"].push(heritagePhotoObject(lang,origin,dest.id));
 else if(relevantPhoto) schema["@graph"].push(cityPhotoObject(lang,relevantPhoto));
 const body=`${header(lang,"pair",{origin,dest})}<main>
  <section class="atlas-hero"><div class="atlas-shell"><div class="atlas-copy">
    <nav class="breadcrumbs"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span>
      <a href="${destinationIndexPath(lang)}">${esc(ui.section)}</a><span>/</span>
      <a href="${destinationPath(lang,dest)}">${esc(to)}</a><span>/</span><span>${esc(from)}</span></nav>
    <span class="eyebrow light">${esc(ui.service)} · ${esc(ui.price)}</span>
    <h1>${esc(h1)}</h1><p>${esc(localeWords(ui.routeLead,values))}</p>
    
    </div>${atlasPlate(lang,origin)}${quickBooking(lang,origin.parent,from,to)}
  </div></section>
  <section class="section dest-pair-main" id="service">
    ${heritagePhoto?heritagePhotoFigure(lang,origin,dest.id):relevantPhoto?cityPhotoFigure(lang,relevantPhoto):""}
    <div class="dest-pair-facts"><div><span>${esc(ui.fromLabel)}</span><strong>${esc(from)}</strong></div>
      <div><span>${esc(ui.toLabel)}</span><strong>${esc(to)}</strong></div>
      <div><span>${esc(ui.price)}</span><strong>${esc(ui.price)}</strong></div></div>
    <div class="dest-guide-grid">
      <article>
        <span class="dest-card-eyebrow">${originAirport?esc(ui.airportCode):esc(ui.fromLabel)}</span>
        <h2>${esc(localeWords(ui.originTitle,values))}</h2>
        <p>${esc(facts)}</p><p>${esc(originAirport?ui.airportAdvice:ui.cityAdvice)}</p>
        ${regional ? `<a href="${destinationRouteUrl(lang,origin,minskDestination)}">${esc(originLabel(lang,origin))} → ${esc(minskDestination.names[lang])}</a>`
          : originAirport ? `<a href="${geoPath(lang,origin)}">${esc(ui.compare)}</a>` : ""}
      </article>
      <article><span class="dest-card-eyebrow">${esc(ui.toLabel)}</span>
        <h2>${esc(localeWords(ui.destTitle,values))}</h2>
        <p>${esc(dest.specifics[lang])}</p>
        <p class="dest-arrival-places">${esc(dest.arrivalOptions[lang])}</p>
        <a href="${destinationPath(lang,dest)}">${esc(ui.destinationsLink)}</a>
      </article>
    </div>
    <div class="dest-pair-journey">
      <h2>${esc(ui.routePractical)}</h2>
      <p>${esc(ui.borderAdvice)}</p>
      <div class="dest-route-context">
        <p>${esc(sourceCountryContext[origin.country][lang])}</p>
        <p>${esc(destinationZoneContext[dest.zone][lang])}</p>
        <p>${esc(routeModeContext[origin.type+"-"+dest.type][lang])}</p>
      </div>
      <p>${esc(ui.priceAdvice)}</p>
      <p class="dest-not-confirmed">${esc(ui.confirmed)}</p>
      <div class="dest-safety-links">${adviceLinks}</div>
      <a href="#booking-dialog" class="button primary" data-open-booking
         aria-controls="booking-dialog" aria-haspopup="dialog">${esc(ui.booking)} ${icons.arrow}</a>
    </div>
    ${longDistanceTeaser(lang,{from,to})}
    <div class="dest-pair-related">
      <section><h2>${esc(localeWords(ui.otherOrigins,values))}</h2><div>
         ${similar.map(other=>`<a href="${destinationRouteUrl(lang,other,dest)}">${esc(other.names[lang])}</a>`).join("")}
         <a href="${destinationPath(lang,dest)}">${esc(ui.compare)}</a>
      </div></section>
      <section><h2>${esc(ui.destinationsLink)}</h2><div>
        ${siblings.map(other=>`<a href="${destinationRouteUrl(lang,origin,other)}">${esc(other.names[lang])}</a>`).join("")}
        <a href="${destinationIndexPath(lang)}">${esc(ui.browse)}</a>
      </div></section>
    </div>
    <section class="dest-pair-faq" id="faq"><h2>${esc(l.faqTitle)}</h2>
      ${[[localeWords(ui.routeTitle,values)+"?",ui.quoteLead],
          [ui.safety+"?",ui.borderAdvice],
          [ui.price+"?",ui.priceAdvice]].map(([q,a])=>`
        <details><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join("")}
    </section>
  </section>
  </main>${footer(l)}`;
 return layout({lang,title,description,canonical,alternates:pairAlternates(origin,dest),
  body,schema,routeKey:origin.parent,originOverride:from,destinationOverride:to,
  ogImage:heritagePhoto?heritagePhotoPublicUrl(heritagePhoto):relevantPhoto?cityPhotoPreviewUrl(relevantPhoto):null});
}

function geoText(template, variables) {
  return String(template).replace(/\{(place|code)\}/g, (_, key) => variables[key] || "");
}

function geoCountryGroups(lang, items, compact = false) {
  const t = geoLocale[lang];
  const countryOrder = ["PL","LT","LV","EE","DE","FR"];
  return countryOrder.map(country=>{
    const subset = items.filter(place=>place.country===country);
    if(!subset.length)return "";
    return `<section class="geo-country-group" id="country-${country.toLowerCase()}">
      <h3>${esc(t.countryLabels[country])} <small>${subset.length}</small></h3>
      <div class="geo-directory-grid${compact?" compact":""}">${subset.map(place=>{
        const name=place.names[lang];
        return `<a class="geo-directory-card" href="${geoPath(lang,place)}">
          ${place.type==="city"&&curatedCityPhotos[place.id]?cityPhotoThumbnail(lang,place.id):`<span class="geo-directory-card-mark" aria-hidden="true">${place.type==="airport"?"✈":"⌖"}</span>`}
          <span><strong>${esc(name)}</strong><small>${esc(place.type==="airport"?place.code:t.arrival)}</small></span>
          
        </a>`;
      }).join("")}</div>
    </section>`;
  }).join("");
}

function geoHubDirectoryLinks(lang) {
  const t=geoLocale[lang];
  return `<section class="section geo-hub-links" id="more-departures">
    <div class="section-head"><span class="eyebrow">ComfortLine · Cities & Airports</span>
      <h2>${esc(t.indexes)}</h2><p>${esc(t.directoryLead)}</p></div>
    <div class="geo-hub-link-cards">
      <a href="${geoIndexPath(lang,"airport")}"><span aria-hidden="true">✈</span>
        <strong>${esc(t.browseAirports)}</strong><small>VNO · KUN · PLQ · WAW · WMI · RIX · BER · CDG · ORY</small></a>
      <a href="${geoIndexPath(lang,"city")}"><span aria-hidden="true">⌖</span>
        <strong>${esc(t.browseCities)}</strong><small>Berlin · Paris · Kaunas · Białystok · Daugavpils</small></a>
    </div>
  </section>`;
}

function geoDirectoryPage(lang,type) {
  const l=locale[lang], t=geoLocale[lang],items=geoPlaces.filter(place=>place.type===type);
  const label=type==="airport"?t.directoryAirports:t.directoryCities;
  const canonical=base+geoIndexPath(lang,type);
  const schema={"@context":"https://schema.org","@graph":[businessSchema(lang,canonical),
    {"@type":"CollectionPage","name":label,"url":canonical,"description":t.directoryLead,
      "isPartOf":{"@type":"WebSite","name":"byComfortLine","url":base+"/"}},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
      {"@type":"ListItem","position":2,"name":label,"item":canonical}
    ]}
  ]};
  const nav=`<nav class="breadcrumbs"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span><span>${esc(label)}</span></nav>`;
  const body=`${header(lang,"geo-index",type)}<main>
    <section class="geo-index-hero"><div class="geo-index-inner">${nav}
      <span class="eyebrow light">ComfortLine · Minsk, Belarus</span>
      <h1>${esc(label)}</h1><p>${esc(t.directoryLead)}</p>
      <div class="geo-type-toggle">
        <a href="${geoIndexPath(lang,"airport")}"${type==="airport"?' aria-current="page"':""}>✈ ${esc(t.browseAirports)}</a>
        <a href="${geoIndexPath(lang,"city")}"${type==="city"?' aria-current="page"':""}>⌖ ${esc(t.browseCities)}</a>
      </div>
    </div></section>
    <section class="section route-cultural-story" aria-label="${esc(t.arrival)}">${cityPhotoFigure(lang,"minsk")}</section>
    <div class="geo-directory-wrap section">${geoCountryGroups(lang,items)}
      <p class="geo-directory-note">${esc(t.directoryNote)}</p>
      <a class="button primary geo-list-cta" href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(l.formTitle)} ${icons.arrow}</a>
    </div>
    <section class="geo-simple-service section" id="service"><h2>${esc(t.why)}</h2><p>${esc(t.whyText)}</p></section>
    ${longDistanceTeaser(lang)}
    ${homeBookingTransparency(lang)}
    ${faq(l)}
  </main>${footer(l)}`;
  return layout({lang,title:label+" | byComfortLine",description:label+". "+t.directoryLead,canonical,
    alternates:geoIndexAlternates(type),body,schema,ogImage:cityPhotoPreviewUrl("minsk")});
}

// Distinctive city landmarks. Wikimedia Commons Special:FilePath resolves an image
// only when the filename is verified; never substitute a misleading stock image.

const curatedCityPhotos = Object.fromEntries(
  JSON.parse(readFileSync(new URL("./city-landmark-photos.json", import.meta.url), "utf-8"))
    .images.map(entry=>[entry.id,entry])
);
function resolvedCityPhoto(id) {
  const photo=curatedCityPhotos[id];
  if(!photo)return null;
  const src="/assets/cities/"+photo.base+"-1200.webp";
  return existsSync(join(out,src.slice(1))) ? photo : null;
}
function cityPhotoRemote(id,width=1200) {
  const photo=curatedCityPhotos[id];
  return photo?"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(photo.file)+"?width="+width:null;
}
function cityPhotoPreviewUrl(id) {
  return cityPhotoUrl(id)||cityPhotoRemote(id,1200);
}
function heritageForRoute(origin,destinationId="minsk") {
  const id=destinationId==="minsk"?(heritagePhotoByCountry[origin.country]||"minsk-city-hall")
    :destinationId==="grodno"&&["PL","LT"].includes(origin.country)?"grodno-francis-xavier":null;
  return heritageRoutePhotos.find(item=>item.id===id)||null;
}

// Prefer verified, locally encoded WebPs while preserving a fully credited Commons fallback.
function heritagePhotoLocalUrl(photo) {
  if(!photo)return null;
  const path="/assets/heritage/"+photo.id+"-1200.webp";
  return existsSync(join(out,path.slice(1))) ? path : null;
}
function heritagePhotoPublicUrl(photo) {
  return heritagePhotoLocalUrl(photo) ? base+heritagePhotoLocalUrl(photo) : photo?.url||null;
}

function heritagePhotoFigure(lang,origin,destinationId="minsk"){
  const photo=heritageForRoute(origin,destinationId);
  if(!photo)return "";
  const destination=destinationId==="grodno"?"grodno":"minsk";
  const fallbackPhoto=curatedCityPhotos[destination];
  const fallback="/assets/cities/"+fallbackPhoto.base+"-1200.webp";
  const name=photo.names[lang]||photo.names.en;
  const caption=photo.context[lang]||photo.context.en;
  const fallbackName=fallbackPhoto?.labels[lang]||fallbackPhoto?.landmark||destination;
  const local=heritagePhotoLocalUrl(photo);
  const root="/assets/heritage/"+photo.id;
  const image=`<img src="${esc(local||photo.url)}" data-heritage-photo data-fallback-src="${esc(fallback)}"
      loading="lazy" decoding="async" width="${photo.imageWidth}" height="${photo.imageHeight}"
      alt="${esc(name)}" title="${esc(name)}" data-fallback-caption="${esc(fallbackName)}" referrerpolicy="no-referrer">`;
  return `<figure class="geo-city-landmark has-photo geo-heritage-photo" data-destination-id="${esc(photo.destination)}">
    ${local?`<picture><source type="image/webp" srcset="${root}-640.webp 640w, ${root}-1200.webp 1200w"
      sizes="(max-width: 760px) calc(100vw - 48px), 660px">${image}</picture>`:image}
    <figcaption>
      <span class="heritage-caption-main"><strong>${esc(name)}</strong>
        <span class="heritage-note">${esc(caption)}</span>
        <span class="geo-photo-credit">Photo: <a href="${esc(photo.sourcePage)}" target="_blank" rel="noopener noreferrer">${esc(photo.credit)}</a> ·
          <a href="${esc(photo.licenseUrl)}" target="_blank" rel="license noopener noreferrer">${esc(photo.license)}</a> · ${local?"resized without cropping, converted to WebP from Wikimedia Commons":"Wikimedia Commons source photograph"}</span>
      </span>
      <span class="heritage-caption-fallback" hidden>
        <strong>${esc(fallbackName)}</strong>
        <span class="geo-photo-credit">Photo: <a href="${esc(fallbackPhoto.sourcePage)}" target="_blank" rel="noopener noreferrer">${esc(fallbackPhoto.credit)}</a> ·
          <a href="${esc(fallbackPhoto.licenseUrl)}" target="_blank" rel="license noopener noreferrer">${esc(fallbackPhoto.license)}</a> · Wikimedia Commons</span>
      </span>
    </figcaption>
  </figure>`;
}

function heritagePhotoObject(lang,origin,destinationId="minsk"){
  const photo=heritageForRoute(origin,destinationId);
  if(!photo)return null;
  return {"@type":"ImageObject","contentUrl":heritagePhotoPublicUrl(photo),"name":photo.names[lang]||photo.names.en,
    "description":photo.context[lang]||photo.context.en,"creator":{"@type":"Person","name":photo.credit},
    "creditText":photo.credit+" / Wikimedia Commons","license":photo.licenseUrl,
    "acquireLicensePage":photo.sourcePage,"copyrightNotice":photo.license,
    "width":photo.imageWidth,"height":photo.imageHeight};
}

function cityPhotoFigure(lang,id) {
  const photo=curatedCityPhotos[id];
  if(!photo)return "";
  const local=!!resolvedCityPhoto(id);
  const caption=photo.labels[lang]||photo.landmark;
  const path="/assets/cities/"+photo.base;
  const image=`<img src="${esc(local?path+"-1200.webp":cityPhotoRemote(id))}" width="1200" height="750"
    loading="eager" fetchpriority="high" decoding="async" alt="${esc(caption)}"
    title="${esc(photo.landmark+" · "+photo.city)}">`;
  return `<figure class="geo-city-landmark has-photo" data-destination-id="${esc(id)}">
    ${local?`<picture><source type="image/webp" media="(max-width: 760px)" srcset="${path}-640.webp">
    <source type="image/webp" srcset="${path}-640.webp 640w, ${path}-1200.webp 1200w" sizes="(max-width: 760px) calc(100vw - 48px), 660px">
    ${image}</picture>`:image}
    <figcaption><strong>${esc(caption)}</strong>
      <span class="geo-photo-credit">Photo: <a href="${esc(photo.sourcePage)}" target="_blank" rel="noopener noreferrer">${esc(photo.credit)}</a> ·
        <a href="${esc(photo.licenseUrl)}" target="_blank" rel="license noopener noreferrer">${esc(photo.license)}</a> ·
        ${local?"resized/cropped to WebP":"Wikimedia Commons source photograph"}</span>
    </figcaption>
  </figure>`;
}
function cityPhotoThumbnail(lang,id) {
  const photo=curatedCityPhotos[id];
  if(!photo)return "";
  const local=!!resolvedCityPhoto(id);
  return `<img class="city-landmark-thumb" src="${esc(local?"/assets/cities/"+photo.base+"-640.webp":cityPhotoRemote(id,500))}" width="140" height="88" loading="lazy" decoding="async"
    alt="${esc(photo.labels[lang]||photo.landmark)}" title="${esc(photo.landmark+" · "+photo.city)}">`;
}
function cityPhotoObject(lang,id) {
  const p=curatedCityPhotos[id];
  const local=!!resolvedCityPhoto(id);
  return p?{"@type":"ImageObject",
    "contentUrl":cityPhotoPreviewUrl(id),
    "thumbnailUrl":local?base+"/assets/cities/"+p.base+"-640.webp":cityPhotoRemote(id,500),
    "name":p.landmark+" — "+p.city,
    "caption":p.labels[lang]||p.landmark,
    "creator":{"@type":"Person","name":p.credit},
    "creditText":p.credit+" / Wikimedia Commons",
    "license":p.licenseUrl,
    "acquireLicensePage":p.sourcePage,
    "copyrightNotice":p.license,
    ...(local?{"width":1200,"height":750}:{})
  }:null;
}
function cityPhotoUrl(id) {
  const p=resolvedCityPhoto(id);
  return p?base+"/assets/cities/"+p.base+"-1200.webp":null;
}

const cityLandmarks = {
  "bialystok": { landmark: "Branicki Palace", city: "Białystok" },
  "suwalki": { landmark: "Maria Konopnicka Square", city: "Suwałki" },
  "lublin": { landmark: "Lublin Castle", city: "Lublin" },
  "krakow": { landmark: "Wawel Castle", city: "Kraków" },
  "gdansk": { landmark: "Neptune Fountain", city: "Gdańsk" },
  "katowice": { landmark: "Spodek", city: "Katowice" },
  "wroclaw": { landmark: "Wrocław Town Hall", city: "Wrocław" },
  "poznan": { landmark: "Poznań Town Hall", city: "Poznań" },
  "rzeszow": { landmark: "Rzeszów Town Hall", city: "Rzeszów" },
  "lodz": { landmark: "Manufaktura", city: "Łódź" },
  "szczecin": { landmark: "Pomeranian Dukes Castle", city: "Szczecin" },
  "bydgoszcz": { landmark: "Mill Island", city: "Bydgoszcz" },
  "olsztyn": { landmark: "Olsztyn Castle", city: "Olsztyn" },
  "kaunas": { landmark: "Kaunas Castle", city: "Kaunas" },
  "klaipeda": { landmark: "Meridianas", city: "Klaipėda" },
  "siauliai": { landmark: "Golden Boy (Šaulys) statue", city: "Šiauliai" },
  "panevezys": { landmark: "Senvagė", city: "Panevėžys" },
  "druskininkai": { landmark: "Druskininkai Church of Our Lady of the Scapular", city: "Druskininkai" },
  "daugavpils": { landmark: "Daugavpils Fortress", city: "Daugavpils" },
  "jurmala": { landmark: "Dzintari Concert Hall", city: "Jūrmala" },
  "liepaja": { landmark: "Holy Trinity Cathedral", city: "Liepāja" },
  "jelgava": { landmark: "Jelgava Palace", city: "Jelgava" },
  "rezekne": { landmark: "GORS concert hall", city: "Rēzekne" },
  "berlin": { landmark: "Brandenburg Gate", city: "Berlin" },
  "paris": { landmark: "Eiffel Tower", city: "Paris" },
};

function geoLocationPage(lang,place) {
  const l=locale[lang], t=geoLocale[lang];
  const name=place.names[lang], opts={place:name,code:place.code||""};
  const isAirport=place.type==="airport";
  // These landing pages sell journeys TO Minsk: the photo must be Minsk,
  // with the origin's country providing the verified heritage connection.
  const landmarkImage = heritagePhotoFigure(lang,place,"minsk");

  const regional = regionalCountries.has(place.country);
  const locationFact = (isAirport ? place.facts : place.pickup)[lang];
  const fareKey = place.id === "tallinn" ? "tallinn" : airportFareRoutes[place.id];
  const plan = airportPlan(lang,place.id);
  const fareSummary = plan || (place.id === "tallinn" ? { title: geoText(t.cityTitle,opts)+" · "+startingFare(lang,fareKey)+" | ComfortLine", description: geoText(t.cityH1,opts)+". "+startingFare(lang,fareKey)+". "+fareCopy[lang][4] } : place.id === "vno" && vilniusSearchCopy[lang] ? vilniusSummary(lang,true)
    : fareKey ? regionalFareSeo(lang,place,fareKey) : null);
  const title=fareSummary?.title ?? (geoText(isAirport?t.airportTitle:t.cityTitle,opts)+" | byComfortLine");
  const description=fareSummary?.description ?? (regional ? `${originLabel(lang,place)} → ${minskDestination.names[lang]}. ${locationFact}` : geoText(isAirport?t.airportMeta:t.cityMeta,opts));
  const h1=geoText(isAirport?t.airportH1:t.cityH1,opts);
  const canonical=base+geoPath(lang,place);
  const parentRoute=place.country === "EE" ? l.home : routePath(lang,place.parent);
  const related=geoPlaces.filter(item=>item.country===place.country&&item.id!==place.id);
  const sameArea = item => Number(regional && (airportCity[item.id] === place.id || airportCity[place.id] === item.id));
  const countyLinks=related.sort((a,b)=>sameArea(b)-sameArea(a) || (a.type===b.type? a.names[lang].localeCompare(b.names[lang],lang) : a.type==="airport"?-1:1)).slice(0,8)
    .map(item=>`<a href="${geoPath(lang,item)}">${esc(item.names[lang])}${item.code?` · ${item.code}`:""}</a>`).join("");
  
  const applicableAdvice=place.country === "EE" ? [] : routeOfficialSources[place.parent] || [];
  const adviceLinks=applicableAdvice.map(([text,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`).join("");
  const official=isAirport?`<a class="geo-official-link" target="_blank" rel="noopener noreferrer" href="${esc(place.official)}">${esc(t.official)}</a>`:"";
  const extraLong=["DE","FR"].includes(place.country)
    ?`<p class="geo-long-disclaimer">${esc(t.limited)}</p>`:"";
  const faqs=[
    [geoText(t.faq1,opts),t.answer1],
    [geoText(t.faq2,opts),t.answer2],
    [t.faq3,t.answer3]
  ];
  const schema={"@context":"https://schema.org","@graph":[
    businessSchema(lang,canonical),
    {"@type":"Service","name":h1,"serviceType":"Private international transfer enquiry",
      "provider":{"@id":base+"/#business"},
      "areaServed":[{"@type":"Place","name":name},{"@type":"Place","name":"Minsk, Belarus"}],
      "description":description,"url":canonical},
    {"@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem","position":1,"name":l.nav.routes,"item":base+l.home},
      {"@type":"ListItem","position":2,"name":isAirport?t.directoryAirports:t.directoryCities,"item":base+geoIndexPath(lang,place.type)},
      {"@type":"ListItem","position":3,"name":name,"item":canonical}
    ]}
  ]};
  const destinationPhoto=heritagePhotoObject(lang,place,"minsk");
  if(destinationPhoto)schema["@graph"].push(destinationPhoto);
  const body=`${header(lang,"geo",place)}<main>
    <section class="atlas-hero">
      <div class="atlas-shell"><div class="atlas-copy">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span>
          <a href="${geoIndexPath(lang,place.type)}">${esc(isAirport?t.browseAirports:t.browseCities)}</a><span>/</span><span>${esc(name)}</span>
        </nav>
        <span class="eyebrow light">${esc(t.countryLabels[place.country])} · ${isAirport?esc(t.airport):esc(t.city)}${place.code?" · "+place.code:""}</span>
        <h1>${esc(h1)}</h1>
        <p>${esc(fareSummary?.description ?? geoText(isAirport?t.introAirport:t.introCity,opts))}</p>
        
        </div>${atlasPlate(lang,place)}${quickBooking(lang,place.parent,name)}
      </div>
    </section>
    ${plan?.html || ""}
    ${fareKey ? fareTable(lang,fareKey) : ""}
    ${place.id === "vno" ? vilniusTripPlanner(lang,place.id) : ""}
    <section class="section geo-airport-landmark-section" aria-label="${esc(t.arrival)}">${landmarkImage}</section>
    <div class="geo-content-wrap section">
      <div class="geo-page-facts">
        <div><span>${esc(isAirport?t.airport:t.city)}</span><strong>${esc(name)}</strong></div>
        <div><span>${esc(l.fields.to)}</span><strong>${esc(t.arrival)}</strong></div>
        <div><span>${esc(t.cost)}</span><strong>${fareKey ? startingFare(lang,fareKey) : esc(reverseJourneyCopy[lang].label)}</strong></div>
      </div>
      <div class="geo-detail-grid">
        <article class="geo-detail-card geo-distinct">
          <span class="geo-card-index">01 · ${esc(t.special)}</span>
          <h2>${esc(name)}${place.code?" · "+place.code:""}</h2>
          <p>${esc(locationFact)}</p>${official}
          <p>${esc(isAirport?t.flight:t.station)}</p>
        </article>
        <article class="geo-detail-card">
          <span class="geo-card-index">02 · ${esc(t.cost)}</span>
          <h2>${esc(t.why)}</h2>
          <p>${esc(t.whyText)}</p><p>${esc(place.id === "tallinn" ? fareCopy[lang][4] : t.costText)}</p>
          ${extraLong}
        </article>
      </div>
      <section class="geo-how-book" id="service">
        <h2>${esc(t.quote)}</h2><p>${esc(t.quoteInfo)}</p>
        <div class="geo-how-steps">${bookingTrustContent[lang].process.map(([n,title,body])=>`
          <article><span>${esc(n)}</span><h3>${esc(title)}</h3><p>${esc(body)}</p></article>`).join("")}</div>
        <a class="button primary" href="#booking-dialog" data-open-booking aria-haspopup="dialog" aria-controls="booking-dialog">${esc(l.formTitle)} ${icons.arrow}</a>
      </section>
      <section class="geo-border-guidance">
        <h2>${esc(t.checklist)}</h2><ul>${t.checkItems.map(item=>`<li>${esc(item)}</li>`).join("")}</ul>
        <div class="geo-safety-sources">${adviceLinks}</div>
      </section>
      <section class="geo-vehicle-note">
        <h2>${esc(t.reviews)}</h2><p>${esc(t.reviewsText)}</p>
        <a href="${parentRoute}#fleet">${esc(l.serviceTitle)}</a>
      </section>
      ${passengerReviewSection(lang,place.id)}
      ${destinationCardList(lang,place)}
      ${longDistanceTeaser(lang,{from:name,isAirport})}
      <section class="geo-related" aria-label="${esc(t.localLinks)}">
        <h2>${esc(t.localLinks)}</h2>
        <div>${countyLinks}</div>
        <p><a href="${parentRoute}">${esc(regional ? l.routeNames[place.parent] : t.backHub)}</a>
          <a href="${geoIndexPath(lang,"airport")}">${esc(t.browseAirports)}</a>
          <a href="${geoIndexPath(lang,"city")}">${esc(t.browseCities)}</a></p>
      </section>
      <section class="geo-unique-faq" id="faq">
        <h2>${esc(l.faqTitle)}</h2>
        ${faqs.map(([q,a])=>`<details><summary>${esc(q)}<span aria-hidden="true">+</span></summary><p>${esc(a)}</p></details>`).join("")}
      </section>
    </div>
  </main>${footer(l)}`;
  return layout({lang,title,description,canonical,alternates:geoAlternateLinks(place),
    body,schema,routeKey:place.parent,originOverride:name,
    ogImage:heritagePhotoPublicUrl(heritageForRoute(place,"minsk"))});
}

function cityPickupLinks(lang, key) {
  const russian = lang === "ru";
  const airports = Object.keys(airportNames).filter(id=>airportFareRoutes[id]===key)
    .map(id=>[id,(russian ? "Аэропорт " + airportNames[id][0] : airportNames[id][1] + " Airport") + " (" + id.toUpperCase() + ")"]);
  const city = {vilnius:["Вильнюса","Vilnius"],warsaw:["Варшавы","Warsaw"],riga:["Риги","Riga"]}[key][russian?0:1];
  const airportLinks = airports.map(([id, label]) => `<a href="${geoPath(lang,id)}">${label}</a>`).join(" · ");
  return `<nav class="section geo-related" aria-label="${russian ? "Планирование поездки" : "Plan your pickup"}">
    <h2>${russian ? "Откуда вы едете?" : "Where are you starting from?"}</h2>
    <p><a href="#pickup-options">${russian ? "Из города: адрес или вокзал" : "City pickup: address or station"}</a> ·
    <a href="#city-route-fares">${russian ? "Цены на такси из " + city + " в Минск" : city + " to Minsk taxi fares"}</a></p>
    <p>${russian ? "Прилетаете самолётом? Выберите место встречи:" : "Arriving by plane? Choose your airport pickup:"} ${airportLinks}</p>
  </nav>`;
}

function routePage(lang, key) {
  const l = locale[lang], r = routes[key];
  const canonical = `${base}${routePath(lang, key)}`;
  const seo = cityRouteSeo(lang,key);
  const h1 = seo.h1;
  const description = seo.description;
  const faqSchema = { "@type": "FAQPage", mainEntity: [...seo.faqs, ...l.faqs].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const schema = { "@context": "https://schema.org", "@graph": [businessSchema(lang, canonical), { "@type": "Service", name: h1, serviceType: "Private cross-border airport transfer and chauffeur-driven intercity taxi", description: seo.intro, provider: { "@id": base + "/#business" }, areaServed: [l.fromNames[key], "Minsk"], url: canonical }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: l.nav.routes, item: `${base}/${lang}/` }, { "@type": "ListItem", position: 2, name: l.routeNames[key], item: canonical }] }, faqSchema] };
  const priorityRoute = ["vilnius","warsaw","riga"].includes(key) && ["ru","en"].includes(lang);
  if (priorityRoute) {
    const service = schema["@graph"].find(item => item["@type"] === "Service");
    const classes = fareCopy[lang][3].split("|");
    service.offers = routeFares[key].map(([, byn], index) => ({
      "@type": "Offer", name: classes[index], url: canonical + "#city-route-fares",
      priceSpecification: { "@type": "PriceSpecification", minPrice: byn, priceCurrency: "BYN" }
    }));
  }
  const origin=coreOriginProfiles.find(place=>place.id===key);
  const heritage=heritagePhotoObject(lang,origin,"minsk");
  if(heritage)schema["@graph"].push(heritage);
  const body = `${header(lang, "route", key)}<main>
    <section class="atlas-hero"><div class="atlas-shell"><div class="atlas-copy"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${l.home}">${esc(l.nav.routes)}</a><span>/</span><span>${esc(l.routeNames[key])}</span></nav><span class="eyebrow light">${esc(l.kicker)}</span><h1>${esc(h1)}</h1><p>${esc(seo.intro)}</p></div>${atlasPlate(lang,origin)}${quickBooking(lang,key)}</div></section>
    ${trustStrip(l)}
    ${priorityRoute
      ? cityPickupLinks(lang,key) + `<div id="city-route-fares">${fareTable(lang,key)}</div>` : fareTable(lang,key)}
    ${["vilnius","warsaw"].includes(key) ? vehicleChoice(lang,key) : ""}
    ${key === "vilnius" ? vilniusTripPlanner(lang,key) : ""}
    <section class="section route-cultural-story" aria-label="${esc(destinationLabels[lang])}">
      ${heritagePhotoFigure(lang,origin,"minsk")}
    </section>
    <section class="facts-section"><article><span>${icons.pin}</span><div><small>${esc(l.facts.distance)}</small><strong>${r.distance}</strong></div></article><article><span class="clock">◷</span><div><small>${esc(l.facts.time)}</small><strong>${r.time}</strong><em>${esc(l.facts.note)}</em></div></article><article><span class="plane">✈</span><div><small>${esc(l.facts.airport)}</small><strong>${r.airport}</strong></div></article></section>
    ${routeEditorial(lang, key)}
    ${passengerReviewSection(lang,key)}
    ${countryDepartures(lang,origin)}
    ${destinationCardList(lang,coreOriginProfiles.find(origin=>origin.id===key))}
    ${returnTripInfo(lang,key)}
    ${longDistanceTeaser(lang)}
    ${fleetShowcase(lang)}
    ${routeBookingTransparency(lang, key)}
    <section class="service-section" id="service"><div class="service-intro"><span class="eyebrow light">${esc(l.routeNames[key])}</span><h2>${esc(l.serviceTitle)}</h2></div><div class="service-grid">${l.services.map(([h, p], i) => `<article><span>0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}</div></section>
    <section class="section steps-section"><div class="section-head"><span class="eyebrow">3 steps</span><h2>${esc(l.stepsTitle)}</h2></div><div class="steps">${l.steps.map(([n, h, p]) => `<article><span>${n}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("")}</div></section>
    ${faq(l)}
    <section class="section other-routes"><div class="section-head"><span class="eyebrow">Comfortline</span><h2>${esc(l.otherTitle)}</h2></div><div class="route-grid">${routeCards(lang, key)}</div></section>
    </main>${footer(l)}`;
  return layout({ lang, title: seo.title, description, canonical, alternates: alternateLinks("route", key),
    body, schema, routeKey: key, ogImage:heritagePhotoPublicUrl(heritageForRoute(origin,"minsk")) });
}

function thankYouPanel(lang) {
  const l = locale[lang], ui = bookingPopupUi[lang];
  return `<section class="thanks-panel" data-booking-thankyou data-lang="${lang}">
      <div data-inquiry-confirmation hidden>
      <div class="thanks-check" aria-hidden="true">✓</div><span class="eyebrow">ComfortLine</span><h1>${esc(ui.thanksTitle)}</h1>
      <p class="thanks-lead">${esc(ui.thanksLead)}</p>
      <div class="thanks-reference"><span>${esc(ui.ref)}</span><div><strong data-inquiry-reference>—</strong><button type="button" data-copy-reference>${esc(ui.copy)}</button></div></div>
      <section class="thanks-details"><h2>${esc(ui.details)}</h2><pre data-inquiry-summary></pre></section>
      <div class="thanks-actions"><a class="thanks-whatsapp" data-inquiry-whatsapp href="https://wa.me/375291552776" target="_blank" rel="noopener noreferrer"><img src="/assets/social/whatsapp.svg" width="21" height="21" alt="">${esc(ui.sendWa)}</a>
        <a class="thanks-email" data-inquiry-email href="mailto:${email}">${esc(ui.sendEmail)}</a></div>
      <p class="thanks-notice">${esc(ui.thanksNotice)}</p></div><p class="thanks-missing">${esc(ui.noDraft)}</p>
      <a class="thanks-back" href="${l.home}">← ${esc(ui.back)}</a>
    </section>`;
}

function thankYouPage(lang, shared = false) {
  const l = locale[lang], ui = bookingPopupUi[lang];
  const title = `${ui.thanksTitle} | ComfortLine`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${esc(title)}</title><meta name="robots" content="noindex,follow"><meta name="description" content="${esc(ui.thanksNotice)}">
    <link rel="canonical" href="${base}/${shared ? "" : lang + "/" }thank-you/"><link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/baltic-atlas.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <script src="/assets/app.js" defer></script></head><body class="thanks-body">
    <header class="thanks-header"><a class="brand" href="${l.home}" aria-label="ComfortLine"><img class="brand-logo" src="/assets/comfortline-logo-dark.svg" alt="ComfortLine" width="200" height="56"></a></header>
    <main class="thanks-main">${thankYouPanel(lang)}${shared ? Object.keys(locale).filter(code => code !== lang).map(code =>
      `<template data-thanks-language="${code}" data-title="${esc(bookingPopupUi[code].thanksTitle)} | ComfortLine">${thankYouPanel(code)}</template>`).join("") : ""}</main>${floatingContact()}</body></html>`;
}
function gateway() {
  const links = Object.entries(locale).map(([code,l]) => `<a href="/${code}/"><span>${code.toUpperCase()}</span><strong>${l.label}</strong>${icons.arrow}</a>`).join("");
  const popular = [
    ["Warsaw to Minsk, Belarus · private taxi", routePath("en","warsaw")],
    ["Vilnius to Minsk · private taxi", routePath("en","vilnius")],
    ["Vilnius Airport to Minsk · airport transfer", geoPath("en","vno")],
    ["Трансфер Вильнюс — Минск", routePath("ru","vilnius"), "ru"],
    ["Такси Варшава — Минск", routePath("ru","warsaw"), "ru"],
    ["Riga Airport to Minsk · private car", geoPath("en","rix")]
  ].map(([title,link,lang]) => `<a href="${link}"${lang ? ` lang="${lang}"` : ""}>${esc(title)}</a>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Private Transfers to Minsk, Belarus | byComfortLine</title>
    <meta name="description" content="Request private transfers to Minsk, Belarus from Warsaw, Vilnius, Riga and their airports. Choose your language, route and pickup location.">
    <meta name="robots" content="index,follow"><link rel="canonical" href="${base}/">${alternateLinks("home")}
    <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/style.css"><link rel="stylesheet" href="/assets/baltic-atlas.css"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
    </head><body class="gateway"><main><div class="gateway-panel"><a class="brand" href="/"><img class="brand-logo" src="/assets/comfortline-logo-dark.svg" alt="ComfortLine" width="200" height="56"></a>
      <h1>Private transfers to Minsk, Belarus</h1>
      <p class="gateway-route-intro">Request a door-to-door private taxi or chauffeur-style transfer from Warsaw, Vilnius, Riga or their airports to Minsk, Belarus. Select your preferred language to discuss a vehicle and price.</p>
      <h2>Choose your language</h2>
      <div class="gateway-links">${links}</div>
      <nav class="gateway-route-nav" aria-label="Popular private transfers">${popular}</nav>
      <small>Vilnius VNO · Warsaw WAW/WMI · Riga RIX · Minsk</small>
      ${cityPhotoFigure("en","minsk")}
    </div></main>${floatingContact()}</body></html>`;
}

const googleAnalyticsTag = `<script>
if (["bycomfortline.com", "www.bycomfortline.com"].includes(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "G-8KRPFYH7RZ", { send_page_view: false });
  window.gtag("config", "G-4P26GE2YPD");
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=G-4P26GE2YPD";
  document.head.appendChild(tag);
}
</script>`;

const clarityTag = `<script type="text/javascript">
if (["bycomfortline.com", "www.bycomfortline.com"].includes(location.hostname)) {
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zodo92ja27");
}
</script>`;

async function put(relative, content) {
  if (relative.endsWith(".html")) {
    content = content.replace("</head>", googleAnalyticsTag + clarityTag + "</head>");
  }
  const file = join(out, relative);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, "utf8");
}

// Yandex recommends a discoverable root favicon; keep this synced with the site logo.
await copyFile(join(out,"assets/favicon.svg"), join(out,"favicon.svg"));
await put("index.html", gateway());
await put("thank-you/index.html", thankYouPage("en", true));
for (const lang of Object.keys(locale)) {
  await put(`${lang}/index.html`, hubPage(lang));
  await put(guidePath(lang).slice(1)+"index.html", travelGuidePage(lang));
  await put(longDistancePath(lang).slice(1)+"index.html", longDistancePage(lang));
  await put(borderStoryPath(lang).slice(1)+"index.html", borderStoryPage(lang));
  await put(carStoryPath(lang).slice(1)+"index.html", carStoryPage(lang));
  await put(ikeaStoryPath(lang).slice(1)+"index.html", ikeaStoryPage(lang));
  await put(cashStoryPath(lang).slice(1)+"index.html", cashStoryPage(lang));
  await put(`${lang}/thank-you/index.html`, thankYouPage(lang));
  for (const key of Object.keys(routes)) await put(`${lang}/${locale[lang].slugs[key]}/index.html`, routePage(lang, key));
  for (const type of ["airport","city"]) await put(geoIndexPath(lang,type).slice(1)+"index.html", geoDirectoryPage(lang,type));
  for (const place of geoPlaces) await put(geoPath(lang,place).slice(1)+"index.html", geoLocationPage(lang,place));
  await put(destinationIndexPath(lang).slice(1)+"index.html", destinationIndexPage(lang));
  for(const dest of belarusDestinations){
    await put(destinationPath(lang,dest).slice(1)+"index.html",destinationPage(lang,dest));
    if(dest.id!=="minsk")for(const origin of featuredOrigins){
      await put(transferPairPath(lang,origin,dest).slice(1)+"index.html",transferPairPage(lang,origin,dest));
    }
  }
}

const sitemapEntries = [
  ...Object.keys(locale).map(lang=>{
    const url=base+longDistancePath(lang);
    const alt=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+longDistancePath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-11-03</lastmod>${alt}<xhtml:link rel="alternate" hreflang="x-default" href="${base+longDistancePath("en")}"/></url>`;
  }),
  ...Object.keys(locale).map(lang=>{
    const url=base+cashStoryPath(lang);
    const alts=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+cashStoryPath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-12-18</lastmod>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${base+cashStoryPath("en")}"/></url>`;
  }),
  ...Object.keys(locale).map(lang=>{
    const url=base+ikeaStoryPath(lang);
    const alts=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+ikeaStoryPath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-12-18</lastmod>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${base+ikeaStoryPath("en")}"/></url>`;
  }),
  ...Object.keys(locale).map(lang=>{
    const url=base+carStoryPath(lang);
    const alts=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+carStoryPath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-12-18</lastmod>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${base+carStoryPath("en")}"/></url>`;
  }),
  ...Object.keys(locale).map(lang => {
    const url=base+borderStoryPath(lang);
    const alts=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+borderStoryPath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-12-18</lastmod>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${base+borderStoryPath("en")}"/></url>`;
  }),
  ...Object.keys(locale).map(lang => {
    const url=base+guidePath(lang);
    const alts=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+guidePath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>2026-11-03</lastmod>${alts}<xhtml:link rel="alternate" hreflang="x-default" href="${base+guidePath("en")}"/></url>`;
  }),
  `<url><loc>${base}/</loc><lastmod>2026-12-05</lastmod></url>`,
  ...Object.keys(locale).map(lang => `<url><loc>${base}/${lang}/</loc><lastmod>2026-12-21</lastmod>${Object.keys(locale).map(code => `<xhtml:link rel="alternate" hreflang="${code}" href="${base}/${code}/"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/></url>`),
  ...Object.keys(locale).map(lang=>{
    const url=base+destinationIndexPath(lang);
    const alternates=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+destinationIndexPath(code)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>${seoLastmod}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${base+destinationIndexPath("en")}"/></url>`;
  }),
  ...belarusDestinations.flatMap(dest=>Object.keys(locale).map(lang=>{
    const url=base+destinationPath(lang,dest);
    const alternates=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+destinationPath(code,dest)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>${dest.id==="minsk" && minskArrivals[lang] ? "2026-12-18" : seoLastmod}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${base+destinationPath("en",dest)}"/></url>`;
  })),
  ...belarusDestinations.filter(dest=>dest.id!=="minsk").flatMap(dest=>
    featuredOrigins.flatMap(origin=>Object.keys(locale).map(lang=>{
      const url=base+transferPairPath(lang,origin,dest);
      const alternates=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+transferPairPath(code,origin,dest)}"/>`).join("");
      return `<url><loc>${url}</loc><lastmod>${seoLastmod}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${base+transferPairPath("en",origin,dest)}"/></url>`;
    }))
  ),
  ...["airport","city"].flatMap(type => Object.keys(locale).map(lang => {
    const url=base+geoIndexPath(lang,type);
    const alternates=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+geoIndexPath(code,type)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>${seoLastmod}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${base+geoIndexPath("en",type)}"/></url>`;
  })),
  ...geoPlaces.flatMap(place => Object.keys(locale).map(lang => {
    const url=base+geoPath(lang,place);
    const alternates=Object.keys(locale).map(code=>`<xhtml:link rel="alternate" hreflang="${code}" href="${base+geoPath(code,place)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>${place.id==="kaunas" ? "2026-12-21" : airportPlan(lang,place.id) ? "2026-12-19" : place.country === "EE" ? "2026-12-09" : seoLastmod}</lastmod>${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${base+geoPath("en",place)}"/></url>`;
  })),
  ...Object.keys(routes).flatMap(key => Object.keys(locale).map(lang => {
    const url = `${base}${routePath(lang, key)}`;
    const localized = Object.keys(locale).map(code => `<xhtml:link rel="alternate" hreflang="${code}" href="${base}${routePath(code, key)}"/>`).join("");
    return `<url><loc>${url}</loc><lastmod>${["vilnius","warsaw"].includes(key) ? "2026-12-21" : key==="riga" && ["ru","en"].includes(lang) ? "2026-12-19" : seoLastmod}</lastmod>${localized}<xhtml:link rel="alternate" hreflang="x-default" href="${base}${routePath("en", key)}"/></url>`;
  }))
];

const imageSitemapIndex = new Map();
for (const lang of Object.keys(locale)) {
  const serviceImage=cityPhotoUrl("minsk");
  if(serviceImage)imageSitemapIndex.set(base+longDistancePath(lang),serviceImage);
  for (const place of geoCities) {
    const image = cityPhotoUrl(place.id);
    if(image)imageSitemapIndex.set(base+geoPath(lang,place),image);
  }
  for (const dest of belarusDestinations.filter(x=>x.type==="city")) {
    const image=cityPhotoUrl(dest.id);
    if(image)imageSitemapIndex.set(base+destinationPath(lang,dest),image);
  }
  for (const dest of belarusDestinations.filter(x=>x.id!=="minsk")) {
    for (const origin of featuredOrigins) {
      const linkedHeritage=heritageForRoute(origin,dest.id);
      const localHeritage=heritagePhotoLocalUrl(linkedHeritage);
      const image=localHeritage?base+localHeritage:cityPhotoUrl(dest.id);
      if(image)imageSitemapIndex.set(base+transferPairPath(lang,origin,dest),image);
    }
  }
  // Only include route-specific heritage images after the actual local WebPs exist.
  for(const origin of [...geoAirports, ...coreOriginProfiles]) {
    const photo=heritageForRoute(origin,"minsk");
    const image=heritagePhotoLocalUrl(photo);
    if(!image)continue;
    const url=origin.type==="airport" ? geoPath(lang,origin) : routePath(lang,origin.id);
    if(url)imageSitemapIndex.set(base+url,base+image);
  }
}
// Include article illustrations in Google's image sitemap, not just route photographs.
// Preserve each article's own lastmod date: adding metadata isn't a content revision.
const editorialSitemapImages=new Map();
for(const lang of Object.keys(locale)){
  editorialSitemapImages.set(base+cashStoryPath(lang),[base+cashStoryArt,base+cashStoryInfographic]);
  editorialSitemapImages.set(base+carStoryPath(lang),[base+carStoryIllustration]);
  editorialSitemapImages.set(base+borderStoryPath(lang),[base+passportStoryIllustration]);
}
for(const images of editorialSitemapImages.values()){
  for(const image of images){
    if(!image.startsWith(base+"/assets/") || !existsSync(join(out,image.slice(base.length+1)))){
      throw Error("Article image missing from site build: "+image);
    }
  }
}
const sitemapImageEntries=sitemapEntries.map(entry=>{
  const url=entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const destinationImage=imageSitemapIndex.get(url);
  const images=[...(destinationImage?[destinationImage]:[]),
    ...(editorialSitemapImages.get(url)||[])];
  if(!images.length)return entry;
  const dated=destinationImage
    ?entry.replace(`<lastmod>${seoLastmod}</lastmod>`,`<lastmod>${photoLastmod}</lastmod>`)
    :entry;
  return dated.replace("</url>",images.map(image=>`<image:image><image:loc>${image}</image:loc></image:image>`).join("")+"</url>");
});
await put("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapImageEntries.join("\n")}
</urlset>`);
// Yandex no longer uses hreflang attributes in sitemaps. Provide a simple
// canonical-URL version for manual submission in Yandex Webmaster.
await put("sitemap-yandex.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapImageEntries.map(row=>{
  const loc=row.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const lastmod=row.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
}).join("\n")}
</urlset>`);
await put("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\nSitemap: ${base}/sitemap-yandex.xml\n`);
// Stop Cloudflare deployment builds if a generated route, asset link, locale or sitemap is inconsistent.
await import("./check-seo.mjs");
