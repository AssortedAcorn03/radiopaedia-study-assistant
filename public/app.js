const DEFAULT_CARDS = [
  {
    id: 1,
    system: 'Torax',
    modality: 'RX de Tórax',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Paciente joven con dolor torácico súbito y disnea. Ausencia de marcas vasculares periféricas y línea pleural visceral visible.',
    answer: 'Neumotórax',
    notes: 'Buscar desplazamiento mediastínico contralateral si es a tensión (emergencia médica).',
    enQuery: 'pneumothorax',
    url: 'https://radiopaedia.org/articles/pneumothorax',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  },
  {
    id: 2,
    system: 'Neuro',
    modality: 'TC de Cráneo sin contraste',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Colección extraaxial hiperdensa en forma de semiluna (cóncava) que cruza las líneas de sutura.',
    answer: 'Hematoma subdural agudo',
    notes: 'A diferencia del epidural (biconvexo/lenticular que no cruza suturas), el subdural cruza suturas pero respeta la hoz y el tentorio.',
    enQuery: 'subdural haemorrhage',
    url: 'https://radiopaedia.org/articles/subdural-haemorrhage',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  },
  {
    id: 3,
    system: 'Torax',
    modality: 'Angio-TC Pulmonar',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Defecto de llenado intraluminal central ("signo del polo de menta" en corte axial) en arteria pulmonar.',
    answer: 'Tromboembolismo pulmonar (TEP)',
    notes: 'Evaluar también dilatación del ventrículo derecho (ratio VD/VI > 1.0) como signo de sobrecarga.',
    enQuery: 'pulmonary embolism',
    url: 'https://radiopaedia.org/articles/pulmonary-embolism',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  },
  {
    id: 4,
    system: 'Abdomen',
    modality: 'TC de Abdomen y Pelvis',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Estructura tubular ciega en fosa ilíaca derecha > 6 mm, pared engrosada con realce y estriación de la grasa periapendicular.',
    answer: 'Apendicitis aguda',
    notes: 'La presencia de un apendicolito aumenta la probabilidad de perforación.',
    enQuery: 'appendicitis',
    url: 'https://radiopaedia.org/articles/appendicitis',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  },
  {
    id: 5,
    system: 'Torax',
    modality: 'Angio-TC de Aorta',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Flap intimal que separa una luz verdadera de una luz falsa desde la aorta ascendente.',
    answer: 'Disección aórtica Stanford tipo A',
    notes: 'Tipo A involucra aorta ascendente (quirúrgico urgente); Tipo B solo descendente.',
    enQuery: 'aortic dissection',
    url: 'https://radiopaedia.org/articles/aortic-dissection',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  },
  {
    id: 6,
    system: 'Musculoesqueletico',
    modality: 'RX de Muñeca',
    questionType: 'concept',
    typeLabel: 'Diagnóstico',
    question: 'Fractura de radio distal con angulación dorsal del fragmento distal ("deformidad en dorso de tenedor").',
    answer: 'Fractura de Colles',
    notes: 'Mecanismo típico: caída con mano en extensión (FOOSH).',
    enQuery: 'colles fracture',
    url: 'https://radiopaedia.org/articles/colles-fracture',
    mastered: false,
    fromNotes: false,
    showRpLinks: true
  }
];

const SAMPLE_NOTES = `Apuntes de Radiología Clínica

Colecistitis aguda: Inflamación aguda de la vesícula biliar. En ultrasonido (ecografía) se observa litiasis impactada en el cuello vesicular, engrosamiento parietal > 3 mm, líquido pericolecístico y signo de Murphy ecográfico positivo.

Hematoma epidural: Colección extraaxial hiperdensa de morfología biconvexa o lenticular en TC de cráneo sin contraste. No cruza líneas de sutura craneales pero puede cruzar la línea media. Asociado frecuentemente a fractura temporal y lesión de la arteria meníngea media.

Glioblastoma
- Tumor astrocítico primario más maligno y frecuente en adultos (OMS grado 4).
- En RM cerebral muestra masa heterogénea con realce en anillo grueso e irregular, necrosis central y abundante edema vasogénico perilesional.
- Puede cruzar el cuerpo calloso dando aspecto en alas de mariposa.

Vólvulo de sigmoides: Torsión del colon sigmoides sobre su mesenterio. En radiografía simple de abdomen muestra dilatación colónica marcada en grano de café que emerge desde la pelvis y ausencia de gas rectal.

Edema agudo de pulmón: En RX de tórax presenta cardiomegalia, redistribución vascular apical (cefalización de flujo), líneas B de Kerley y opacidades alveolares perihiliares bilaterales en alas de mariposa.

Osteosarcoma: Tumor óseo maligno primario frecuente en metáfisis de huesos largos (fémur distal, tibia proximal) en adolescentes. En radiografía muestra lesión mixta lítica-esclerótica, reacción perióstica en sol naciente y triángulo de Codman.`;

// Diccionario médico Español -> Inglés para búsqueda exacta en Radiopaedia
const MEDICAL_ES_TO_EN = {
  'neumotorax': 'pneumothorax',
  'neumotorax a tension': 'tension pneumothorax',
  'derrame pleural': 'pleural effusion',
  'tromboembolismo pulmonar': 'pulmonary embolism',
  'tep': 'pulmonary embolism',
  'edema agudo de pulmon': 'pulmonary oedema',
  'edema pulmonar': 'pulmonary oedema',
  'neumonia': 'pneumonia',
  'neumonia lobar': 'lobar pneumonia',
  'atelectasia': 'atelectasis',
  'diseccion aortica': 'aortic dissection',
  'aneurisma de aorta': 'aortic aneurysm',
  'aneurisma aortico': 'aortic aneurysm',
  'tuberculosis pulmonar': 'pulmonary tuberculosis',
  'cancer de pulmon': 'lung cancer',
  'hematoma subdural': 'subdural haemorrhage',
  'hematoma subdural agudo': 'acute subdural haemorrhage',
  'hematoma epidural': 'extradural haemorrhage',
  'hemorragia subaracnoidea': 'subarachnoid haemorrhage',
  'hsa': 'subarachnoid haemorrhage',
  'accidente cerebrovascular isquemico': 'ischaemic stroke',
  'acv isquemico': 'ischaemic stroke',
  'evc isquemico': 'ischaemic stroke',
  'infarto cerebral': 'ischaemic stroke',
  'glioblastoma': 'glioblastoma',
  'meningioma': 'meningioma',
  'esclerosis multiple': 'multiple sclerosis',
  'hidrocefalia': 'hydrocephalus',
  'neurocisticercosis': 'neurocysticercosis',
  'absceso cerebral': 'cerebral abscess',
  'apendicitis': 'appendicitis',
  'apendicitis aguda': 'acute appendicitis',
  'colecistitis': 'cholecystitis',
  'colecistitis aguda': 'acute cholecystitis',
  'colelitiasis': 'cholelithiasis',
  'coledocolitiasis': 'choledocholithiasis',
  'pancreatitis': 'pancreatitis',
  'pancreatitis aguda': 'acute pancreatitis',
  'pancreatitis cronica': 'chronic pancreatitis',
  'obstruccion intestinal': 'bowel obstruction',
  'oclusion intestinal': 'bowel obstruction',
  'volvulo de sigmoides': 'sigmoid volvulus',
  'volvulo sigmoideo': 'sigmoid volvulus',
  'volvulo cecal': 'caecal volvulus',
  'diverticulitis': 'diverticulitis',
  'diverticulitis aguda': 'acute diverticulitis',
  'intususcepcion': 'intussusception',
  'invaginacion intestinal': 'intussusception',
  'cirrosis hepatica': 'cirrhosis',
  'carcinoma hepatocelular': 'hepatocellular carcinoma',
  'absceso hepatico': 'hepatic abscess',
  'esteatosis hepatica': 'hepatic steatosis',
  'litiasis renal': 'urolithiasis',
  'nefrolitiasis': 'urolithiasis',
  'hidronefrosis': 'hydronephrosis',
  'pielonefritis': 'pyelonephritis',
  'torsion testicular': 'testicular torsion',
  'torsion ovarica': 'ovarian torsion',
  'embarazo ectopico': 'ectopic pregnancy',
  'fractura de colles': 'colles fracture',
  'fractura de smith': 'smith fracture',
  'fractura de escafoides': 'scaphoid fracture',
  'fractura de cadera': 'hip fracture',
  'fractura de femur': 'femoral fracture',
  'osteosarcoma': 'osteosarcoma',
  'sarcoma de ewing': 'ewing sarcoma',
  'condrosarcoma': 'chondrosarcoma',
  'osteomielitis': 'osteomyelitis',
  'artrosis': 'osteoarthritis',
  'osteartritis': 'osteoarthritis',
  'artritis reumatoide': 'rheumatoid arthritis',
  'espondilolistesis': 'spondylolisthesis',
  'hernia discal': 'disc herniation',
  'necrosis avascular': 'avascular necrosis',
  'signo de la silueta': 'silhouette sign',
  'signo del grano de cafe': 'coffee bean sign',
  'signo de rigler': 'rigler sign',
  'neumoperitoneo': 'pneumoperitoneum',
  'broncograma aereo': 'air bronchogram',
  'triangulo de codman': 'codman triangle'
};

const WORD_MAP_ES_EN = {
  'fractura': 'fracture',
  'luxacion': 'dislocation',
  'esguince': 'sprain',
  'quiste': 'cyst',
  'tumor': 'tumour',
  'masa': 'mass',
  'absceso': 'abscess',
  'estenosis': 'stenosis',
  'trombosis': 'thrombosis',
  'embolia': 'embolism',
  'infarto': 'infarction',
  'hemorragia': 'haemorrhage',
  'hematoma': 'haematoma',
  'aneurisma': 'aneurysm',
  'diseccion': 'dissection',
  'hernia': 'hernia',
  'rotura': 'rupture',
  'desgarro': 'tear',
  'sindrome': 'syndrome',
  'enfermedad': 'disease',
  'signo': 'sign',
  'agudo': 'acute',
  'aguda': 'acute',
  'cronico': 'chronic',
  'cronica': 'chronic',
  'pulmonar': 'pulmonary',
  'pleural': 'pleural',
  'cerebral': 'cerebral',
  'hepatico': 'hepatic',
  'hepatica': 'hepatic',
  'renal': 'renal',
  'esplenico': 'splenic',
  'biliar': 'biliary',
  'vesicular': 'gallbladder',
  'intestinal': 'bowel',
  'aortico': 'aortic',
  'aortica': 'aortic',
  'oseo': 'bone',
  'osea': 'bone',
  'radio': 'radius',
  'cubito': 'ulna',
  'humero': 'humerus',
  'femur': 'femur',
  'tibia': 'tibia',
  'perone': 'fibula',
  'clavicula': 'clavicle',
  'columna': 'spine',
  'cervical': 'cervical',
  'lumbar': 'lumbar',
  'toracico': 'thoracic',
  'toracica': 'thoracic',
  'craneo': 'skull',
  'rodilla': 'knee',
  'hombro': 'shoulder',
  'cadera': 'hip',
  'muneca': 'wrist',
  'tobillo': 'ankle'
};

const STOPWORDS_MODIFIERS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'en', 'con', 'por', 'para', 'tipo', 'stanford']);

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function translateToRadiopaediaQuery(term) {
  const norm = normalizeText(term)
    .replace(/\b(stanford\s+tipo\s+[ab]|oms\s+grado\s+\d+)\b/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim();

  if (MEDICAL_ES_TO_EN[norm]) return MEDICAL_ES_TO_EN[norm];

  for (const [es, en] of Object.entries(MEDICAL_ES_TO_EN)) {
    if (norm.includes(es) && es.length >= 6) return en;
  }

  const tokens = norm.split(' ').filter(w => w && !STOPWORDS_MODIFIERS.has(w));
  if (!tokens.length) return term.trim();

  const translated = tokens.map(w => {
    if (WORD_MAP_ES_EN[w]) return WORD_MAP_ES_EN[w];
    if (w.endsWith('itis') || w.endsWith('oma') || w.endsWith('osis')) return w;
    if (w.endsWith('ia')) return w.slice(0, -2) + 'y';
    return w;
  });

  const adjectives = ['acute', 'chronic', 'pulmonary', 'cerebral', 'hepatic', 'renal', 'biliary', 'splenic', 'aortic'];
  const adjPart = translated.filter(t => adjectives.includes(t));
  const nounPart = translated.filter(t => !adjectives.includes(t));
  return [...adjPart, ...nounPart].join(' ');
}

function toRadiopaediaSlug(enQuery) {
  return enQuery.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function detectSystemAndModality(text) {
  const norm = normalizeText(text);

  let system = 'Apuntes';
  const scores = {
    Torax: ['torax', 'pulmon', 'pleura', 'neumotorax', 'mediastino', 'aorta', 'bronqu', 'alveol', 'cardiomegalia', 'kerley', 'tep'],
    Neuro: ['craneo', 'cerebr', 'neuro', 'subdural', 'epidural', 'subaracnoid', 'mening', 'glial', 'glioblastoma', 'ventricul', 'cuerpo calloso', 'isquemico', 'encefalo'],
    Abdomen: ['abdomen', 'abdominal', 'vesicula', 'biliar', 'colecist', 'apendic', 'higado', 'hepat', 'pancrea', 'intestin', 'colon', 'sigmoid', 'volvulo', 'renal', 'rinon', 'peritoneo', 'murphy'],
    Musculoesqueletico: ['hueso', 'oseo', 'fractura', 'metafisis', 'epifisis', 'diafisis', 'femur', 'tibia', 'radio', 'escafoides', 'articulacion', 'periost', 'codman', 'osteosarcoma', 'columna', 'menisco', 'ligamento']
  };

  let bestScore = 0;
  for (const [sys, kws] of Object.entries(scores)) {
    const sc = kws.reduce((acc, kw) => acc + (norm.includes(kw) ? 1 : 0), 0);
    if (sc > bestScore) {
      bestScore = sc;
      system = sys;
    }
  }

  let modality = 'Apuntes';
  let rpModality = '';
  if (/\b(angio-?tc|angiotac)\b/.test(norm)) { modality = 'Angio-TC'; rpModality = 'CT'; }
  else if (/\b(tc|tac|tomografia)\b/.test(norm)) { modality = 'TC'; rpModality = 'CT'; }
  else if (/\b(rm|rmn|resonancia)\b/.test(norm)) { modality = 'RM'; rpModality = 'MRI'; }
  else if (/\b(ecografia|ultrasonido|usg|eco|doppler)\b/.test(norm)) { modality = 'Ultrasonido'; rpModality = 'US'; }
  else if (/\b(rx|radiografia|rayos x|placa simple)\b/.test(norm)) { modality = 'Radiografía (RX)'; rpModality = 'XR'; }

  return { system, modality, rpModality };
}

function maskAnswerInQuestion(text, answer) {
  const cleanAns = answer.replace(/\([^)]*\)/g, '').trim();
  if (!cleanAns || cleanAns.length < 3) return text;
  const escaped = cleanAns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let masked = text.replace(new RegExp(escaped, 'gi'), '[...]');

  const firstWord = cleanAns.split(/\s+/)[0];
  if (firstWord.length >= 6) {
    const rootRegex = new RegExp(firstWord.slice(0, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*', 'gi');
    masked = masked.replace(rootRegex, '[...]');
  }
  return masked;
}

// Extrae frases clave para preguntas de completar espacio (Cloze)
function extractClozeCandidatesFromSentence(sentence, topicName) {
  const results = [];
  const patterns = [
    // Signos, arterias, estructuras o patrones clásicos
    /\b(signo de [a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,2})/i,
    /\b(arteria [a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,2})/i,
    /\b(vena [a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,2})/i,
    /\b(nervio [a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,2})/i,
    /\b(tri[áa]ngulo de [a-záéíóúñ]+)/i,
    /\b(l[íi]neas?\s+[a-z]?\s*de\s+[a-záéíóúñ]+)/i,
    /\b(alas de mariposa|grano de caf[ée]|sol naciente|dorso de tenedor|polo de menta)/i,
    /\b(morfolog[íi]a\s+[a-záéíóúñ]+(?:\s+o\s+[a-záéíóúñ]+)?)/i,
    /\b(cuerpo calloso|fosa il[íi]aca derecha|cuello vesicular|aorta ascendente)/i,
    // Medidas y clasificaciones
    /([<>≥≤]\s*\d+(?:[.,]\d+)?\s*(?:mm|cm|ml|%|horas|d[íi]as))/i,
    /\b(OMS grado \d+|Stanford tipo [AB]|grado [I|V|X|\d]+)/i,
    // Modalidades de estudio mencionadas explícitamente
    /\b(TC de cr[áa]neo(?:\s+sin contraste)?|RM cerebral|RX de t[óo]rax|ultrasonido|radiograf[íi]a simple(?:\s+de abdomen)?|Angio-TC)/i
  ];

  for (const pat of patterns) {
    const m = sentence.match(pat);
    if (m && m[1]) {
      const target = m[1].trim();
      if (normalizeText(target) === normalizeText(topicName || '')) continue;
      const blanked = sentence.replace(m[1], '_______');
      results.push({ target, blanked });
    }
  }

  // Si no hubo patrón médico específico, buscar término relevante entre paréntesis o frase final sustantiva
  if (results.length === 0) {
    const parenMatch = sentence.match(/\(([^()]{4,35})\)/);
    if (parenMatch && parenMatch[1]) {
      const target = parenMatch[1].trim();
      if (normalizeText(target) !== normalizeText(topicName || '')) {
        results.push({ target, blanked: sentence.replace(parenMatch[0], '(_______)') });
      }
    }
  }

  return results;
}

function splitIntoSentences(text) {
  return text
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map(s => s.trim())
    .filter(s => s.length >= 22);
}

// Generador multi-formato con cantidad variable/configurable y búsqueda Radiopaedia opcional
function parseNotesToStudyMaterial(rawText, options = {}) {
  const { targetCount = 'auto', includeRadiopaedia = false } = options;

  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(l => l.trim());

  const blocks = [];
  const topicMap = new Map();

  function registerTopic(label, contextText) {
    const cleanLabel = label.replace(/^[-•*\d.)\s#]+/, '').replace(/[*_]/g, '').trim();
    if (cleanLabel.length < 3 || cleanLabel.length > 75) return;
    const key = normalizeText(cleanLabel);
    if (!key || topicMap.has(key)) return;
    const enQuery = translateToRadiopaediaQuery(cleanLabel);
    const { system, modality, rpModality } = detectSystemAndModality(cleanLabel + ' ' + contextText);
    topicMap.set(key, {
      title: cleanLabel,
      enQuery,
      slug: toRadiopaediaSlug(enQuery),
      system,
      modality,
      rpModality
    });
  }

  function pushBlock(concept, itemsArray) {
    const cleanConcept = concept.replace(/^[-•*\d.)\s#]+/, '').replace(/[*_`]/g, '').trim();
    if (cleanConcept.length < 3 || cleanConcept.length > 80) return;
    if (/^(introduccion|apuntes|resumen|conclusion|bibliografia|definicion|clinica|tratamiento|diagnostico|hallazgos|apuntes de.*)$/i.test(normalizeText(cleanConcept))) {
      return;
    }
    const cleanItems = itemsArray.map(s => s.replace(/\s+/g, ' ').trim()).filter(s => s.length >= 12);
    if (!cleanItems.length) return;
    blocks.push({ concept: cleanConcept, items: cleanItems, fullText: cleanItems.join(' ') });
    registerTopic(cleanConcept, cleanItems.join(' '));
  }

  // Pasada 1: Extraer bloques estructurados
  let currentHeading = null;
  let headingBullets = [];

  function flushHeadingBlock() {
    if (currentHeading && headingBullets.length > 0) {
      pushBlock(currentHeading, headingBullets);
    }
    currentHeading = null;
    headingBullets = [];
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) {
      flushHeadingBlock();
      continue;
    }

    const isBullet = /^[-•*]\s+/.test(line) || /^\d+[.)]\s+/.test(line);
    const kvMatch = !line.startsWith('-') && line.match(/^([^*:–—-]{3,70}?)\s*(?::|\s+[-–—]\s+)\s*(.{15,})$/);
    if (kvMatch) {
      flushHeadingBlock();
      const sentences = splitIntoSentences(kvMatch[2]);
      pushBlock(kvMatch[1], sentences.length ? sentences : [kvMatch[2]]);
      continue;
    }

    if (currentHeading && (isBullet || line.length > 40)) {
      headingBullets.push(line.replace(/^[-•*]\s+/, '').replace(/^\d+[.)]\s+/, ''));
      continue;
    }

    const cleanCandidate = line.replace(/^#+\s*/, '').replace(/[*_]/g, '').trim();
    if (!isBullet && cleanCandidate.length >= 3 && cleanCandidate.length <= 65 && !cleanCandidate.endsWith('.')) {
      flushHeadingBlock();
      currentHeading = cleanCandidate;
      continue;
    }

    flushHeadingBlock();
  }
  flushHeadingBlock();

  // Detectar términos de Radiopaedia adicionales en el texto si se activó la opción
  const normFull = normalizeText(rawText);
  for (const [esTerm, enTerm] of Object.entries(MEDICAL_ES_TO_EN)) {
    if (esTerm.length >= 5 && normFull.includes(esTerm)) {
      if (!topicMap.has(esTerm)) {
        const { system, modality, rpModality } = detectSystemAndModality(esTerm);
        topicMap.set(esTerm, {
          title: esTerm.charAt(0).toUpperCase() + esTerm.slice(1),
          enQuery: enTerm,
          slug: toRadiopaediaSlug(enTerm),
          system,
          modality,
          rpModality
        });
      }
    }
  }

  // Construir banco variado de preguntas candidatas por categorías (buckets)
  const buckets = {
    concept: [],
    detail: [],
    cloze: [],
    subcase: []
  };

  let seq = 1;
  function makeCardObj({ system, modality, rpModality, questionType, typeLabel, question, answer, notes, enQuery }) {
    return {
      id: Date.now() + (seq++),
      system,
      modality,
      rpModality,
      questionType,
      typeLabel,
      question,
      answer,
      notes,
      enQuery,
      url: `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles`,
      casesUrl: `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=cases${rpModality ? `&modality=${rpModality}` : ''}`,
      mastered: false,
      fromNotes: true,
      showRpLinks: Boolean(includeRadiopaedia)
    };
  }

  blocks.forEach(b => {
    const { system, modality, rpModality } = detectSystemAndModality(b.concept + ' ' + b.fullText);
    const enQuery = translateToRadiopaediaQuery(b.concept);
    const maskedFull = maskAnswerInQuestion(b.fullText, b.concept);

    // 1) Pregunta de identificación de concepto/diagnóstico principal
    buckets.concept.push(makeCardObj({
      system, modality, rpModality,
      questionType: 'concept',
      typeLabel: 'Identificar tema',
      question: `Según tus apuntes, ¿qué concepto o diagnóstico corresponde a estos hallazgos?\n"${maskedFull}"`,
      answer: b.concept,
      notes: b.fullText,
      enQuery
    }));

    // Desglosar en oraciones / puntos individuales
    const subSentences = [];
    b.items.forEach(it => {
      const sp = splitIntoSentences(it);
      if (sp.length) subSentences.push(...sp);
      else if (it.length >= 20) subSentences.push(it);
    });

    // 2) Pregunta inversa: ¿Qué característica o hallazgo pertenece a [Concepto]?
    if (subSentences.length > 0) {
      // Elegir la oración más informativa (preferiblemente con datos técnicos o > 35 chars)
      const sortedByInfo = [...subSentences].sort((a, c) => c.length - a.length);
      const bestDetail = maskAnswerInQuestion(sortedByInfo[0], b.concept).replace(/^[:-\s]+/, '');
      if (bestDetail.length >= 22 && bestDetail.length <= 210) {
        buckets.detail.push(makeCardObj({
          system, modality, rpModality,
          questionType: 'detail',
          typeLabel: 'Hallazgo clave',
          question: `Según tus apuntes, ¿cuál de las siguientes características o hallazgos corresponde a "${b.concept}"?`,
          answer: bestDetail,
          notes: `${b.concept}: ${b.fullText}`,
          enQuery
        }));
      }
    }

    // 3) Preguntas de completar dato puntual (Cloze)
    subSentences.forEach(sent => {
      const clozes = extractClozeCandidatesFromSentence(sent, b.concept);
      clozes.forEach(cl => {
        buckets.cloze.push(makeCardObj({
          system, modality, rpModality,
          questionType: 'cloze',
          typeLabel: 'Dato puntual',
          question: `Completa el dato clave sobre ${b.concept}:\n"${cl.blanked}"`,
          answer: cl.target,
          notes: `${b.concept}: ${sent}`,
          enQuery
        }));
      });
    });

    // 4) Preguntas por viñeta / oración específica cuando el bloque tiene varios puntos
    if (subSentences.length >= 2) {
      subSentences.slice(1).forEach(sent => {
        const maskedSub = maskAnswerInQuestion(sent, b.concept);
        if (maskedSub.length >= 28) {
          buckets.subcase.push(makeCardObj({
            system, modality, rpModality,
            questionType: 'concept',
            typeLabel: 'Caso puntual',
            question: `¿En cuál tema de tus apuntes se describe específicamente este punto?\n"${maskedSub}"`,
            answer: b.concept,
            notes: b.fullText,
            enQuery
          }));
        }
      });
    }
  });

  // Fallback para apuntes en prosa libre sin encabezados ni dos puntos
  if (blocks.length === 0) {
    const proseSentences = splitIntoSentences(rawText);
    proseSentences.forEach(sent => {
      const { system, modality, rpModality } = detectSystemAndModality(sent);
      const normSent = normalizeText(sent);

      // Intentar sujeto de definición ("El X es / presenta / muestra...")
      const defMatch = sent.match(/^(?:El|La|Los|Las|Un|Una)?\s*([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[a-záéíóúñ]+){0,3})\s+(?:es|se define como|se caracteriza por|presenta|muestra|consiste en)\s+(.{18,})/i);
      if (defMatch) {
        const subj = defMatch[1].trim();
        const enQ = translateToRadiopaediaQuery(subj);
        buckets.concept.push(makeCardObj({
          system, modality, rpModality,
          questionType: 'concept',
          typeLabel: 'Concepto',
          question: `Según tus apuntes, ¿a qué término se refiere: "${maskAnswerInQuestion(sent, subj)}"?`,
          answer: subj,
          notes: sent,
          enQuery: enQ
        }));
      } else {
        // Buscar si menciona alguna patología del diccionario
        for (const esTerm of Object.keys(MEDICAL_ES_TO_EN)) {
          if (esTerm.length >= 5 && normSent.includes(esTerm)) {
            const title = esTerm.charAt(0).toUpperCase() + esTerm.slice(1);
            buckets.concept.push(makeCardObj({
              system, modality, rpModality,
              questionType: 'concept',
              typeLabel: 'Identificar tema',
              question: `Según tus apuntes, ¿qué patología describe este enunciado?\n"${maskAnswerInQuestion(sent, title)}"`,
              answer: title,
              notes: sent,
              enQuery: MEDICAL_ES_TO_EN[esTerm]
            }));
            break;
          }
        }
      }

      // Clozes de la oración libre
      const clozes = extractClozeCandidatesFromSentence(sent, '');
      clozes.forEach(cl => {
        buckets.cloze.push(makeCardObj({
          system, modality, rpModality,
          questionType: 'cloze',
          typeLabel: 'Dato puntual',
          question: `Completa el enunciado de tus apuntes:\n"${cl.blanked}"`,
          answer: cl.target,
          notes: sent,
          enQuery: translateToRadiopaediaQuery(cl.target)
        }));
      });
    });
  }

  // Mezclar ligeramente cada bucket para que "🔄 Variar preguntas" ofrezca combinaciones frescas
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
  const bConcept = shuffle(buckets.concept);
  const bDetail = shuffle(buckets.detail);
  const bCloze = shuffle(buckets.cloze);
  const bSubcase = shuffle(buckets.subcase);

  const totalAvailable = bConcept.length + bDetail.length + bCloze.length + bSubcase.length;

  let desiredCount;
  if (targetCount === 'auto') {
    // Número variado dinámico según riqueza del texto (entre ~65% y 90% del banco variado, mínimo todos los conceptos base)
    const minBase = Math.max(bConcept.length, 4);
    const ratio = 0.65 + Math.random() * 0.25;
    desiredCount = Math.min(totalAvailable, Math.max(minBase, Math.round(totalAvailable * ratio)));
  } else {
    desiredCount = Math.max(1, parseInt(targetCount, 10) || 10);
  }

  // Intercalar (round-robin) entre los 4 tipos de preguntas para garantizar variedad máxima
  const selected = [];
  const usedQuestions = new Set();
  const queues = [bConcept, bDetail, bCloze, bSubcase];

  let keepGoing = true;
  while (selected.length < desiredCount && keepGoing) {
    keepGoing = false;
    for (const q of queues) {
      if (q.length > 0 && selected.length < desiredCount) {
        const candidate = q.shift();
        const sig = normalizeText(candidate.question);
        if (!usedQuestions.has(sig)) {
          usedQuestions.add(sig);
          selected.push(candidate);
        }
        keepGoing = true;
      }
    }
  }

  return {
    cards: selected,
    totalPossible: totalAvailable,
    topics: Array.from(topicMap.values())
  };
}

// ==================== ESTADO GLOBAL ====================
let cards = JSON.parse(localStorage.getItem('rp_cards') || 'null') || DEFAULT_CARDS;
let savedTopics = JSON.parse(localStorage.getItem('rp_notes_topics') || '[]');
let pendingGeneratedCards = [];
let latestDetectedTopics = [];
let currentIdx = 0;
let quizScore = { correct: 0, total: 0 };
let currentQuizCard = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add('hidden'), 3400);
}

function saveCards() {
  localStorage.setItem('rp_cards', JSON.stringify(cards));
  updateStats();
}

function updateStats() {
  document.getElementById('stat-total').textContent = cards.length;
  document.getElementById('stat-mastered').textContent = cards.filter(c => c.mastered).length;
  const hasNotesCards = cards.some(c => c.fromNotes);
  document.getElementById('btn-clear-notes-cards').classList.toggle('hidden', !hasNotesCards);
}

function switchTab(tabName) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabName}`));
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// ==================== FLASHCARDS ====================
function getFilteredCards() {
  const sys = document.getElementById('filter-system').value;
  if (sys === 'all') return cards;
  if (sys === 'notes') return cards.filter(c => c.fromNotes);
  return cards.filter(c => c.system === sys);
}

function renderCard() {
  const list = getFilteredCards();
  const fc = document.getElementById('flashcard');
  const counter = document.getElementById('card-counter');
  fc.classList.remove('flipped');

  if (!list.length) {
    counter.textContent = '0 tarjetas en este filtro';
    document.getElementById('card-system').textContent = 'Vacío';
    document.getElementById('card-modality').textContent = '-';
    document.getElementById('card-notes-badge').classList.add('hidden');
    document.getElementById('card-question').textContent = 'No hay tarjetas aquí todavía. Ve a "📄 Subir Apuntes" para generar preguntas desde tus archivos.';
    document.getElementById('card-answer').textContent = '-';
    document.getElementById('card-notes').textContent = '';
    return;
  }

  if (currentIdx >= list.length) currentIdx = 0;
  const c = list[currentIdx];
  counter.textContent = `Tarjeta ${currentIdx + 1} de ${list.length}`;
  document.getElementById('card-system').textContent = c.system;
  document.getElementById('card-modality').textContent = c.typeLabel || c.modality;
  document.getElementById('card-notes-badge').classList.toggle('hidden', !c.fromNotes);
  document.getElementById('card-question').textContent = c.question;
  document.getElementById('card-answer').textContent = c.answer;
  document.getElementById('card-notes').textContent = c.notes || '';

  const linksRow = document.querySelector('#flashcard .card-links-row');
  const shouldShowRp = c.showRpLinks !== false;
  linksRow.classList.toggle('hidden', !shouldShowRp);

  if (shouldShowRp) {
    const qEn = c.enQuery || translateToRadiopaediaQuery(c.answer);
    document.getElementById('card-link').href = c.url || `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=articles`;
    document.getElementById('card-cases-link').href = c.casesUrl || `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=cases`;
  }
}

document.getElementById('flashcard').addEventListener('click', (e) => {
  if (e.target.tagName === 'A') return;
  document.getElementById('flashcard').classList.toggle('flipped');
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && document.getElementById('tab-flashcards').classList.contains('active') && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById('flashcard').classList.toggle('flipped');
  }
});

document.querySelectorAll('.rating-bar button').forEach(btn => {
  btn.addEventListener('click', () => {
    const list = getFilteredCards();
    if (!list.length) return;
    const card = list[currentIdx];
    card.mastered = btn.dataset.rate === 'easy';
    saveCards();
    currentIdx = (currentIdx + 1) % list.length;
    renderCard();
  });
});

document.getElementById('filter-system').addEventListener('change', () => {
  currentIdx = 0;
  renderCard();
});

// ==================== SUBIR APUNTES (PDF / DOCX / TXT) ====================
const dropzone = document.getElementById('upload-dropzone');
const fileInput = document.getElementById('notes-file-input');
const notesTextarea = document.getElementById('notes-textarea');
const fileStatus = document.getElementById('file-upload-status');
const countSelect = document.getElementById('notes-question-count');
const customCountInput = document.getElementById('notes-custom-count');
const optRadiopaedia = document.getElementById('opt-search-radiopaedia');

countSelect.addEventListener('change', () => {
  customCountInput.classList.toggle('hidden', countSelect.value !== 'custom');
});

// Si el usuario activa/desactiva el checkbox de Radiopaedia después de haber generado preguntas, actualizar vista al instante
optRadiopaedia.addEventListener('change', () => {
  const includeRp = optRadiopaedia.checked;
  pendingGeneratedCards.forEach(c => { c.showRpLinks = includeRp; });
  if (!document.getElementById('notes-results-area').classList.contains('hidden')) {
    renderGeneratedPreview(latestDetectedTopics, pendingGeneratedCards, includeRp);
  }
});

function getSelectedTargetCount() {
  if (countSelect.value === 'custom') {
    return Math.max(1, parseInt(customCountInput.value, 10) || 10);
  }
  return countSelect.value;
}

function updateCharCount() {
  document.getElementById('notes-char-count').textContent = `${notesTextarea.value.length} caracteres`;
}
notesTextarea.addEventListener('input', updateCharCount);

dropzone.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  if (e.dataTransfer.files.length) handleUploadedFile(e.dataTransfer.files[0]);
});
fileInput.addEventListener('change', () => {
  if (fileInput.files.length) handleUploadedFile(fileInput.files[0]);
});

async function extractPdfText(file) {
  if (!window.pdfjsLib) throw new Error('Cargando lector de PDF, intenta de nuevo en un segundo.');
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    fullText += strings.join(' ') + '\n\n';
  }
  return fullText;
}

async function extractDocxText(file) {
  if (!window.mammoth) throw new Error('Cargando lector de Word (.docx), intenta de nuevo en un segundo.');
  const arrayBuffer = await file.arrayBuffer();
  const result = await window.mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

async function handleUploadedFile(file) {
  fileStatus.textContent = `Leyendo ${file.name}...`;
  try {
    const ext = file.name.split('.').pop().toLowerCase();
    let extracted = '';
    if (ext === 'pdf') {
      extracted = await extractPdfText(file);
    } else if (ext === 'docx') {
      extracted = await extractDocxText(file);
    } else {
      extracted = await file.text();
    }
    notesTextarea.value = extracted.trim();
    updateCharCount();
    fileStatus.textContent = `✅ ${file.name} cargado`;
    processNotesNow();
  } catch (err) {
    fileStatus.textContent = `⚠️ Error al leer archivo`;
    showToast(err.message || 'No se pudo leer el archivo.');
  }
}

document.getElementById('btn-sample-notes').addEventListener('click', () => {
  notesTextarea.value = SAMPLE_NOTES;
  fileStatus.textContent = '📄 Apuntes de ejemplo cargados';
  updateCharCount();
  processNotesNow();
});

document.getElementById('btn-clear-textarea').addEventListener('click', () => {
  notesTextarea.value = '';
  fileStatus.textContent = 'Ningún archivo seleccionado';
  updateCharCount();
  document.getElementById('notes-results-area').classList.add('hidden');
  document.getElementById('btn-regenerate-notes').classList.add('hidden');
});

document.getElementById('btn-clear-notes-cards').addEventListener('click', () => {
  cards = cards.filter(c => !c.fromNotes);
  saveCards();
  currentIdx = 0;
  renderCard();
  loadQuiz();
  showToast('Tarjetas de apuntes eliminadas.');
});

function renderNotesTopicsInExplorer() {
  const bar = document.getElementById('notes-topics-bar');
  const wrap = document.getElementById('notes-Topic-chips');
  if (!savedTopics.length) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'flex';
  wrap.innerHTML = '';
  savedTopics.slice(0, 12).forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'chip notes-chip';
    btn.textContent = t.title;
    btn.addEventListener('click', () => {
      document.getElementById('search-input').value = t.title;
      runSearch(t.title);
    });
    wrap.appendChild(btn);
  });
}

function renderGeneratedPreview(topics, genCards, includeRp) {
  const resultsArea = document.getElementById('notes-results-area');
  const rpSection = document.getElementById('notes-rp-section');
  resultsArea.classList.remove('hidden');

  // Mostrar u ocultar sección de Radiopaedia según la opción elegida
  rpSection.classList.toggle('hidden', !includeRp);

  if (includeRp) {
    const topicsContainer = document.getElementById('notes-rp-topics');
    topicsContainer.innerHTML = '';
    if (!topics.length) {
      topicsContainer.innerHTML = `<div class="muted small">No se detectaron términos médicos específicos para Radiopaedia en este texto.</div>`;
    } else {
      topics.forEach(t => {
        const modParam = t.rpModality ? `&modality=${t.rpModality}` : '';
        const casesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(t.enQuery)}&scope=cases${modParam}`;
        const articlesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(t.enQuery)}&scope=articles`;
        const directUrl = `https://radiopaedia.org/articles/${t.slug}`;

        const div = document.createElement('div');
        div.className = 'rp-topic-card';
        div.innerHTML = `
          <div class="rp-topic-header">
            <div>
              <h4>${t.title}</h4>
              <span class="rp-en-term">Radiopaedia: <em>${t.enQuery}</em></span>
            </div>
            <span class="badge">${t.system}</span>
          </div>
          <div class="rp-topic-links">
            <a class="btn primary sm" href="${casesUrl}" target="_blank" rel="noopener">🩻 Ver Casos</a>
            <a class="btn secondary sm" href="${articlesUrl}" target="_blank" rel="noopener">📘 Artículos</a>
            <a class="btn secondary sm" href="${directUrl}" target="_blank" rel="noopener" title="Abrir artículo directo">⚡ Directo ↗</a>
          </div>
        `;
        topicsContainer.appendChild(div);
      });
    }
  }

  // Renderizar preguntas generadas
  const listEl = document.getElementById('generated-cards-list');
  document.getElementById('gen-count').textContent = genCards.length;
  listEl.innerHTML = '';

  if (!genCards.length) {
    listEl.innerHTML = `<div class="empty-state">Escribe tus apuntes con párrafos más detallados, títulos con viñetas o formato <strong>Concepto: descripción</strong> para extraer preguntas.</div>`;
    return;
  }

  genCards.forEach((c, idx) => {
    const item = document.createElement('div');
    item.className = 'gen-card-item';
    item.innerHTML = `
      <div class="gen-card-body">
        <div class="card-meta" style="margin-bottom:4px;">
          <span class="badge">${c.system}</span>
          <span class="badge qtype-tag">${c.typeLabel || 'Pregunta'}</span>
          ${c.modality !== 'Apuntes' ? `<span class="badge modality">${c.modality}</span>` : ''}
        </div>
        <div class="gen-card-q">${c.question}</div>
        <div class="gen-card-a">✓ Respuesta: ${c.answer}</div>
      </div>
      <button class="btn danger-outline sm" data-remove="${idx}" title="Descartar esta pregunta">✕</button>
    `;
    item.querySelector('[data-remove]').addEventListener('click', () => {
      pendingGeneratedCards.splice(idx, 1);
      renderGeneratedPreview(latestDetectedTopics, pendingGeneratedCards, optRadiopaedia.checked);
    });
    listEl.appendChild(item);
  });
}

function processNotesNow() {
  const raw = notesTextarea.value.trim();
  if (!raw) {
    showToast('Primero sube un archivo o pega tus apuntes.');
    return;
  }

  const targetCount = getSelectedTargetCount();
  const includeRp = optRadiopaedia.checked;

  const { cards: genCards, totalPossible, topics } = parseNotesToStudyMaterial(raw, {
    targetCount,
    includeRadiopaedia: includeRp
  });

  pendingGeneratedCards = genCards;
  latestDetectedTopics = topics;

  if (includeRp && topics.length) {
    savedTopics = topics;
    localStorage.setItem('rp_notes_topics', JSON.stringify(savedTopics));
    renderNotesTopicsInExplorer();
  }

  document.getElementById('btn-regenerate-notes').classList.remove('hidden');
  renderGeneratedPreview(topics, pendingGeneratedCards, includeRp);

  if (targetCount !== 'auto' && genCards.length < parseInt(targetCount, 10)) {
    showToast(`Se extrajeron las ${genCards.length} preguntas distintas posibles de este texto.`);
  } else {
    showToast(`✨ ${genCards.length} preguntas variadas generadas${includeRp ? ` y ${topics.length} temas en Radiopaedia` : ''}.`);
  }
}

document.getElementById('btn-process-notes').addEventListener('click', processNotesNow);
document.getElementById('btn-regenerate-notes').addEventListener('click', processNotesNow);

function savePendingCardsToDeck() {
  if (!pendingGeneratedCards.length) {
    showToast('No hay preguntas pendientes para guardar.');
    return false;
  }
  const existingKeys = new Set(cards.map(c => normalizeText(c.answer + '|' + c.question)));
  let added = 0;
  pendingGeneratedCards.forEach(c => {
    const k = normalizeText(c.answer + '|' + c.question);
    if (!existingKeys.has(k)) {
      cards.push({ ...c });
      existingKeys.add(k);
      added++;
    }
  });
  saveCards();
  renderCard();
  showToast(added > 0 ? `✅ ${added} tarjetas agregadas a tu mazo.` : 'Estas preguntas ya están en tu mazo.');
  return true;
}

document.getElementById('btn-save-generated').addEventListener('click', () => {
  if (savePendingCardsToDeck()) {
    document.getElementById('filter-system').value = 'notes';
    currentIdx = 0;
    renderCard();
    switchTab('flashcards');
  }
});

document.getElementById('btn-quiz-from-notes').addEventListener('click', () => {
  savePendingCardsToDeck();
  const notesCount = cards.filter(c => c.fromNotes).length;
  if (!notesCount) {
    showToast('Genera al menos una pregunta de tus apuntes primero.');
    return;
  }
  document.getElementById('quiz-source-filter').value = 'notes';
  quizScore = { correct: 0, total: 0 };
  document.getElementById('quiz-score').textContent = '0 / 0';
  loadQuiz();
  switchTab('quiz');
});

// ==================== MODAL NUEVA TARJETA MANUAL ====================
const modal = document.getElementById('card-modal');
document.getElementById('btn-new-card').addEventListener('click', () => modal.classList.remove('hidden'));
document.getElementById('btn-cancel-card').addEventListener('click', () => modal.classList.add('hidden'));
document.getElementById('btn-save-card').addEventListener('click', () => {
  const q = document.getElementById('new-question').value.trim();
  const a = document.getElementById('new-answer').value.trim();
  if (!q || !a) return showToast('Completa al menos la pregunta y el diagnóstico.');

  const manualUrl = document.getElementById('new-url').value.trim();
  const enQuery = translateToRadiopaediaQuery(a);
  cards.push({
    id: Date.now(),
    system: document.getElementById('new-system').value,
    modality: document.getElementById('new-modality').value.trim() || 'Imagenología',
    questionType: 'concept',
    typeLabel: 'Manual',
    question: q,
    answer: a,
    notes: document.getElementById('new-notes').value.trim(),
    enQuery,
    url: manualUrl || `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles`,
    mastered: false,
    fromNotes: true,
    showRpLinks: Boolean(manualUrl)
  });
  saveCards();
  modal.classList.add('hidden');
  renderCard();
  showToast('Tarjeta guardada.');
});

// ==================== QUIZ ====================
function getQuizPool() {
  const filter = document.getElementById('quiz-source-filter').value;
  if (filter === 'all') return cards;
  if (filter === 'notes') return cards.filter(c => c.fromNotes);
  return cards.filter(c => c.system === filter);
}

const FALLBACK_CLOZE_DISTRACTORS = [
  'Signo de la silueta',
  'Arteria cerebral media',
  '> 10 mm',
  'TC con contraste intravenoso',
  'Broncograma aéreo',
  'Línea media cerebral'
];

function loadQuiz() {
  const pool = getQuizPool();
  const optContainer = document.getElementById('quiz-options');
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-rp-links').classList.add('hidden');
  document.getElementById('btn-next-quiz').classList.add('hidden');

  if (!pool.length) {
    document.getElementById('quiz-system').textContent = 'Sin tarjetas';
    document.getElementById('quiz-modality').textContent = '-';
    document.getElementById('quiz-notes-badge').classList.add('hidden');
    document.getElementById('quiz-question').textContent = 'No hay preguntas en este filtro aún. Sube tus apuntes en la pestaña "📄 Subir Apuntes" para generar preguntas.';
    optContainer.innerHTML = '';
    return;
  }

  currentQuizCard = pool[Math.floor(Math.random() * pool.length)];
  const qType = currentQuizCard.questionType || 'concept';

  // Priorizar distractores del mismo tipo de pregunta (concepto con concepto, detalle con detalle, dato con dato)
  const sameTypePool = pool.filter(c => (c.questionType || 'concept') === qType && normalizeText(c.answer) !== normalizeText(currentQuizCard.answer));
  const otherCardsSameType = cards.filter(c => (c.questionType || 'concept') === qType && normalizeText(c.answer) !== normalizeText(currentQuizCard.answer));

  let candidateTexts = [
    ...sameTypePool.map(c => c.answer).sort(() => 0.5 - Math.random()),
    ...otherCardsSameType.map(c => c.answer).sort(() => 0.5 - Math.random())
  ];

  // Respaldos coherentes si hay pocas tarjetas del mismo formato
  if (qType === 'detail') {
    const noteFallbacks = cards
      .filter(c => c.id !== currentQuizCard.id && c.notes)
      .map(c => maskAnswerInQuestion(splitIntoSentences(c.notes)[0] || c.notes, c.answer))
      .sort(() => 0.5 - Math.random());
    candidateTexts.push(...noteFallbacks);
  } else if (qType === 'cloze') {
    candidateTexts.push(...FALLBACK_CLOZE_DISTRACTORS.sort(() => 0.5 - Math.random()));
  } else {
    candidateTexts.push(...cards.map(c => c.answer).sort(() => 0.5 - Math.random()));
  }

  const optionStrings = [currentQuizCard.answer];
  const seenAnswers = new Set([normalizeText(currentQuizCard.answer)]);
  for (const txt of candidateTexts) {
    const normA = normalizeText(txt);
    if (normA && !seenAnswers.has(normA)) {
      optionStrings.push(txt);
      seenAnswers.add(normA);
    }
    if (optionStrings.length >= 4) break;
  }

  const shuffled = optionStrings.sort(() => 0.5 - Math.random());

  document.getElementById('quiz-system').textContent = currentQuizCard.system;
  document.getElementById('quiz-modality').textContent = currentQuizCard.typeLabel || currentQuizCard.modality;
  document.getElementById('quiz-notes-badge').classList.toggle('hidden', !currentQuizCard.fromNotes);
  document.getElementById('quiz-question').textContent = currentQuizCard.question;

  optContainer.innerHTML = '';
  shuffled.forEach(optText => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.textContent = optText;
    b.addEventListener('click', () => handleQuizAnswer(b, optText === currentQuizCard.answer));
    optContainer.appendChild(b);
  });
}

function handleQuizAnswer(btn, isCorrect) {
  document.querySelectorAll('.quiz-opt').forEach(b => {
    b.disabled = true;
    if (b.textContent === currentQuizCard.answer) b.classList.add('correct');
  });
  quizScore.total += 1;
  if (isCorrect) {
    quizScore.correct += 1;
    btn.classList.add('correct');
    document.getElementById('quiz-feedback').textContent = `✅ ¡Correcto! ${currentQuizCard.notes || ''}`;
  } else {
    btn.classList.add('wrong');
    document.getElementById('quiz-feedback').textContent = `❌ Respuesta correcta: ${currentQuizCard.answer}. ${currentQuizCard.notes || ''}`;
  }
  document.getElementById('quiz-score').textContent = `${quizScore.correct} / ${quizScore.total}`;

  if (currentQuizCard.showRpLinks !== false) {
    const qEn = currentQuizCard.enQuery || translateToRadiopaediaQuery(currentQuizCard.answer);
    document.getElementById('quiz-article-link').href = `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=articles`;
    document.getElementById('quiz-cases-link').href = `https://radiopaedia.org/search?q=${encodeURIComponent(qEn)}&scope=cases`;
    document.getElementById('quiz-rp-links').classList.remove('hidden');
  } else {
    document.getElementById('quiz-rp-links').classList.add('hidden');
  }

  document.getElementById('btn-next-quiz').classList.remove('hidden');
}

document.getElementById('btn-next-quiz').addEventListener('click', loadQuiz);
document.getElementById('quiz-source-filter').addEventListener('change', loadQuiz);

// ==================== EXPLORADOR RADIOPAEDIA ====================
function runSearch(query) {
  const rawQ = (query || document.getElementById('search-input').value).trim();
  if (!rawQ) return;

  const enQuery = translateToRadiopaediaQuery(rawQ);
  const slug = toRadiopaediaSlug(enQuery);
  const modality = document.getElementById('search-modality').value;
  const modParam = modality ? `&modality=${modality}` : '';

  const casesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=cases${modParam}`;
  const articlesUrl = `https://radiopaedia.org/search?q=${encodeURIComponent(enQuery)}&scope=articles${modParam}`;
  const directArticleUrl = `https://radiopaedia.org/articles/${slug}`;

  const container = document.getElementById('explorer-results');
  container.innerHTML = `
    <div class="result-card">
      <div>
        <h4>🔎 "${rawQ}" ${normalizeText(rawQ) !== normalizeText(enQuery) ? `<span class="muted small">→ traducido a <em>"${enQuery}"</em></span>` : ''}</h4>
        <p class="muted small" style="margin-top:4px;">Selecciona qué deseas revisar en Radiopaedia.org${modality ? ` (filtrado por ${modality})` : ''}:</p>
      </div>
      <div class="result-actions">
        <a class="btn primary" href="${casesUrl}" target="_blank" rel="noopener">🩻 Ver Casos Clínicos ↗</a>
        <a class="btn secondary" href="${articlesUrl}" target="_blank" rel="noopener">📘 Ver Artículos ↗</a>
        <a class="btn secondary" href="${directArticleUrl}" target="_blank" rel="noopener">⚡ Artículo Directo ↗</a>
      </div>
    </div>
  `;
}

document.getElementById('btn-search').addEventListener('click', () => runSearch());
document.getElementById('search-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') runSearch();
});
document.querySelectorAll('.chip[data-q]').forEach(ch => {
  ch.addEventListener('click', () => {
    document.getElementById('search-input').value = ch.dataset.q;
    runSearch(ch.dataset.q);
  });
});

// ==================== OAUTH STATUS & EXCHANGE ====================
async function refreshStatus() {
  const pill = document.getElementById('api-status-pill');
  const dot = pill.querySelector('.dot');
  const txt = document.getElementById('api-status-text');
  const stateEl = document.getElementById('oauth-state');
  const clientIdEl = document.getElementById('oauth-client-id');

  try {
    const res = await fetch('./api/status');
    if (!res.ok) throw new Error('static_host');
    const data = await res.json();
    clientIdEl.textContent = data.clientId || 'No configurado en entorno';

    if (data.connected) {
      dot.className = 'dot online';
      txt.textContent = 'OAuth conectado';
      stateEl.textContent = 'Conectado (Bearer Token activo)';
      stateEl.style.color = '#22c55e';
    } else {
      dot.className = 'dot offline';
      txt.textContent = 'Servidor local activo';
      stateEl.textContent = 'Servidor listo (sin token OAuth aún)';
      stateEl.style.color = '#f59e0b';
    }
  } catch (e) {
    dot.className = 'dot online';
    txt.textContent = 'Modo Web Público';
    clientIdEl.textContent = 'Modo estático público (sin Secret expuesto)';
    stateEl.textContent = 'Versión pública web activa (Flashcards, Apuntes, Quiz y Búsqueda listos)';
    stateEl.style.color = '#38bdf8';
  }
}

document.getElementById('btn-exchange-code').addEventListener('click', async () => {
  const code = document.getElementById('oauth-code-input').value.trim();
  const log = document.getElementById('oauth-log');
  log.textContent = 'Intercambiando código con Radiopaedia...';
  try {
    const res = await fetch('./api/oauth/exchange', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
    if (!res.ok && res.status === 404) {
      log.textContent = 'Nota: El intercambio OAuth requiere el servidor Node.js local (npm start) para proteger el Client Secret.';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Modo estático público activo.';
  }
});

document.getElementById('btn-refresh-token').addEventListener('click', async () => {
  const log = document.getElementById('oauth-log');
  log.textContent = 'Refrescando token...';
  try {
    const res = await fetch('./api/oauth/refresh', { method: 'POST' });
    if (!res.ok && res.status === 404) {
      log.textContent = 'Nota: Disponible al ejecutar con servidor Node.js local (npm start).';
      return;
    }
    const data = await res.json();
    log.textContent = JSON.stringify(data, null, 2);
    refreshStatus();
  } catch (err) {
    log.textContent = 'Modo estático público activo.';
  }
});

// Inicializar
updateStats();
renderCard();
loadQuiz();
renderNotesTopicsInExplorer();
refreshStatus();
