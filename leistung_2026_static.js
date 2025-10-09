// Statisches Grid-Layout - JavaScript für Interaktivität
// Daten für die Detail-Panels
const cardData = {
  // Arbeitsmedizin
  "Basisversorgung Arbeitsmedizin": {
    title: "Basisversorgung Arbeitsmedizin",
    text: "Allgemeine Aufgaben der Arbeitsmedizin • ASA-Sitzungen • Kostenfreie Hotline zur Arbeitsmedizin • Zentrale Inhalte der Grundbetreuung nach DGUV-V2 • Zertifikat betriebsärztliche Betreuung",
    image: "Arbeitsmedizin Basisversorgung",
    features: [
      "24/7 Hotline verfügbar",
      "Zertifizierte Betreuung", 
      "ASA-Sitzungen inkludiert",
      "DGUV-V2 konform"
    ]
  },
  "Betriebliches Eingliederungsmanagement": {
    title: "Betriebliches Eingliederungsmanagement (BEM)",
    text: "Ärztliche Begleitung und Beratung beim Betrieblichen Eingliederungsmanagement gemäß § 167 || SGB IX • Datenschutzkonforme Verwaltung des BEM • Unterstützung bei stufenweiser Wiedereingliederung",
    image: "BEM Management System",
    features: [
      "Datenschutzkonform",
      "Stufenweise Eingliederung",
      "Ärztliche Begleitung", 
      "§ 167 SGB IX konform"
    ]
  },
  "Mutterschutz": {
    title: "Mutterschutz",
    text: "Beratung in allen Fragen zum Mutterschutz • Unterstützung bei der Umsetzung des Mutterschutzgesetzes • Überprüfung genereller Beschäftigungsverbote • Aussprache individueller Beschäftigungsverbote",
    image: "Mutterschutz Beratung",
    features: [
      "Gesetzeskonforme Umsetzung",
      "Individuelle Beratung",
      "Beschäftigungsverbote",
      "Präventive Maßnahmen"
    ]
  },
  "Betriebsärztliche Begehungen": {
    title: "Betriebsärztliche Begehungen",
    text: "Arbeitsplatzbegehungen durch unsere Betriebsärzte • Beratung bei Fragen der Arbeitsmedizin • Umsetzung der Vorgaben nach dem ASiG • Berichterstellung • Begleitung von behördlichen Begehungen",
    image: "Betriebsärztliche Begehung",
    features: [
      "Vor-Ort Begehungen",
      "ASiG konforme Umsetzung",
      "Detaillierte Berichte",
      "Behördliche Begleitung"
    ]
  },
  "Arbeitsmedizinische Vorsorgen & Eignungen": {
    title: "Arbeitsmedizinische Vorsorgen & Eignungen",
    text: "Arbeitsmedizinische Vorsorgen gemäß ArbMedVV • Arbeitsmedizinische Eignungen in Anlehnung an DGUV-Empfehlungen • Eignungs- und Vorsorgebescheinigungen zum Download • Arztgespräche",
    image: "Arbeitsmedizinische Vorsorge",
    features: [
      "ArbMedVV konforme Vorsorgen",
      "DGUV-Eignungen",
      "Download-Bescheinigungen",
      "Direkte Arztgespräche"
    ]
  },
  "Fehlzeitenmanagement": {
    title: "Fehlzeitenmanagement", 
    text: "Professionelles Fehlzeitenmanagement • Aktive Senkung von Fehlzeiten • Telefonische Kontaktaufnahme zu erkrankten Mitarbeitenden durch unser medizinisches Team • Vermittlung von Facharztterminen",
    image: "Fehlzeiten Management",
    features: [
      "Aktive Fehlzeitensenkung",
      "Medizinisches Team",
      "Telefonische Betreuung",
      "Facharzttermin-Vermittlung"
    ]
  },
  
  // Arbeitssicherheit
  "Basisversorgung Arbeitssicherheit": {
    title: "Basisversorgung Arbeitssicherheit",
    text: "Allgemeine Aufgaben der Arbeitssicherheit • ASA-Sitzungen • Kostenfreie Hotline zur Arbeitssicherheit • Zentrale Inhalte der Grundbetreuung nach DGUV-V2 • Zertifikat sicherheitstechnische Betreuung",
    image: "Arbeitssicherheit Basis",
    features: [
      "24/7 Hotline verfügbar",
      "DGUV-V2 Grundbetreuung",
      "ASA-Koordination", 
      "Zertifizierte Betreuung"
    ]
  },
  "Standortbetreuung": {
    title: "Standortbetreuung",
    text: "Jährliche Betreuung der Standorte • Beratung bei allen Fragen zur Arbeitssicherheit • Unterstützung bei der Umsetzung der gesetzlichen Vorgaben nach ASIG • Überprüfung der erforderlichen Dokumentation",
    image: "Standort Management",
    features: [
      "Jährliche Betreuung",
      "ASIG konforme Umsetzung",
      "Dokumentationscheck",
      "Vor-Ort Beratung"
    ]
  },
  "Unfallmanagement": {
    title: "Unfallmanagement",
    text: "Unterstützung bei Unfallverhütung, Unfallmeldung und Unfallreporting • Überwachung des Unfallgeschehens • Durchführung von Unfallanalysen • BG-Unfallmeldung • Begleitung bei Behördenkontakten",
    image: "Unfallprävention", 
    features: [
      "Präventive Maßnahmen",
      "BG-Unfallmeldung",
      "Unfallanalysen",
      "Behördliche Begleitung"
    ]
  },
  "Sicherheitsbegehungen": {
    title: "Sicherheitsbegehungen",
    text: "Sicherheitstechnische Arbeitsplatzbegehungen • Erstellung der nach § 6 ArbSchG geforderten Dokumentation • Überprüfung gemäß Arbeitsstättenrichtlinie und BetrSichV • Begleitung von behördlichen Begehungen",
    image: "Sicherheitsbegehung",
    features: [
      "§ 6 ArbSchG konform",
      "Arbeitsstättenrichtlinie",
      "BetrSichV Überprüfung",
      "Behördliche Begleitung"
    ]
  },
  "Gefährdungsbeurteilungen": {
    title: "Gefährdungsbeurteilungen",
    text: "Beurteilung von Arbeitsbedingungen nach § 5 ArbSchG • Erstellung von unternehmensspezifischen Gefährdungsbeurteilungen • Beurteilung aller Gefährdungen inkl. psychischer Belastungen und Mutterschutz",
    image: "Gefährdungsbeurteilung",
    features: [
      "§ 5 ArbSchG konform",
      "Unternehmensspezifisch", 
      "Psychische Belastungen",
      "Mutterschutz inkludiert"
    ]
  },
  "Unterweisungen & BAWs": {
    title: "Unterweisungen & BAWs",
    text: "Unterstützung bei der Durchführung von Unterweisungen gemäß § 12 ArbSchG • Unterweisungsnachweise • über 250 Betriebsanweisungen • Zugriff auf unsere mehrsprachige Online-Plattform für Unterweisungen",
    image: "Unterweisungen & BAWs",
    features: [
      "§ 12 ArbSchG konform",
      "250+ Betriebsanweisungen",
      "Mehrsprachige Plattform",
      "Online-Unterweisungen"
    ]
  },
  
  // Betriebliche Gesundheitsförderung
  "EAP für Unternehmen": {
    title: "EAP für Unternehmen",
    text: "Information und Sensibilisierung der Mitarbeitenden zur psychischen Gesundheit • Beratung zur Arbeitspsychologie • Kampagnen zu Mental Health • Analyse der psychischen Belastungen u. a. WHO-5 und WAI",
    image: "Employee Assistance Program",
    features: [
      "Mental Health Kampagnen",
      "WHO-5 Analysen",
      "Arbeitspsychologie",
      "Präventionskonzepte"
    ]
  },
  "EAP für Mitarbeiter *innen": {
    title: "EAP für Mitarbeiter *innen",
    text: "Individuelle Beratung für alle Mitarbeiter *innen • Kostenfreie Hotline zu psychosozialen Belastungen • Individuelle und niedrigschwellige Unterstützung: u. a. Clearing, Coaching und Fallberatung",
    image: "Mitarbeiterberatung EAP",
    features: [
      "Kostenfreie Hotline",
      "Individuelle Beratung",
      "Clearing & Coaching", 
      "Niedrigschwellig"
    ]
  },
  "Workshops": {
    title: "Workshops",
    text: "Workshops für Mitarbeitende und Führungskräfte • Durchführung remote und vor Ort möglich • Breites Spektrum u. a. Change-Management, New Work und Arbeitspsychologie",
    image: "Interaktive Workshops",
    features: [
      "Remote & Präsenz",
      "Change-Management", 
      "New Work Konzepte",
      "Führungskräfte-Training"
    ]
  },
  "Impftage": {
    title: "Impftage",
    text: "Überprüfung des Impfstatus gemäß Stiko-Empfehlung • Durchführung von Schutzimpfungen vor Ort im Unternehmen • Zahlreiche Impfungen möglich: Grippeschutz, Corona, Reiseimpfungen, etc.",
    image: "Betriebsimpfungen",
    features: [
      "Stiko-konforme Prüfung",
      "Vor-Ort Impfungen",
      "Grippeschutz & Corona",
      "Reiseimpfungen"
    ]
  },
  "Gesundheitstage": {
    title: "Gesundheitstage", 
    text: "Beratung von Mitarbeitenden vor Ort als Gesundheitsvorsorge • Präventive Diagnostik: u. a. Sehtest, Hörtest, Leber-, Nieren-, Schilddrüsen- und Lungenfunktion, Blutbild, Tumormarker und Hormonspiegel",
    image: "Gesundheitscheck vor Ort",
    features: [
      "Vor-Ort Diagnostik",
      "Präventive Medizin",
      "Umfassende Tests",
      "Sofortige Ergebnisse"
    ]
  },
  "Schulung und Zertifizierung": {
    title: "Schulung und Zertifizierung",
    text: "Umfangreiches eLearning • Schulungen zu allen Bereichen des BGM (Brandschutzhelfer, Sicherheitsbeauftragte, PET A / B, etc.) • Unterstützung bei Audits und Zertifizierungen (z. B. DIN ISO 45001)",
    image: "eLearning & Zertifizierung", 
    features: [
      "Umfangreiches eLearning",
      "BGM Schulungen",
      "Audit-Unterstützung", 
      "DIN ISO 45001"
    ]
  }
};

let activeDetailPanel = null;
let activeAccordion = null;

// Event-Listener für alle Accordions hinzufügen
document.addEventListener('DOMContentLoaded', function() {
  // Alle Accordion-Header finden und Event-Listener hinzufügen
  const accordionHeaders = document.querySelectorAll('.Leistung_2026_accordion-header, .Leistung_2026_category-accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function(e) {
      e.stopPropagation();
      
      const accordionElement = this.parentElement;
      const cardTitle = this.textContent.replace('▾', '').trim();
      const sectionElement = this.closest('.Leistung_2026_grid-section');
      const sectionIndex = parseInt(sectionElement.dataset.sectionIndex);
      
      setActiveAccordion(accordionElement);
      openDetailPanel(cardData[cardTitle], sectionIndex);
    });
  });
  
  // Close-Button Event-Listener
  const closeBtn = document.querySelector('.Leistung_2026_detail-close');
  closeBtn.addEventListener('click', closeDetailPanel);
});

function setActiveAccordion(accordionElement) {
  // Entferne aktive Klasse von allen Accordions
  document.querySelectorAll('.Leistung_2026_accordion, .Leistung_2026_category-accordion').forEach(acc => {
    acc.classList.remove('Leistung_2026_accordion_active');
  });
  
  // Setze aktive Klasse auf das geklickte Element
  accordionElement.classList.add('Leistung_2026_accordion_active');
  activeAccordion = accordionElement;
}

function openDetailPanel(card, sectionIndex) {
  if (!card) return;
  
  const gridContainer = document.querySelector('.Leistung_2026_grid-container');
  const detailPanel = document.querySelector('.Leistung_2026_detail-panel');
  const detailContent = document.querySelector('.Leistung_2026_detail-content');

  // Aktive Klasse zu richtigem Grid-Element hinzufügen
  document.querySelectorAll('.Leistung_2026_grid-section').forEach((section, index) => {
    section.classList.toggle('Leistung_2026_active', index === sectionIndex);
    section.classList.toggle('Leistung_2026_disabled', index !== sectionIndex);
  });

  // Grid in Detail-Mode versetzen
  gridContainer.classList.add('Leistung_2026_detail-mode', `active-${sectionIndex}`);

  // Detail-Inhalt generieren
  detailContent.innerHTML = `
    <div class="Leistung_2026_detail-title">${card.title}</div>
    <div class="Leistung_2026_detail-text">${card.text}</div>
    <div class="Leistung_2026_detail-image">${card.image}</div>
    <div class="Leistung_2026_detail-features">
      ${card.features
        .map(
          (feature) => `
        <div class="Leistung_2026_feature-card">${feature}</div>
      `
        )
        .join('')}
    </div>
  `;

  // Detail-Panel aktivieren
  detailPanel.classList.add('Leistung_2026_active');

  activeDetailPanel = { sectionIndex };
}

function closeDetailPanel() {
  const gridContainer = document.querySelector('.Leistung_2026_grid-container');
  const detailPanel = document.querySelector('.Leistung_2026_detail-panel');

  // Grid-Container zurücksetzen
  gridContainer.className = 'Leistung_2026_grid-container';

  // Alle Grid-Sections zurücksetzen
  document.querySelectorAll('.Leistung_2026_grid-section').forEach((section) => {
    section.classList.remove('Leistung_2026_active', 'Leistung_2026_disabled');
  });

  // Alle Accordions zurücksetzen
  document.querySelectorAll('.Leistung_2026_accordion, .Leistung_2026_category-accordion').forEach(acc => {
    acc.classList.remove('Leistung_2026_accordion_active');
  });

  // Detail-Panel deaktivieren
  detailPanel.classList.remove('Leistung_2026_active');

  activeDetailPanel = null;
  activeAccordion = null;
}

// Event-Listener für Escape-Taste
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeDetailPanel) {
    closeDetailPanel();
  }
});