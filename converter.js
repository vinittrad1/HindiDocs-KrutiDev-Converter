const CONSONANTS = {
    क: 'd',
    ख: '[k',
    ग: 'x',
    घ: '?k',
    ङ: String.fromCharCode(179),
    च: 'p',
    छ: 'N',
    ज: 't',
    झ: 'Ök',
    ञ: String.fromCharCode(165),
    ट: 'V',
    ठ: 'B',
    ड: 'M',
    ढ: '<',
    ण: '.k',
    त: 'r',
    थ: 'Fk',
    द: 'n',
    ध: '/k',
    न: 'u',
    प: 'i',
    फ: 'Q',
    ब: 'c',
    भ: 'Hk',
    म: 'e',
    य: ';',
    र: 'j',
    ल: 'y',
    व: 'o',
    श: "'k",
    ष: '"k',
    स: 'l',
    ह: 'g',
    ड़: 'M+',
    ढ़: '<+',
    क़: 'd+',
    ख़: '[k+',
    ग़: 'x+',
    ज़: 't+',
    फ़: 'Q+',
    य़: ';+'
};
const HALF_CONSONANTS = {
    क: 'D',
    ख: '[',
    ग: 'X',
    घ: '?',
    च: 'P',
    ज: 'T',
    झ: 'Ö',
    ण: '.',
    त: 'R',
    थ: 'F',
    ध: 'è',
    न: 'U',
    प: 'I',
    फ: String.fromCharCode(182),
    ब: 'C',
    भ: 'H',
    म: 'E',
    य: String.fromCharCode(184),
    ल: 'Y',
    व: 'O',
    श: "'",
    ष: '"',
    स: 'L'
};
const INDEP_VOWELS = {
    अ: 'v',
    आ: 'vk',
    इ: 'b',
    ई: 'bZ',
    उ: 'm',
    ऊ: String.fromCharCode(197),
    ऋ: '_',
    ए: ',',
    ऐ: ',s',
    ओ: 'vks',
    औ: 'vkS',
    ऑ: 'vkW'
};
const MATRA_AFTER = {
    'ा': 'k',
    'ी': 'h',
    'ु': 'q',
    'ू': 'w',
    'ृ': '`',
    'े': 's',
    'ै': 'S',
    'ो': 'ks',
    'ौ': 'kS',
    'ॉ': 'kW',
    'ॅ': 'W',
    'ॆ': 's'
};
const SPECIAL_MAP = {
    त्र: '=',
    ज्ञ: 'K',
    श्र: 'J',
    क्ष: '{k',
    क्र: 'dz',
    प्र: 'iz',
    फ्र: 'Qz',
    द्ध: ')',
    द्द: 'n~n',
    द्य: '|',
    द्व: '}',
    द्र: 'nz',
    क्त: 'Dr',
    न्न: 'Uu',
    स्र: 'lz',
    त्त: 'Rr',
    ट्ट: 'V~V',
    ट्ठ: 'V~B',
    ड्ड: 'M~M',
    ड्ढ: 'M~<',
    ट्र: 'Vª',
    ड्र: 'Mª',
    हृ: 'g`',
    ह्म: 'g~e',
    ह्य: 'g~;',
    ह्न: 'g~u',
    रु: '#',
    रू: ':'
};
const SYMBOL_MAP = {
    '/': '@',
    ':': '%',
    '?': '\\',
    '(': String.fromCharCode(188),
    ')': String.fromCharCode(189),
    ';': '(',
    '।': 'A',
    '॥': 'AA',
    '‘': '^',
    '’': '*',
    '“': 'Þ',
    '”': 'ß',
    '–': '&',
    '—': '&'
};
const MARK_I = '\uE001';
const MARK_R = '\uE002';
const SAFE_SLASH = '\uE003';
const SAFE_HYPHEN = '\uE004';
const SAFE_DOT = '\uE005';
const SAFE_COLON = '\uE006';
const MARK_IR = '\uE007';
const MARK_IA = '\uE008';
const SAFE_LPAREN = '\uE010';
const SAFE_RPAREN = '\uE011';
const SAFE_COMMA = '\uE012';
const KD_CHAR_MAP = {
    v: 'अ',
    b: 'इ',
    m: 'उ',
    '\u00C5': 'ऊ',
    '\u00C3': 'ई',
    _: 'ऋ',
    ',': 'ए',
    d: 'क',
    '\u00A3': 'ख',
    x: 'ग',
    '\u00C4': 'घ',
    '\u00B3': 'ङ',
    p: 'च',
    N: 'छ',
    t: 'ज',
    '>': 'झ',
    '\u00A5': 'ञ',
    V: 'ट',
    B: 'ठ',
    M: 'ड',
    '<': 'ढ',
    r: 'त',
    n: 'द',
    u: 'न',
    i: 'प',
    Q: 'फ',
    c: 'ब',
    e: 'म',
    ';': 'य',
    j: 'र',
    y: 'ल',
    o: 'व',
    l: 'स',
    g: 'ह',
    D: 'क्',
    '[': 'ख्',
    X: 'ग्',
    '?': 'घ्',
    P: 'च्',
    '\u00D3': 'च्',
    '\u00EE': 'च्',
    T: 'ज्',
    '\u00D6': 'झ्',
    '\u00F7': 'झ्',
    '\u00B4': 'ञ्',
    '.': 'ण्',
    R: 'त्',
    F: 'थ्',
    '/': 'ध्',
    '\u00CB': 'ध्',
    '\u00E8': 'ध्',
    U: 'न्',
    I: 'प्',
    '\u00B6': 'फ्',
    C: 'ब्',
    H: 'भ्',
    '\u00D2': 'भ्',
    E: 'म्',
    '\u00B8': 'य्',
    Y: 'ल्',
    O: 'व्',
    "'": 'श्',
    '\u201C': 'श्',
    '\u201D': 'श्',
    '"': 'ष्',
    '\u2018': 'ष्',
    '\u2019': 'ष्',
    L: 'स्',
    '{': 'क्ष्',
    '\u00BA': 'ह्',
    '\u00AB': 'त्र्',
    '=': 'त्र',
    K: 'ज्ञ',
    J: 'श्र',
    '\u00D8': 'क्र',
    '\u00E7': 'प्र',
    '\u00C1': 'प्र',
    '\u00DD': 'फ्र',
    ')': 'द्ध',
    '\u02DC': 'द्ध',
    '\u00F6': 'द्ध',
    '\u00CC': 'द्द',
    '\u00ED': 'द्द',
    '|': 'द्य',
    '}': 'द्व',
    '\u00F0': 'द्व',
    '\u00E6': 'द्र',
    '\u00E4': 'क्त',
    '\u00E9': 'न्न',
    '\u00F3': 'स्र',
    '\u00D9': 'त्त्',
    '\u0178': 'त्त्',
    '\u00CE': 'ट्ट',
    '\u00EB': 'ट्ट',
    '\u00CD': 'ट्ठ',
    '\u00EA': 'ट्ठ',
    '\u00CF': 'ड्ड',
    '\u00EC': 'ड्ड',
    '\u00D4': 'ड्ढ',
    '\u00EF': 'ड्ढ',
    '\u00E2': 'हृ',
    '\u00E3': 'ह्म',
    '\u00E1': 'ह्य',
    '\u00E0': 'ह्न',
    '\u00D1': 'कृ',
    '\u2014': 'कृ',
    '\u2013': 'दृ',
    '\u00F4': 'क्क',
    '\u00F9': 'द्म',
    '#': 'रु',
    ':': 'रू',
    k: 'ा',
    h: 'ी',
    q: 'ु',
    w: 'ू',
    '`': 'ृ',
    s: 'े',
    S: 'ै',
    '\u00A8': 'ो',
    '\u00AE': 'ो',
    '\u00A9': 'ौ',
    '\u0082': 'ॉ',
    '\u201A': 'ॉ',
    W: 'ॅ',
    a: 'ं',
    '\u00A1': 'ँ',
    '%': 'ः',
    '~': '्',
    '+': '\u093C',
    z: '्र',
    '\u00AA': '्र',
    '\u00DC': '्र',
    f: MARK_I,
    Z: MARK_R,
    '\u00C6': MARK_IR,
    '\u00C9': MARK_IR,
    '\u00C7': MARK_IA,
    '\u00C8': 'ीं',
    '\u00CA': 'ी' + MARK_R,
    '\u00B1': MARK_R + 'ं',
    '\u0192': '१',
    '\u201E': '२',
    '\u2026': '३',
    '\u2020': '४',
    '\u2021': '५',
    '\u02C6': '६',
    '\u2030': '७',
    '\u0160': '८',
    '\u2039': '९',
    '\u0152': '०',
    ']': ',',
    A: '।',
    '@': '/',
    '\\': '?',
    '\u00BC': '(',
    '\u00BD': ')',
    '\u00BE': '=',
    '\u00BF': '{',
    '\u00F8': '{',
    '\u00C0': '}',
    '\u00BB': '÷',
    '\u00DB': '•',
    '\u00B0': '॰',
    '\u00E5': '॰',
    '\u00F1': '॰',
    '(': ';',
    '-': '.',
    '&': '-',
    '^': '‘',
    '*': '’',
    '\u00DE': '“',
    '\u00DF': '”',
    '\u00B7': 'ऽ'
};
const SANSKRIT_VISARGA_WORDS = {
    'निःशुल्क': 1,
    'निःसन्देह': 1,
    'निःसंकोच': 1,
    'निःस्वार्थ': 1,
    'निःसन्तान': 1,
    'निःशेष': 1,
    'निःश्वास': 1,
    'निःसहाय': 1,
    'निःस्पृह': 1,
    'दुःख': 1,
    'दुःखद': 1,
    'दुःखी': 1,
    'दुःसाहस': 1,
    'दुःशासन': 1,
    'दुःशील': 1,
    'दुःसह': 1,
    'प्रायः': 1,
    'अतः': 1,
    'फलतः': 1,
    'पुनः': 1,
    'स्वतः': 1,
    'मूलतः': 1,
    'अन्तः': 1,
    'अन्तःकरण': 1,
    'अन्तःपुर': 1,
    'तपः': 1,
    'मनः': 1,
    'मनःस्थिति': 1,
    'यशः': 1,
    'तेजः': 1,
    'रजः': 1,
    'तमः': 1,
    'नमः': 1,
    'भुवः': 1,
    'स्वः': 1,
    'अक्षरशः': 1,
    'क्रमशः': 1,
    'शतशः': 1,
    'साधारणतः': 1,
    'विशेषतः': 1,
    'मुख्यतः': 1,
    'सम्भवतः': 1,
    'संभवतः': 1,
    'सामान्यतः': 1,
    'पूर्णतः': 1,
    'अंशतः': 1,
    'तत्त्वतः': 1,
    'तत्वतः': 1,
    'वस्तुतः': 1,
    'सिद्धान्ततः': 1,
    'प्रातः': 1,
    'पत्रांकः': 1,
    'अन्ततः': 1,
    'अंततः': 1
};
const VALID_RU_END_WORDS = {
    'गुरू': 1,
    'शुरू': 1,
    'डमरू': 1,
    'कंगारू': 1,
    'घुंघरू': 1,
    'घुँघरू': 1,
    'नेहरू': 1,
    'तरू': 1,
    'अमरू': 1,
    'मंजरू': 1
};
const ENG_IN_UNI_REGEX = /(\([A-Za-z0-9\s\-/.,&:;+_=|%]+?\)|https?:\/\/[^\s)\]>]+|www\.[^\s)\]>]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|[A-Za-z]:\\[^\s]+|\b(?:[0-9]+-[A-Za-z]{2,}|[A-Za-z]{2,}-[0-9]+)(?:\s*&\s*[0-9]+)?|\b[A-Za-z][A-Za-z0-9&\-./\\]*[A-Za-z0-9]:?(?!\w)|\b[A-Za-z]:?(?!\w)|\s\|\s)/g;
function isDevanagariConsonant(ch) {
    if (!ch) return false;
    const code = ch.charCodeAt(0);
    return code >= 0x0915 && code <= 0x0939 || code >= 0x0958 && code <= 0x095f;
}
function isDevanagariMatra(ch) {
    if (!ch) return false;
    const code = ch.charCodeAt(0);
    return code >= 0x093e && code <= 0x094c;
}
function convertNonAlphaPunctuationToKrutiDev(input) {
    if (!input) return '';
    let text = String(input).replace(/[\u200C\u200D\uFEFF]/g, '').replace(/_+/g, (m)=>' '.repeat(Math.min(m.length, 16))).replace(/,/g, ']');
    for (const k of Object.keys(SYMBOL_MAP)){
        text = text.split(k).join(SYMBOL_MAP[k]);
    }
    text = text.replace(/-/g, '&');
    text = text.replace(/\./g, '-');
    return text;
}
function coreUnicodeToKrutiDev(input) {
    if (!input) return '';
    let text = String(input).replace(/[\u200C\u200D\uFEFF]/g, '').replace(/_+/g, (m)=>' '.repeat(Math.min(m.length, 16))).replace(/\u0958/g, 'क\u093C').replace(/\u0959/g, 'ख\u093C').replace(/\u095A/g, 'ग\u093C').replace(/\u095B/g, 'ज\u093C').replace(/\u095C/g, 'ड\u093C').replace(/\u095D/g, 'ढ\u093C').replace(/\u095E/g, 'फ\u093C').replace(/\u095F/g, 'य\u093C').replace(/॰/g, 'ñ');
    const KD_COMMA = ']';
    text = text.replace(/,/g, KD_COMMA);
    for (const k of Object.keys(SYMBOL_MAP)){
        text = text.split(k).join(SYMBOL_MAP[k]);
    }
    text = text.replace(/-/g, '&');
    text = text.replace(/[०-९]/g, (m)=>'Œƒ„…†‡ˆ‰Š‹'[m.charCodeAt(0) - 0x966]);
    text = text.replace(/नहीं/g, 'ugha').replace(/हैं/g, 'gSa').replace(/मैं/g, 'eSa').replace(/क्या/g, 'D;k');
    const chars = Array.from(text);
    const n = chars.length;
    let out = '';
    let i = 0;
    const Halant = '्';
    const MatraI = 'ि';
    const Anusvara = 'ं';
    const Chandrabindu = 'ँ';
    const Visarga = 'ः';
    const Nukta = '\u093C';
    function processCluster(startIdx, hasReph) {
        let clusterKD = '';
        let j = startIdx;
        let complete = false;
        while(j + 2 < n && chars[j + 1] === Halant && CONSONANTS[chars[j]] && CONSONANTS[chars[j + 2]]){
            const spKey = chars[j] + Halant + chars[j + 2];
            if (SPECIAL_MAP[spKey]) {
                if (j + 4 < n && chars[j + 3] === Halant && CONSONANTS[chars[j + 4]]) {
                    clusterKD += HALF_CONSONANTS[chars[j]] || CONSONANTS[chars[j]] + '~';
                    j += 2;
                    continue;
                }
                clusterKD += SPECIAL_MAP[spKey];
                j += 3;
                complete = true;
                break;
            }
            if (chars[j + 2] === 'र' && chars[j + 3] !== Halant) {
                clusterKD += CONSONANTS[chars[j]] + 'z';
                j += 3;
                complete = true;
                break;
            }
            clusterKD += HALF_CONSONANTS[chars[j]] || CONSONANTS[chars[j]] + '~';
            j += 2;
        }
        let isMatraI = false;
        let matraKD = '';
        if (!complete) {
            const finalCh = chars[j];
            const nextCh = j + 1 < n ? chars[j + 1] : '';
            if (nextCh && SPECIAL_MAP[finalCh + nextCh]) {
                clusterKD += SPECIAL_MAP[finalCh + nextCh];
                j += 2;
            } else {
                clusterKD += CONSONANTS[finalCh] || finalCh;
                j += 1;
            }
        }
        if (j < n && chars[j] === Nukta) {
            clusterKD += '+';
            j++;
        }
        if (j < n) {
            if (chars[j] === MatraI) {
                isMatraI = true;
                j++;
            } else if (MATRA_AFTER[chars[j]]) {
                matraKD = MATRA_AFTER[chars[j]];
                j++;
            } else if (chars[j] === Halant) {
                matraKD = '~';
                j++;
            }
        }
        let nasaKD = '';
        while(j < n && (chars[j] === Anusvara || chars[j] === Chandrabindu || chars[j] === Visarga)){
            if (chars[j] === Anusvara) nasaKD += 'a';
            else if (chars[j] === Chandrabindu) nasaKD += String.fromCharCode(161);
            else if (chars[j] === Visarga) nasaKD += '%';
            j++;
        }
        const rephStr = hasReph ? 'Z' : '';
        return {
            text: (isMatraI ? 'f' : '') + clusterKD + matraKD + rephStr + nasaKD,
            nextIndex: j
        };
    }
    while(i < n){
        const ch = chars[i];
        if (ch === KD_COMMA) {
            out += KD_COMMA;
            i++;
            continue;
        }
        if (ch.charCodeAt(0) < 128) {
            out += ch === '.' ? '-' : ch;
            i++;
            continue;
        }
        if (ch === 'र' && i + 2 < n && chars[i + 1] === Halant && CONSONANTS[chars[i + 2]]) {
            const sub = processCluster(i + 2, true);
            out += sub.text;
            i = sub.nextIndex;
            continue;
        }
        if (CONSONANTS[ch]) {
            const sub = processCluster(i, false);
            out += sub.text;
            i = sub.nextIndex;
            continue;
        }
        if (INDEP_VOWELS[ch]) {
            let vKD = INDEP_VOWELS[ch];
            i++;
            if (i < n && chars[i] === Chandrabindu) {
                vKD += String.fromCharCode(161);
                i++;
            } else if (i < n && chars[i] === Anusvara) {
                vKD += 'a';
                i++;
            } else if (i < n && chars[i] === Visarga) {
                vKD += '%';
                i++;
            }
            out += vKD;
            continue;
        }
        if (ch === Anusvara) {
            out += 'a';
            i++;
            continue;
        }
        if (ch === Chandrabindu) {
            out += String.fromCharCode(161);
            i++;
            continue;
        }
        if (ch === Visarga) {
            out += '%';
            i++;
            continue;
        }
        out += ch;
        i++;
    }
    return out;
}
function unicodeToKrutiDev(text) {
    if (!text) return '';
    const str = String(text);
    if (!/[\u0900-\u097F।॥॰]/.test(str)) {
        if (/[A-Za-z]/.test(str)) return str;
        if (/[\/\-_:,();]/.test(str)) {
            return convertNonAlphaPunctuationToKrutiDev(str);
        }
        return str;
    }
    const savedEng = [];
    const protectedText = str.replace(ENG_IN_UNI_REGEX, (m)=>{
        const idx = savedEng.length;
        savedEng.push(m);
        return `\uE100${idx}\uE101`;
    });
    let kdOut = coreUnicodeToKrutiDev(protectedText);
    for(let i = 0; i < savedEng.length; i++){
        kdOut = kdOut.split(`\uE100${i}\uE101`).join(savedEng[i]);
    }
    return kdOut;
}
function normalizeKdKeystrokeOrder(text) {
    let s = text;
    s = s.replace(/kZs/g, 'ksZ').replace(/kZS/g, 'kSZ').replace(/kZW/g, 'kWZ');
    s = s.replace(/aZ/g, 'Za');
    s = s.replace(/([dxpNtVBM<rnuiQce;jyolgKJ=)|}#:])sk/g, '$1ks');
    s = s.replace(/([dxpNtVBM<rnuiQce;jyolgKJ=)|}#:])Sk/g, '$1kS');
    s = s.replace(/([dxpNtVBM<rnuiQce;jyolgKJ=)|}#:])Wk/g, '$1kW');
    s = s.replace(/([VM])(ks|kS|kW|k|h|s|S)ª/g, '$1ª$2');
    return s;
}
function semanticPreprocessKD(text, hasOpenAsciiParen = false) {
    if (!text) return '';
    let s = String(text);
    s = s.replace(/\((?=\S)/g, SAFE_LPAREN);
    s = s.replace(/\)\)/g, ')' + SAFE_RPAREN);
    s = s.replace(/([^\s()]+)\)(?=\s|[.,\]A;:!?\-/]|$)/g, (full, before)=>{
        const isLikelyDhaStem = /(c|fl|'kq|;q|cq|o`|le`|dzq|Øq|#|#a|e|j|l|v|izfl|lac|izfrc|fo'|v'|izcq|lacq|lao`|fo#|vo#|fu#)$/.test(before) || /f[A-Za-z`#]+$/.test(before);
        if (isLikelyDhaStem && !hasOpenAsciiParen) {
            return full;
        }
        if (isLikelyDhaStem && hasOpenAsciiParen) {
            return full;
        }
        if (hasOpenAsciiParen || !isLikelyDhaStem) {
            return before + SAFE_RPAREN;
        }
        return full;
    });
    s = s.replace(/([^\s,]+),(?=\s|$)/g, (full, before)=>{
        if (/^(x|u|gq|Nq|#i|:i)$/.test(before)) return full;
        if (/[kqwbh]$/.test(before)) return full;
        if (/ks$/.test(before)) return full;
        if (/f[^khsSwWZa,\s]{1,4}$/.test(before)) return full;
        return before + SAFE_COMMA;
    });
    s = s.replace(/:\s*(?:&|-)/g, SAFE_COLON + SAFE_HYPHEN);
    s = s.replace(/([^\s:]+):(?=\s|$)/g, (full, before)=>{
        if (/^(xq|'kq|Me|daxk|\?kq\?k|\?kq¡\?k|usg|r|ve)$/.test(before)) {
            return full;
        }
        return before + SAFE_COLON;
    });
    s = s.replace(/^(\d{1,2})-(\d{1,2})-(\d{4})(A?)$/, '$1' + SAFE_DOT + '$2' + SAFE_DOT + '$3$4');
    s = s.replace(/(?<![\d-])(\d{1,4})-(\d{1,4})(?![\d-])/g, (_full, d1, d2)=>`${d1}${SAFE_HYPHEN}${d2}`);
    s = s.replace(/([A-Za-z};])-(\d+)/g, `$1${SAFE_HYPHEN}$2`);
    s = s.replace(/(?<![\S-])([^\s-]+)-([^\s-]+)(?:-(?!\s|$)([^\s-]+))?(?!-)/g, (full, w1, w2, w3)=>{
        if (/^\d+$/.test(w1) && /^\d+$/.test(w2)) return full;
        const isShortKdAbbr = /^(d|o|iz|l|ft|jk|m|i`|dz|eks|fn|fo|ia|MkW|vk|ek|la|ua|v|fu|dk|j|p|c|g|u|r|i)$/.test(w1) && /^(l|v|fu|dk|iz|la|ua|fn|fo|eks|dz|d|o|m|j|p|c|g|u|r|i|U;k)$/.test(w2);
        if (isShortKdAbbr) return full;
        if (w3) return `${w1}${SAFE_HYPHEN}${w2}${SAFE_HYPHEN}${w3}`;
        return `${w1}${SAFE_HYPHEN}${w2}`;
    });
    s = s.replace(/(fo"k;|fnukad|rfn~nukad|rfnnukad|i=kad|layXud|izfrfyfi|izsf"kr|uksV)-(?=\s|$)/g, `$1${SAFE_HYPHEN}`);
    return s;
}
function coreKrutiDevToUnicode(rawInput, options) {
    if (!rawInput) return '';
    let text = options?.skipSemanticPunct ? String(rawInput) : semanticPreprocessKD(rawInput, options?.hasOpenAsciiParen);
    text = normalizeKdKeystrokeOrder(text);
    text = text.split('%&').join(SAFE_COLON + SAFE_HYPHEN);
    text = text.replace(/(\s)-(\s)/g, `$1${SAFE_HYPHEN}$2`);
    text = text.replace(/([)½0-9]),(?=\s|$)/g, '$1]');
    text = text.replace(/([0-9])\//g, `$1${SAFE_SLASH}`);
    text = text.replace(/\/(?![k;oz~])/g, SAFE_SLASH);
    text = text.replace(/(\d)\.(\d)/g, `$1${SAFE_DOT}$2`);
    text = text.replace(/(fnukad|i=kad)-/g, `$1${SAFE_HYPHEN}`);
    text = text.replace(/D;k(?![sSW])/g, 'क्या');
    text = text.replace(/ugha/g, 'नहीं').replace(/gSa/g, 'हैं').replace(/eSa/g, 'मैं').replace(/esa/g, 'में');
    text = text.replace(/enn/g, 'मदद');
    text = text.replace(/vks/g, 'ओ').replace(/vkS/g, 'औ').replace(/vkW/g, 'ऑ').replace(/v‚/g, 'ऑ').replace(/v\u201A/g, 'ऑ').replace(/vk/g, 'आ').replace(/bZ/g, 'ई').replace(/,s/g, 'ऐ');
    text = text.replace(/\u00D9k/g, 'त्त').replace(/\u0178k/g, 'त्त').replace(/\u00E9k/g, 'न्न').replace(/\u00E8k/g, 'ध').replace(/\u00CBk/g, 'ध').replace(/\u00D2k/g, 'भ').replace(/\u00D3k/g, 'च').replace(/\u00EEk/g, 'च').replace(/\u00D6k/g, 'झ').replace(/\u00F7k/g, 'झ').replace(/\u00ABk/g, 'त्र').replace(/\u00B4k/g, 'ञ').replace(/\u00B6k/g, 'फ').replace(/[\u201C\u201D]k/g, 'श').replace(/[\u2018\u2019]k/g, 'ष');
    text = text.replace(/Vª/g, 'ट्र').replace(/Mª/g, 'ड्र').replace(/V\u00DC/g, 'ट्र').replace(/M\u00DC/g, 'ड्र').replace(/M\+/g, 'ड़').replace(/<\+/g, 'ढ़').replace(/d\+/g, 'क़').replace(/\[k\+/g, 'ख़').replace(/x\+/g, 'ग़').replace(/t\+/g, 'ज़').replace(/Q\+/g, 'फ़').replace(/;\+/g, 'य़').replace(/D\+/g, 'क़्').replace(/\[\+/g, 'ख़्').replace(/X\+/g, 'ग़्').replace(/T\+/g, 'ज़्').replace(/V~V/g, 'ट्ट').replace(/VV/g, 'ट्ट').replace(/V~B/g, 'ट्ठ').replace(/VB/g, 'ट्ठ').replace(/M~M/g, 'ड्ड').replace(/MM/g, 'ड्ड').replace(/M~</g, 'ड्ढ').replace(/M</g, 'ड्ढ').replace(/n~n/g, 'द्द').replace(/rfnn/g, 'तद्दि').replace(/mnn/g, 'उद्द').replace(/([xgHjenl])nn([khrwjs])/g, '$1द्द$2').replace(/\{k/g, 'क्ष').replace(/\[k/g, 'ख').replace(/\?k/g, 'घ').replace(/\.k/g, 'ण').replace(/Fk/g, 'थ').replace(/\/k/g, 'ध').replace(/Hk/g, 'भ').replace(/'k/g, 'श').replace(/"k/g, 'ष').replace(/>k/g, 'झ');
    text = text.replace(/kSz/g, 'zkS').replace(/ksz/g, 'zks').replace(/kWz/g, 'zkW').replace(/kz/g, 'zk');
    text = text.replace(/ks/g, 'ो').replace(/kS/g, 'ौ').replace(/kW/g, 'ॉ');
    let step1 = '';
    for(let i = 0; i < text.length; i++){
        const ch = text[i];
        step1 += KD_CHAR_MAP[ch] !== undefined ? KD_CHAR_MAP[ch] : ch;
    }
    const uChars = Array.from(step1);
    for(let m = 0; m < uChars.length; m++){
        const cur = uChars[m];
        if (cur === MARK_I || cur === MARK_IR || cur === MARK_IA) {
            let k = m + 1;
            if (k < uChars.length && isDevanagariConsonant(uChars[k])) {
                while(true){
                    k++;
                    if (k < uChars.length && uChars[k] === '\u093C') k++;
                    if (k + 1 < uChars.length && uChars[k] === '्' && isDevanagariConsonant(uChars[k + 1])) {
                        k++;
                        continue;
                    }
                    break;
                }
                const cluster = uChars.slice(m + 1, k);
                const replacement = cur === MARK_IR ? [
                    'र',
                    '्',
                    ...cluster,
                    'ि'
                ] : cur === MARK_IA ? [
                    ...cluster,
                    'ि',
                    'ं'
                ] : [
                    ...cluster,
                    'ि'
                ];
                uChars.splice(m, k - m, ...replacement);
                m += replacement.length - 1;
            } else {
                uChars[m] = 'ि';
            }
        }
    }
    const outArr = [];
    for(let r = 0; r < uChars.length; r++){
        const c = uChars[r];
        if (c === MARK_R) {
            let insPos = outArr.length;
            while(insPos > 0 && (outArr[insPos - 1] === 'ं' || outArr[insPos - 1] === 'ँ' || outArr[insPos - 1] === 'ः')){
                insPos--;
            }
            while(insPos > 0 && (isDevanagariMatra(outArr[insPos - 1]) || outArr[insPos - 1] === '्')){
                insPos--;
            }
            if (insPos > 0 && outArr[insPos - 1] === '\u093C') insPos--;
            if (insPos > 0 && isDevanagariConsonant(outArr[insPos - 1])) {
                insPos--;
                while(insPos >= 2 && outArr[insPos - 1] === '्'){
                    let chk = insPos - 2;
                    if (chk > 0 && outArr[chk] === '\u093C') chk--;
                    if (isDevanagariConsonant(outArr[chk])) insPos = chk;
                    else break;
                }
            }
            outArr.splice(insPos, 0, 'र', '्');
        } else {
            outArr.push(c);
        }
    }
    let res = outArr.join('').replace(/अा/g, 'आ').replace(/आे/g, 'ओ').replace(/आै/g, 'औ').replace(/आॅ/g, 'ऑ').replace(/एे/g, 'ऐ').replace(/ाे/g, 'ो').replace(/ाै/g, 'ौ').replace(/ाॅ/g, 'ॉ').replace(/(^|[\s(\[])\u093F([\u0915-\u0939](?:\u094D[\u0915-\u0939])*)/g, '$1$2\u093F').replace(/ऋ{3,}/g, (m)=>' '.repeat(Math.min(m.length, 16))).split(SAFE_SLASH).join('/').split(SAFE_HYPHEN).join('-').split(SAFE_DOT).join('.').split(SAFE_COLON).join(':').split(SAFE_LPAREN).join('(').split(SAFE_RPAREN).join(')').split(SAFE_COMMA).join(',');
    res = res.replace(/([0-9०-९])ः(?=[0-9०-९])/g, '$1:');
    if (options?.skipSemanticPunct) return res;
    res = res.replace(/([\u0900-\u097F-]+ः)(?=\s|$)/g, (_full, wordWithVisarga)=>{
        if (SANSKRIT_VISARGA_WORDS[wordWithVisarga]) return wordWithVisarga;
        return wordWithVisarga.slice(0, -1) + ':';
    });
    res = res.replace(/(^|[\s0-9])ः(?=\s|$)/g, '$1:');
    res = res.replace(/([\u0900-\u097F]+रू)(?=\s|$)/g, (m)=>{
        if (m.endsWith('्रू') || VALID_RU_END_WORDS[m]) return m;
        return m.slice(0, -2) + ':';
    });
    return res;
}

const HindiDocs={encode:unicodeToKrutiDev,decode:coreKrutiDevToUnicode};
if(typeof module!=="undefined") module.exports=HindiDocs;
