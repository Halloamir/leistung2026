// Dynamisches Grid-Layout für CMS-Integration (Contao optimiert)
// Korrigierte Version mit flexibler Container-Erkennung

const sections = [
  {
    title: "Arbeitsmedizin",
    cards: [
      {
        title: "Basisversorgung Arbeitsmedizin",
        text: "Allgemeine Aufgaben der Arbeitsmedizin • ASA-Sitzungen • Kostenfreie Hotline zur Arbeitsmedizin • Zentrale Inhalte der Grundbetreuung nach DGUV-V2 • Zertifikat betriebsärztliche Betreuung",
        image: "Arbeitsmedizin Basisversorgung",
        features: [
          "24/7 Hotline verfügbar",
          "Zertifizierte Betreuung",
          "ASA-Sitzungen inkludiert",
          "DGUV-V2 konform",
        ],
      },
      {
        title: "Betriebliches Eingliederungsmanagement",
        detailTitle: "Betriebliches Eingliederungsmanagement (BEM)",
        text: "Ärztliche Begleitung und Beratung beim Betrieblichen Eingliederungsmanagement gemäß § 167 || SGB IX • Datenschutzkonforme Verwaltung des BEM • Unterstützung bei stufenweiser Wiedereingliederung",
        image: "BEM Management System",
        features: [
          "Datenschutzkonform",
          "Stufenweise Eingliederung",
          "Ärztliche Begleitung",
          "§ 167 SGB IX konform",
        ],
      },
      {
        title: "Mutterschutz",
        text: "Beratung in allen Fragen zum Mutterschutz • Unterstützung bei der Umsetzung des Mutterschutzgesetzes • Überprüfung genereller Beschäftigungsverbote • Aussprache individueller Beschäftigungsverbote",
        image: "Mutterschutz Beratung",
        features: [
          "Gesetzeskonforme Umsetzung",
          "Individuelle Beratung",
          "Beschäftigungsverbote",
          "Präventive Maßnahmen",
        ],
      },
      {
        title: "Betriebsärztliche Begehungen",
        text: "Arbeitsplatzbegehungen durch unsere Betriebsärzte • Beratung bei Fragen der Arbeitsmedizin • Umsetzung der Vorgaben nach dem ASiG • Berichterstellung • Begleitung von behördlichen Begehungen",
        image: "Betriebsärztliche Begehung",
        features: [
          "Vor-Ort Begehungen",
          "ASiG konforme Umsetzung",
          "Detaillierte Berichte",
          "Behördliche Begleitung",
        ],
      },
    ],
    premiumCards: [
      {
        title: "Arbeitsmedizinische Vorsorgen & Eignungen",
        text: "Arbeitsmedizinische Vorsorgen gemäß ArbMedVV • Arbeitsmedizinische Eignungen in Anlehnung an DGUV-Empfehlungen • Eignungs- und Vorsorgebescheinigungen zum Download • Arztgespräche",
        image: "Arbeitsmedizinische Vorsorge",
        features: [
          "ArbMedVV konforme Vorsorgen",
          "DGUV-Eignungen",
          "Download-Bescheinigungen",
          "Direkte Arztgespräche",
        ],
      },
      {
        title: "Fehlzeitenmanagement",
        text: "Professionelles Fehlzeitenmanagement • Aktive Senkung von Fehlzeiten • Telefonische Kontaktaufnahme zu erkrankten Mitarbeitenden durch unser medizinisches Team • Vermittlung von Facharztterminen",
        image: "Fehlzeiten Management",
        features: [
          "Aktive Fehlzeitensenkung",
          "Medizinisches Team",
          "Telefonische Betreuung",
          "Facharzttermin-Vermittlung",
        ],
      },
    ],
  },
  {
    title: "Arbeitssicherheit",
    cards: [
      {
        title: "Basisversorgung Arbeitssicherheit",
        text: "Allgemeine Aufgaben der Arbeitssicherheit • ASA-Sitzungen • Kostenfreie Hotline zur Arbeitssicherheit • Zentrale Inhalte der Grundbetreuung nach DGUV-V2 • Zertifikat sicherheitstechnische Betreuung",
        image: "Arbeitssicherheit Basis",
        features: [
          "24/7 Hotline verfügbar",
          "DGUV-V2 Grundbetreuung",
          "ASA-Koordination",
          "Zertifizierte Betreuung",
        ],
      },
      {
        title: "Standortbetreuung",
        text: "Jährliche Betreuung der Standorte • Beratung bei allen Fragen zur Arbeitssicherheit • Unterstützung bei der Umsetzung der gesetzlichen Vorgaben nach ASIG • Überprüfung der erforderlichen Dokumentation",
        image: "Standort Management",
        features: [
          "Jährliche Betreuung",
          "ASIG konforme Umsetzung",
          "Dokumentationscheck",
          "Vor-Ort Beratung",
        ],
      },
      {
        title: "Unfallmanagement",
        text: "Unterstützung bei Unfallverhütung, Unfallmeldung und Unfallreporting • Überwachung des Unfallgeschehens • Durchführung von Unfallanalysen • BG-Unfallmeldung • Begleitung bei Behördenkontakten",
        image: "Unfallprävention",
        features: [
          "Präventive Maßnahmen",
          "BG-Unfallmeldung",
          "Unfallanalysen",
          "Behördliche Begleitung",
        ],
      },
      {
        title: "Sicherheitsbegehungen",
        text: "Sicherheitstechnische Arbeitsplatzbegehungen • Erstellung der nach § 6 ArbSchG geforderten Dokumentation • Überprüfung gemäß Arbeitsstättenrichtlinie und BetrSichV • Begleitung von behördlichen Begehungen",
        image: "Sicherheitsbegehung",
        features: [
          "§ 6 ArbSchG konform",
          "Arbeitsstättenrichtlinie",
          "BetrSichV Überprüfung",
          "Behördliche Begleitung",
        ],
      },
    ],
    premiumCards: [
      {
        title: "Gefährdungsbeurteilungen",
        text: "Beurteilung von Arbeitsbedingungen nach § 5 ArbSchG • Erstellung von unternehmensspezifischen Gefährdungsbeurteilungen • Beurteilung aller Gefährdungen inkl. psychischer Belastungen und Mutterschutz",
        image: "Gefährdungsbeurteilung",
        features: [
          "§ 5 ArbSchG konform",
          "Unternehmensspezifisch",
          "Psychische Belastungen",
          "Mutterschutz inkludiert",
        ],
      },
      {
        title: "Unterweisungen & BAWs",
        text: "Unterstützung bei der Durchführung von Unterweisungen gemäß § 12 ArbSchG • Unterweisungsnachweise • über 250 Betriebsanweisungen • Zugriff auf unsere mehrsprachige Online-Plattform für Unterweisungen",
        image: "Unterweisungen & BAWs",
        features: [
          "§ 12 ArbSchG konform",
          "250+ Betriebsanweisungen",
          "Mehrsprachige Plattform",
          "Online-Unterweisungen",
        ],
      },
    ],
  },
  {
    title: "Betriebliche Gesundheitsförderung",
    cards: [
      {
        title: "EAP für Unternehmen",
        text: "Information und Sensibilisierung der Mitarbeitenden zur psychischen Gesundheit • Beratung zur Arbeitspsychologie • Kampagnen zu Mental Health • Analyse der psychischen Belastungen u. a. WHO-5 und WAI",
        image: "Employee Assistance Program",
        features: [
          "Mental Health Kampagnen",
          "WHO-5 Analysen",
          "Arbeitspsychologie",
          "Präventionskonzepte",
        ],
      },
      {
        title: "EAP für Mitarbeiter *innen",
        text: "Individuelle Beratung für alle Mitarbeiter *innen • Kostenfreie Hotline zu psychosozialen Belastungen • Individuelle und niedrigschwellige Unterstützung: u. a. Clearing, Coaching und Fallberatung",
        image: "Mitarbeiterberatung EAP",
        features: [
          "Kostenfreie Hotline",
          "Individuelle Beratung",
          "Clearing & Coaching",
          "Niedrigschwellig",
        ],
      },
      {
        title: "Workshops",
        text: "Workshops für Mitarbeitende und Führungskräfte • Durchführung remote und vor Ort möglich • Breites Spektrum u. a. Change-Management, New Work und Arbeitspsychologie",
        image: "Interaktive Workshops",
        features: [
          "Remote & Präsenz",
          "Change-Management",
          "New Work Konzepte",
          "Führungskräfte-Training",
        ],
      },
      {
        title: "Impftage",
        text: "Überprüfung des Impfstatus gemäß Stiko-Empfehlung • Durchführung von Schutzimpfungen vor Ort im Unternehmen • Zahlreiche Impfungen möglich: Grippeschutz, Corona, Reiseimpfungen, etc.",
        image: "Betriebsimpfungen",
        features: [
          "Stiko-konforme Prüfung",
          "Vor-Ort Impfungen",
          "Grippeschutz & Corona",
          "Reiseimpfungen",
        ],
      },
      {
        title: "Gesundheitstage",
        text: "Beratung von Mitarbeitenden vor Ort als Gesundheitsvorsorge • Präventive Diagnostik: u. a. Sehtest, Hörtest, Leber-, Nieren-, Schilddrüsen- und Lungenfunktion, Blutbild, Tumormarker und Hormonspiegel",
        image: "Gesundheitscheck vor Ort",
        features: [
          "Vor-Ort Diagnostik",
          "Präventive Medizin",
          "Umfassende Tests",
          "Sofortige Ergebnisse",
        ],
      },
      {
        title: "Schulung und Zertifizierung",
        text: "Umfangreiches eLearning • Schulungen zu allen Bereichen des BGM (Brandschutzhelfer, Sicherheitsbeauftragte, PET A / B, etc.) • Unterstützung bei Audits und Zertifizierungen (z. B. DIN ISO 45001)",
        image: "eLearning & Zertifizierung",
        features: [
          "Umfangreiches eLearning",
          "BGM Schulungen",
          "Audit-Unterstützung",
          "DIN ISO 45001",
        ],
      },
    ],
    premiumCards: [], // BGF hat erstmal keine Premium-Cards
  },
];

let activeDetailPanel = null;
let activeAccordion = null;

// Funktion zum Finden des richtigen Containers
function findTargetContainer() {
  // Prioritätsliste der Container-Selektoren (vom spezifischsten zum allgemeinsten)
  const containerSelectors = [
    // Spezifische IDs für das Leistungs-Grid
    '#leistung-2026-container',
    '#leistung-grid-container', 
    '#waz-leistungen',
    '[data-leistung-container]',
    
    // Contao-spezifische Selektoren
    '.ce_text.leistung-2026',
    '.mod_custom.leistung-2026',
    '.ce_html.leistung-2026',
    
    // Allgemeine Content-Bereiche
    '.ce_text:last-of-type',
    '.mod_custom:last-of-type',
    'main section:last-of-type',
    'main .inside:last-of-type',
    
    // Fallback-Container
    'main',
    '.main',
    '#main',
    '.wrapper',
    '.container',
    '#content'
  ];
  
  // Durchsuche alle Selektoren und return den ersten gefundenen
  for (const selector of containerSelectors) {
    const container = document.querySelector(selector);
    if (container) {
      console.log(`✅ Container gefunden: ${selector}`);
      return container;
    }
  }
  
  // Ultimate Fallback: Body (nicht empfohlen, aber funktioniert)
  console.warn('⚠️ Kein spezifischer Container gefunden, verwende document.body');
  return document.body;
}

// Hauptinitialisierungsfunktion
function initializeLeistungGrid() {
  // Prüfe ob Grid bereits existiert
  if (document.querySelector('.Leistung_2026_grid-container')) {
    console.log('Grid bereits vorhanden, überspringe Initialisierung');
    return;
  }
  
  const targetContainer = findTargetContainer();
  
  if (!targetContainer) {
    console.error('❌ Kein Container für das Grid gefunden!');
    return;
  }
  
  // Grid erstellen
  const grid = createGrid();
  
  // Grid in den gefundenen Container einfügen
  targetContainer.appendChild(grid);
  
  console.log('✅ Leistung 2026 Grid erfolgreich initialisiert');
}

// Grid-Erstellungsfunktion (unverändert von der ursprünglichen Logik)
function createGrid() {
  const grid = document.createElement("div");
  grid.className = "Leistung_2026_grid-container";

  sections.forEach((sec, sectionIndex) => {
    const sectionDiv = document.createElement("div");
    sectionDiv.className = "Leistung_2026_grid-section";
    sectionDiv.dataset.sectionIndex = sectionIndex;

    const title = document.createElement("div");
    title.className = "Leistung_2026_grid-title";
    title.textContent = sec.title;
    sectionDiv.appendChild(title);

    sec.cards.forEach((card, cardIndex) => {
      const accordion = createAccordion(card, sectionIndex, cardIndex);
      sectionDiv.appendChild(accordion);
    });

    // Premium Cards hinzufügen (Option C: Einfache Linie mit Text)
    if (sec.premiumCards && sec.premiumCards.length > 0) {
      const categoryDividerLine = createCategoryDividerLine();
      sectionDiv.appendChild(categoryDividerLine);

      sec.premiumCards.forEach((card, cardIndex) => {
        const categoryAccordion = createCategoryAccordion(
          card,
          sectionIndex,
          cardIndex
        );
        sectionDiv.appendChild(categoryAccordion);
      });
    }
    grid.appendChild(sectionDiv);
  });

  // Detail Panel als Teil des Grids erstellen und direkt hinzufügen
  const detailPanel = document.createElement("div");
  detailPanel.className = "Leistung_2026_detail-panel";
  detailPanel.innerHTML = `
    <button class="Leistung_2026_detail-close">×</button>
    <div class="Leistung_2026_detail-content"></div>
  `;

  // Detail-Panel direkt ins Grid einfügen (bleibt immer an fester Position)
  grid.appendChild(detailPanel);
  
  return grid;
}

function createAccordion(card, sectionIndex, cardIndex) {
  const acc = document.createElement("div");
  acc.className = "Leistung_2026_accordion";

  const header = document.createElement("div");
  header.className = "Leistung_2026_accordion-header";
  header.innerHTML = `${card.title} <span style="font-size: 1.2em;">&#9662;</span>`;

  acc.appendChild(header);

  header.onclick = (e) => {
    e.stopPropagation();
    setActiveAccordion(acc);
    openDetailPanel(card, sectionIndex);
  };

  return acc;
}

// Kategorie-Divider für Premium-Bereich - Option C: Einfache Linie mit Text
function createCategoryDividerLine() {
  const divider = document.createElement("div");
  divider.className = "Leistung_2026_category-divider-line";

  const title = document.createElement("div");
  title.className = "Leistung_2026_category-title";
  title.textContent = "Betriebsspezifische Betreuung";

  divider.appendChild(title);
  return divider;
}

// Kategorie-Accordion für Premium-Bereich
function createCategoryAccordion(card, sectionIndex, cardIndex) {
  const acc = document.createElement("div");
  acc.className = "Leistung_2026_category-accordion";

  const header = document.createElement("div");
  header.className = "Leistung_2026_category-accordion-header";
  header.innerHTML = `${card.title} <span style="font-size: 1.2em;">&#9662;</span>`;

  acc.appendChild(header);

  header.onclick = (e) => {
    e.stopPropagation();
    setActiveAccordion(acc);
    openDetailPanel(card, sectionIndex);
  };

  return acc;
}

function setActiveAccordion(accordionElement) {
  // Entferne aktive Klasse von allen Accordions
  document.querySelectorAll(".Leistung_2026_accordion, .Leistung_2026_category-accordion").forEach(acc => {
    acc.classList.remove("Leistung_2026_accordion_active");
  });
  
  // Setze aktive Klasse auf das geklickte Element
  accordionElement.classList.add("Leistung_2026_accordion_active");
  activeAccordion = accordionElement;
}

function openDetailPanel(card, sectionIndex) {
  const gridContainer = document.querySelector(".Leistung_2026_grid-container");
  const detailPanel = document.querySelector(".Leistung_2026_detail-panel");
  const detailContent = document.querySelector(".Leistung_2026_detail-content");

  // Aktive Klasse zu richtigem Grid-Element hinzufügen
  document
    .querySelectorAll(".Leistung_2026_grid-section")
    .forEach((section, index) => {
      section.classList.toggle("Leistung_2026_active", index === sectionIndex);
      section.classList.toggle(
        "Leistung_2026_disabled",
        index !== sectionIndex
      );
    });

  // Grid in Detail-Mode versetzen
  gridContainer.classList.add("Leistung_2026_detail-mode", `active-${sectionIndex}`);

  // Detail-Inhalt generieren
  detailContent.innerHTML = `
    <div class="Leistung_2026_detail-title">${card.detailTitle || card.title}</div>
    <div class="Leistung_2026_detail-text">${card.text}</div>
    <div class="Leistung_2026_detail-image">${card.image}</div>
    <div class="Leistung_2026_detail-features">
      ${card.features
        .map(
          (feature) => `
        <div class="Leistung_2026_feature-card">${feature}</div>
      `
        )
        .join("")}
    </div>
  `;

  // Detail-Panel aktivieren
  detailPanel.classList.add("Leistung_2026_active");

  // Close-Button Event
  const closeBtn = document.querySelector(".Leistung_2026_detail-close");
  closeBtn.onclick = closeDetailPanel;

  activeDetailPanel = { sectionIndex };
}

function closeDetailPanel() {
  const gridContainer = document.querySelector(".Leistung_2026_grid-container");
  const detailPanel = document.querySelector(".Leistung_2026_detail-panel");

  // Grid-Container zurücksetzen
  gridContainer.className = "Leistung_2026_grid-container";

  // Alle Grid-Sections zurücksetzen
  document
    .querySelectorAll(".Leistung_2026_grid-section")
    .forEach((section) => {
      section.classList.remove(
        "Leistung_2026_active",
        "Leistung_2026_disabled"
      );
    });

  // Alle Accordions zurücksetzen
  document.querySelectorAll(".Leistung_2026_accordion, .Leistung_2026_category-accordion").forEach(acc => {
    acc.classList.remove("Leistung_2026_accordion_active");
  });

  // Detail-Panel deaktivieren
  detailPanel.classList.remove("Leistung_2026_active");

  activeDetailPanel = null;
  activeAccordion = null;
}

// Event-Listener für Escape-Taste
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && activeDetailPanel) {
    closeDetailPanel();
  }
});

// Verschiedene Initialisierungsstrategien
function initGrid() {
  if (document.readyState === 'loading') {
    // DOM noch nicht fertig geladen
    document.addEventListener('DOMContentLoaded', initializeLeistungGrid);
  } else {
    // DOM bereits geladen
    initializeLeistungGrid();
  }
}

// Zusätzliche Sicherheit: Verzögerter Start falls andere Scripte das DOM ändern
function initWithDelay() {
  setTimeout(initializeLeistungGrid, 100);
}

// Hauptinitialisierung
initGrid();

// Fallback für den Fall dass der erste Versuch fehlschlägt
setTimeout(() => {
  if (!document.querySelector('.Leistung_2026_grid-container')) {
    console.log('🔄 Retry: Grid-Initialisierung nach 500ms');
    initWithDelay();
  }
}, 500);

// Für manuelle Initialisierung verfügbar machen (z.B. für Contao-Events)
window.initLeistungGrid = initializeLeistungGrid;