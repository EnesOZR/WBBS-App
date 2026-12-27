import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const MARKER = '<!-- wbbs-triage -->';
const BOT = 'github-actions[bot]';
const DOCS = 'https://github.com/EnesOZR/WBBS-App/blob/main';
const LONGEST_BODY = 65536;
const LONGEST_TITLE = 120;
const MOST_IDS = 3;

export const FIELDS = {
  model: ['Device brand and exact model', 'Device'],
  type: ['Device type'],
  connection: ['Connection type', 'Connection'],
  sent: ['Did you already send a support request from the app?'],
  ids: ['USB VID:PID (optional)', 'Device report', 'Device report (optional)'],
  notes: ['Notes (optional)', 'Vendor software'],
  version: ['WBBS version', 'App version'],
  source: ['Install source'],
  windows: ['Windows version'],
  category: ['Issue category'],
  happened: ['What happened, and what did you expect?', 'What happened?'],
  steps: ['Steps to reproduce'],
  crash: ['Crash report (optional)'],
  checks: ['Quick checks'],
  about: ['Device (optional)'],
  question: ['Your question'],
};

export const LABELS = {
  'device-request': ['1d76db', 'A device that WBBS should read'],
  bug: ['d73a4a', "Something isn't working"],
  question: ['d876e3', 'A question about using WBBS'],
  'status:needs-info': ['fbca04', 'Details are missing, please edit the issue'],
  'status:supported': ['0e8a16', 'WBBS has a reader for this device'],
  'status:needs-in-app-report': ['f9a03f', 'Please send the support request from the app'],
  'status:known-unsupported': ['b60205', 'This device does not share its battery level'],
};
const DEVICE_COLOR = 'c5def5';
const KINDS = ['device-request', 'bug', 'question'];

const HEADINGS = new Map(Object.entries(FIELDS).flatMap(([field, names]) => names.map((name) => [name, field])));
const GENERIC = new Set(('a an and app audio battery bluetooth broken brand bug cable can connection controller controllers crash device devices does doesn dongle earbuds error ' +
  'fix for from gamepad gaming headphone headphones headset help how i in is issue it keyboard level mic microphone missing model mouse my need new no not of on other pad pen percent ' +
  'please pls problem question receiver remote report request s setup show speaker support supported t taskbar test the this to unknown unsupported usb wbbs what why wireless with work working wrong add').split(' '));
const FILLER = new Set(['wireless', 'mouse', 'keyboard', 'headset', 'headphones', 'earbuds', 'controller', 'gaming', 'lightspeed', 'bluetooth', 'usb', 'dongle', 'receiver', 'the', 'my']);

export const TOPICS = {
  'Device not detected or disappears': 'device',
  'Battery reading wrong': 'battery',
  'Taskbar strip layout, overlap or multi-monitor': 'strip',
  'Taskbar strip': 'strip',
  'Notification or card': 'card',
  'Crash or startup': 'crash',
  Other: 'other',
};
const HEADLINES = { device: 'Device not detected or disappears', strip: 'Taskbar strip layout, overlap or multi-monitor', link: 'Battery percentage missing over cable or dongle' };
const NO_NAME = new Set(['n', 'na', 'none', 'nothing', 'any', 'all', 'every', 'yes', 'and', 'or', 'over', 'via', 'connected', '2', '4', 'ghz', '4ghz', '5ghz']);

const DEVICE_NOUN = /^(?:devices?|keyboards?|mouse|mouses|mice|trackballs?|touchpads?|headsets?|headphones?|earphones?|earbuds?|buds|airpods|controllers?|gamepads?|joysticks?|speakers?|microphones?|mics?|pens?|stylus|remotes?|dongles?|receivers?)$/;
const STRIP_NOUN = /^(?:strips?|indicators?|taskbars?|widgets?|overlays?|tray)$/;
const OTHER_NOUN = /^(?:wbbs|apps?|software|programs?|menus?|windows?|sounds?|notifications?|cards?|clocks?|buttons?|icons?)$/;
const CLAUSE_END = /[.!?;,\n]|\b(?:after|when|while|since|if|until|unless|because|and|but|or|on|in|from|by|as|at|with|then)\b/;
const NOT = "(?:not|n't|never|cannot|cant|dont|doesnt|didnt|isnt|wont|no longer|stops?|stopped|fails? to|failed to)";
const DETECTION = 'detect(?:s|ed|ing)?|recogni[sz](?:e|es|ed|ing)';
const LOSS = new RegExp(`\\b(?:disappear(?:s|ed|ing)?|vanish(?:es|ed|ing)?|missing|gone|undetected|unrecogni[sz]ed)\\b|${NOT}\\s+(?:[a-z]+\\s+){0,2}?(?:${DETECTION}|find(?:s|ing)?|found|see(?:s|ing|n)?|show(?:s|n|ing|ed)?|list(?:s|ed|ing)?|display(?:s|ed|ing)?|appear(?:s|ed|ing)?|visible)\\b`, 'g');
const DETECTS = new RegExp(`(?:${DETECTION}|undetected|unrecogni[sz]ed)$`);
const DEVICE_CONTEXT = /\b(?:sleep(?:s|ing)?|asleep|slept|idle|idling|standby|hibernat\w*|wak(?:e|es|ing|en|ens)|woke|re-?connect(?:s|ed|ing|ion)?|dongles?|receivers?|bluetooth|ports?)\b|\b2\.4\s?ghz\b/;
const LAYOUT = /\b(?:overlap(?:s|ped|ping)?|cover(?:s|ed|ing)?|clocks?|monitors?|behind|cut off|align(?:s|ed|ment)?|positions?|positioned|flicker(?:s|ed|ing)?|jump(?:s|ed|ing)?|wrong place|full-?\s?screen)\b|\b(?:second|2nd|third|other|external|main|primary|extended|both|each|every|multiple|multi|two|three|dual)[- ](?:displays?|screens?)\b/;

const CABLE = /\b(?:wired|cables?|usb-c|type-c)\b|\b(?:over|via|through|by|on|with)\s+(?:an?\s+|the\s+|its\s+)?usb\b(?!\s+(?:dongle|receiver|port|hub))/;
const DONGLE = /\b(?:dongles?|receivers?)\b|\b2\.4\s?g(?:hz)?\b/;
const LEVEL = '(?:battery|batteries|levels?|percent|percentages?)';
const NO_LEVEL = new RegExp(`\\b(?:no|without|missing)\\s+(?:(?:any|a|the|its)\\s+)?${LEVEL}\\b|${NOT}\\s+(?:(?:show|display|report|read|see|get|give|have|any|the|a|its|my|me)(?:s|ing|n)?\\s+){1,5}?${LEVEL}\\b`
  + `|\\b${LEVEL}\\s+(?:[a-z]+\\s+){0,2}?(?:missing|blank|empty|unavailable|(?:[a-z]+\\s?)?${NOT}\\s+(?:be\\s+)?(?:show|display|appear|visible|available|reported|there)(?:s|n|ed|ing)?)\\b`);

const topicOf = (category) => (Object.hasOwn(TOPICS, category) ? TOPICS[category] : 'other');
const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}+]+/gu) ?? [];
const clean = (text) => String(text ?? '').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, ' ').replace(/\s+/g, ' ').trim();
const unique = (list) => [...new Set(list)];

export function linkOf(text) {
  const plain = String(text ?? '').slice(0, LONGEST_BODY).toLowerCase();
  if (CABLE.test(plain)) return 'cable';
  return DONGLE.test(plain) ? 'dongle' : null;
}

export function sections(body) {
  const out = {};
  let field = null;
  for (const line of String(body ?? '').slice(0, LONGEST_BODY).replace(/\r\n?/g, '\n').split('\n')) {
    const named = line.startsWith('### ') ? HEADINGS.get(line.slice(4).trim()) : undefined;
    if (named && !(named in out)) {
      field = named;
      out[field] = [];
    } else if (field) {
      out[field].push(line);
    }
  }
  return Object.fromEntries(Object.entries(out).map(([name, lines]) => {
    const text = lines.filter((line) => !/^```\w*\s*$/.test(line)).join('\n').trim();
    return [name, text === '_No response_' ? '' : text];
  }));
}

export function parseIds(text) {
  const found = [];
  const source = String(text ?? '').slice(0, LONGEST_BODY);
  const patterns = [
    /(?<![0-9A-Za-z:])(?:0x)?([0-9A-Fa-f]{4}):(?:0x)?([0-9A-Fa-f]{4})(?![0-9A-Za-z:])/g,
    /VID_([0-9A-Fa-f]{4})&PID_([0-9A-Fa-f]{4})(?![0-9A-Fa-f])/gi,
    /VID&0[12]([0-9A-Fa-f]{4})_PID&([0-9A-Fa-f]{4})(?![0-9A-Fa-f])/gi,
  ];
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) found.push([match.index, `${match[1]}:${match[2]}`.toUpperCase()]);
  }
  return unique(found.sort((a, b) => a[0] - b[0]).map(([, id]) => id)).filter((id) => !id.startsWith('0000:')).slice(0, MOST_IDS);
}

export function publicNames(markdown) {
  const names = [];
  let brand = null;
  let windows = false;
  for (const line of String(markdown).replace(/\r\n/g, '\n').split('\n')) {
    const summary = line.match(/^<summary><strong>(.+?)<\/strong>/);
    if (summary) brand = summary[1].replace(/ \(.*\)$/, '').replace(/&amp;/g, '&');
    else if (line === '</details>') brand = null;
    else if (/^\*\*.+\*\*$/.test(line)) windows = line.includes('(via Windows)');
    else if (brand && line.startsWith('- ')) names.push({ brand, name: line.slice(2).trim(), windows });
  }
  return names;
}

const key = (text) => words(text).filter((word) => !FILLER.has(word)).join(' ');

export function namedModel(model, names) {
  const wanted = key(model);
  const same = names.filter(({ brand, name }) => !/\bseries\b/i.test(name) && wanted === key(name.startsWith(`${brand} `) ? name : `${brand} ${name}`));
  return same.find(({ windows }) => !windows) ?? same[0] ?? null;
}

export function namesNoModel(model, names) {
  const brands = new Set(names.flatMap(({ brand }) => words(brand)));
  return !words(model).some((word) => !GENERIC.has(word) && !brands.has(word));
}

export function kindOf(issue) {
  const fields = sections(issue.body);
  if ('question' in fields) return 'question';
  if ('category' in fields || 'happened' in fields) return 'bug';
  if ('model' in fields) return 'device-request';
  const labels = labelNames(issue);
  return KINDS.find((kind) => labels.includes(kind)) ?? null;
}

const labelNames = (issue) => (issue.labels ?? []).map((label) => (typeof label === 'string' ? label : label.name));
const isGeneric = (title) => words(title).every((word) => GENERIC.has(word));
const cut = (text, most) => (text.length > most ? `${text.slice(0, most - 1).trimEnd()}…` : text);

function nounIn(list) {
  for (const word of list) {
    if (DEVICE_NOUN.test(word)) return 'device';
    if (STRIP_NOUN.test(word)) return 'strip';
    if (OTHER_NOUN.test(word)) return 'other';
  }
  return null;
}

export function symptoms(text, about = null) {
  const plain = String(text ?? '').slice(0, LONGEST_BODY).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^\S\n]+/g, ' ');
  const lost = new Set();
  let gone = false;
  let latest = about;
  let from = 0;
  for (const match of plain.matchAll(LOSS)) {
    latest = nounIn(words(plain.slice(from, match.index)).reverse()) ?? latest;
    from = match.index;
    const end = match.index + match[0].length;
    const after = nounIn(words(plain.slice(end, end + 60).split(CLAUSE_END)[0]).slice(0, 5));
    const subject = after ?? latest;
    if (subject === 'device' || (subject !== 'strip' && DETECTS.test(match[0]))) {
      lost.add('device');
      gone ||= !/^[^.!?;,\n]{0,30}\b(?:battery|levels?|percent(?:ages?)?)\b/.test(plain.slice(end, end + 60)) || DETECTS.test(match[0]);
    } else if (subject === 'strip') lost.add('strip');
  }
  return {
    deviceLost: lost.has('device'),
    levelLost: !gone && NO_LEVEL.test(plain),
    link: linkOf(plain),
    stripLost: lost.has('strip'),
    deviceContext: DEVICE_CONTEXT.test(plain),
    layout: LAYOUT.test(plain),
    strip: words(plain).some((word) => STRIP_NOUN.test(word)),
  };
}

const isPlaceholder = (title) => isGeneric(title) || Object.keys(TOPICS).some((topic) => title === `Bug: ${topic}`);

export function topicsOf(fields, title = '') {
  const chosen = topicOf(clean(fields.category));
  const written = clean(title);
  const seen = symptoms([isPlaceholder(written) || [HEADLINES.device, HEADLINES.link].some((headline) => written.startsWith(`Bug: ${headline}`)) ? '' : written, fields.happened, fields.steps].filter(Boolean).join('.\n'), deviceName(fields.about) ? 'device' : null);
  if (chosen === 'card' || chosen === 'crash') return [chosen];
  if (chosen === 'device') return seen.stripLost && !seen.deviceLost ? ['device', 'strip'] : ['device'];
  if (seen.levelLost && seen.link && !seen.stripLost) return chosen === 'strip' ? ['link', 'strip'] : ['link'];
  if (seen.deviceLost) return seen.strip || seen.layout ? ['device', 'strip'] : ['device'];
  if (chosen !== 'strip') return chosen === 'other' && seen.stripLost ? ['strip'] : [chosen];
  return seen.deviceContext && !seen.stripLost && !seen.layout ? ['device', 'strip'] : ['strip'];
}

function deviceName(text) {
  const name = clean(text);
  return words(name).some((word) => /[\p{L}\p{N}]/u.test(word) && !GENERIC.has(word) && !NO_NAME.has(word)) ? cut(name, 60) : '';
}

function bugTitle(fields) {
  const [topic] = topicsOf(fields);
  const category = clean(fields.category);
  const happened = clean(fields.happened);
  const headline = topic === topicOf(category) ? category : HEADLINES[topic];
  const text = topic === 'other' && happened.length >= 15 ? cut(happened, 80) : headline;
  const name = deviceName(fields.about);
  if (!text) return name ? `Bug: ${name}` : '';
  return `Bug: ${text}${name && !text.toLowerCase().includes(name.toLowerCase()) ? ` (${name})` : ''}`;
}

export function normalizeTitle(kind, title, fields, id) {
  let text = clean(title);
  if (kind === 'device-request') {
    const named = clean(fields.model);
    text = text.replace(/\s*\((?:0x)?[0-9A-Fa-f]{4}:(?:0x)?[0-9A-Fa-f]{4}\)/g, '');
    if (id) text = text.replace(new RegExp(`(?<![0-9A-Za-z])${id}(?![0-9A-Za-z])`, 'gi'), '').replace(/\s+/g, ' ').trim();
    if (isGeneric(text)) text = named && !isGeneric(named) ? `Device support: ${named}` : 'Device support: model missing';
    return id ? `${cut(text, LONGEST_TITLE - 12)} (${id})` : cut(text, LONGEST_TITLE);
  }
  if (kind === 'bug') return cut(isPlaceholder(text) ? bugTitle(fields) || text || 'Bug' : text, LONGEST_TITLE);
  if (!isGeneric(text)) return cut(text, LONGEST_TITLE);
  const topic = clean(fields.question);
  return cut(topic ? `Question: ${topic}` : text || 'Question', LONGEST_TITLE);
}

export function supportOf(ids, model, devices, names) {
  const limited = devices.known_unsupported.find((entry) => ids.some((id) => entry.ids.includes(id)) || (!entry.ids.length && model && key(model) === key(entry.model)));
  if (limited) return { status: 'known-unsupported', model: limited.model, noBattery: limited.no_battery === true };
  const listed = (id) => devices.supported[id.slice(0, 4)]?.includes(id.slice(5));
  const id = ids.find(listed);
  if (id) return { status: 'supported', id };
  const named = model ? namedModel(model, names) : null;
  if (named) return { status: 'supported', model: named.name.startsWith(`${named.brand} `) ? named.name : `${named.brand} ${named.name}`, windows: named.windows };
  return { status: 'unknown', brandWide: ids.some((one) => devices.brand_wide.includes(one.slice(0, 4))) };
}

const versionOf = (text) => String(text ?? '').match(/(?<!\d)(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?!\d)/)?.slice(1).map(Number) ?? null;

export function isOlder(text, latest) {
  const [mine, newest] = [versionOf(text), versionOf(latest)];
  if (!mine || !newest) return false;
  const at = mine.findIndex((part, n) => part !== newest[n]);
  return at >= 0 && mine[at] < newest[at];
}

const CONNECTED_BY = { cable: ' **with the USB cable**', dongle: ' **through its 2.4 GHz dongle**' };
const reportSteps = (link) => [
  '**Send the support request from the app. It takes about a minute:**',
  '',
  `1. Connect the device to this PC${CONNECTED_BY[link] ?? ''}, turn it on and use it for a moment so that it is awake.`,
  "2. Right-click the WBBS tray icon or the taskbar indicator and open **Settings › Request support for a device**.",
  '3. Choose the device and what is wrong, press **Send**, then **Yes, send**. You can read the whole report first.',
  '',
  'Afterwards edit this issue and set "Did you already send a support request from the app?" to **Yes**.',
];

const STRIP_HINT = 'The indicator needs free room between the app buttons and the tray, and it can be turned off for each display under **Settings › Displays**.';

const LINK_NOTE = 'Over Bluetooth, WBBS shows the level that Windows knows. Over a **USB cable** or a **2.4 GHz dongle** it has to ask the device itself, and the two often have different `VID:PID`s. So a device can show its level over one connection and not over the other, and some devices send no level over USB at all.';

const HINTS = {
  link: [
    LINK_NOTE,
    '',
    '**Please send the support request from the app while the level is missing:**',
    '',
    '1. Connect the device the way its level is missing, with the cable or through the dongle, and turn it on.',
    '2. Right-click the WBBS tray icon or the taskbar indicator and open **WBBS › Settings › Request support for a device**.',
    "3. Choose the device and **Battery percentage doesn't show**, press **Send**, then **Yes, send**. You can read the whole report first.",
    '',
    'A device that works only with a cable usually has no battery, so there is no level to show.',
  ].join('\n'),
  device: [
    'This sounds like a device that WBBS loses or does not detect. **Please add these answers to the issue, unless they are already there:**',
    '',
    '1. Was the device connected over **Bluetooth**, through a **2.4 GHz USB dongle** or with a cable when it was missing?',
    '2. Does it disappear after it was **idle or asleep**, or **while you use it**?',
    '3. Does it come back when you press a key or move it, or only after you restart WBBS or use another USB port?',
    '',
    '**Then send the support request from the app, best while the problem is there:**',
    '',
    '1. Leave the device or its dongle connected.',
    '2. Right-click the WBBS tray icon or the taskbar indicator and open **WBBS › Settings › Request support for a device**.',
    '3. Choose the device and **Device disappears intermittently** or the problem that fits, press **Send**, then **Yes, send**. You can read the whole report first.',
    '',
    'The report holds the exact `VID:PID` and the last battery reads of the device with their times. They show where the connection was lost.',
  ].join('\n'),
  strip: STRIP_HINT,
  battery: 'Some devices report only rough steps, so small differences to the maker\'s software are normal. If the level stays wrong, **Settings › Request support for a device** sends the readings that are needed to correct it.',
  card: 'Cards wait while Do Not Disturb is on. The levels, sounds and the charge complete alert are under **Settings › Alerts**.',
  crash: 'The newest file from the `crashes` folder helps the most. The form tells you where it is. Please remove personal names before you attach it.',
};

export function plan(issue, devices, names) {
  const kind = kindOf(issue);
  if (!kind) return null;
  const fields = sections(issue.body);
  const missing = [];
  const text = [];
  let status = null;
  let ids = [];
  if (kind === 'device-request') {
    ids = parseIds(`${fields.ids ?? ''}\n${fields.notes ?? ''}\n${fields.model ?? ''}`);
    const model = fields.model ?? '';
    const link = linkOf(fields.connection);
    const sent = /^yes\b/i.test(fields.sent ?? '');
    const support = supportOf(ids, model, devices, names);
    const otherLink = support.windows === true && link !== null;
    if (namesNoModel(model, names) && support.status === 'unknown') missing.push('the brand and the exact model, as printed on the device or its box');
    if (fields.ids && !ids.length && /[0-9A-Fa-f]{4}\s*[:&_-]|VID|PID/i.test(fields.ids)) missing.push('a valid `VID:PID`, two groups of four characters such as `1A2B:3C4D`');
    if (support.status === 'known-unsupported') {
      status = 'status:known-unsupported';
      text.push(support.noBattery ? `**${support.model}** has no battery, so there is no level to show. WBBS leaves this device out on purpose, and no support request is needed. If you meant another device, please edit the issue and name that one.`
        : `**${support.model}** does not let WBBS read its battery level, so none can be shown. This is a limit of the device itself; see [Known limitations](${DOCS}/SUPPORTED_DEVICES.md#known-limitations).`);
    } else if (support.status === 'supported' && !otherLink) {
      status = 'status:supported';
      text.push(support.id ? `WBBS already has a reader for \`${support.id}\`.` : `**${support.model}** is on the [list of supported devices](${DOCS}/SUPPORTED_DEVICES.md)${support.windows ? ', over Bluetooth and through Windows' : ''}.`);
      text.push(`Please update WBBS to ${devices.version} or later in the Microsoft Store, reconnect the device and wake it up. If the level is still missing or wrong, this is worth a closer look:`);
      if (link === 'cable') text.push('', LINK_NOTE);
      text.push('', ...reportSteps(link));
    } else {
      if (support.brandWide) text.push('WBBS already reads many devices with this maker ID, but this exact ID is not on the confirmed list.', '');
      if (otherLink) text.push(`**${support.model}** is on the [list of supported devices](${DOCS}/SUPPORTED_DEVICES.md) only over Bluetooth, where Windows shows its level. Over ${link === 'cable' ? 'a USB cable' : 'a 2.4 GHz dongle'} it needs a reader of its own.`, '');
      if (missing.length) status = 'status:needs-info';
      else if (!sent) status = 'status:needs-in-app-report';
      if (sent) text.push('Thanks for sending the support request from the app. It is matched with this issue by brand, model and `VID:PID`, so please keep them up to date here.',
        ...(link ? ['', `If the device was connected in another way when you sent it, please send one more request while it is connected${CONNECTED_BY[link]}.`] : []));
      else text.push(`${otherLink ? '' : 'This device is not on the supported list yet. '}A new reader needs the technical answers of the device, and only the app can collect them.`, '', ...reportSteps(link));
    }
  } else if (kind === 'bug') {
    if (!versionOf(fields.version)) missing.push('the WBBS version, shown in the top right corner of the menu');
    if (!fields.windows) missing.push('your Windows version');
    if ((fields.happened ?? '').length < 15) missing.push('what happened and what you expected instead');
    if ((fields.steps ?? '').length < 5) missing.push('the steps that lead to the problem');
    if (isOlder(fields.version, devices.version)) text.push(`Version ${versionOf(fields.version).join('.')} is not the latest one. Please update to ${devices.version} in the Microsoft Store and check whether the problem is still there.`, '');
    const [topic, second] = topicsOf(fields, issue.title);
    if (HINTS[topic]) text.push(HINTS[topic]);
    if (second === 'strip') text.push('', `*Only if the whole indicator is missing or in the wrong place:* ${STRIP_HINT}`);
    if (missing.length) status = 'status:needs-info';
  } else {
    if ((fields.question ?? '').length < 15) missing.push('your question, in a full sentence');
    text.push('These pages answer most questions:', '', `- [Get started](${DOCS}/README.md#get-started) and [FAQ](${DOCS}/README.md#faq)`, `- [Supported devices](${DOCS}/SUPPORTED_DEVICES.md)`, `- [Privacy](${DOCS}/PRIVACY.md)`, '',
      'A quiet `zZz` next to a level means that the device sleeps and the level is the last known one. A device without any level is helped fastest by **Settings › Request support for a device** in the app.');
    const asked = symptoms(fields.question);
    if (asked.link && (asked.levelLost || /\b(?:tri-?mode|battery|levels?|percent(?:age)?)\b/i.test(fields.question))) text.push('', LINK_NOTE);
    if (missing.length) status = 'status:needs-info';
  }
  return {
    kind, ids, missing, text,
    title: normalizeTitle(kind, issue.title, fields, ids[0]),
    labels: [kind, ...(status ? [status] : []), ...ids.map((id) => `device:${id.replace(':', '-')}`)],
  };
}

export function comment(result, duplicates) {
  const out = [MARKER, 'Thanks for the report. This is an automatic first check.', ''];
  if (result.missing.length) out.push('**Please edit the issue and add:**', '', ...result.missing.map((line) => `- ${line}`), '');
  if (result.text.length) out.push(...result.text, '');
  if (duplicates.length) out.push(`**Same device, already open:** ${duplicates.map((number) => `#${number}`).join(', ')}`, '', 'Please add a 👍 to the oldest one and put new details there, so that everything about this device stays in one place.', '');
  out.push('---', '*Editing the issue runs this check again and updates this comment.*');
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}

export function labelChanges(current, wanted) {
  const managed = (name) => KINDS.includes(name) || name in LABELS || /^device:[0-9A-F]{4}-[0-9A-F]{4}$/.test(name);
  return { add: wanted.filter((name) => !current.includes(name)), remove: current.filter((name) => managed(name) && !wanted.includes(name)) };
}

export function client(repo, token, send = fetch) {
  return async (method, path, body, accepted = []) => {
    const answer = await send(`https://api.github.com/repos/${repo}${path}`, {
      method,
      headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${token}`, 'x-github-api-version': '2022-11-28', 'user-agent': 'wbbs-triage', ...(body ? { 'content-type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (accepted.includes(answer.status)) return null;
    if (!answer.ok) throw new Error(`${method} ${path.split('?')[0]} answered ${answer.status}`);
    return answer.status === 204 ? null : answer.json();
  };
}

async function everyPage(api, path) {
  const all = [];
  for (let page = 1; page <= 10; page += 1) {
    const part = await api('GET', `${path}${path.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    all.push(...part);
    if (part.length < 100) break;
  }
  return all;
}

export async function findDuplicates(api, number, ids) {
  if (!ids.length) return [];
  const open = await everyPage(api, '/issues?state=open');
  const same = open.filter((other) => other.number !== number && !other.pull_request
    && (ids.some((id) => labelNames(other).includes(`device:${id.replace(':', '-')}`)) || parseIds(`${other.title}\n${other.body ?? ''}`).some((id) => ids.includes(id))));
  return same.map((other) => other.number).sort((a, b) => a - b).slice(0, 5);
}

export async function run({ number, api, devices, names }) {
  const issue = await api('GET', `/issues/${number}`);
  if (issue.pull_request || issue.state !== 'open') return 'skipped';
  const result = plan(issue, devices, names);
  if (!result) return 'skipped';

  const { add, remove } = labelChanges(labelNames(issue), result.labels);
  for (const name of add) {
    if (await api('GET', `/labels/${encodeURIComponent(name)}`, null, [404])) continue;
    const [color, description] = LABELS[name] ?? [DEVICE_COLOR, `USB ID ${name.slice(7).replace('-', ':')}`];
    await api('POST', '/labels', { name, color, description }, [422]);
  }
  if (add.length) await api('POST', `/issues/${number}/labels`, { labels: add });
  for (const name of remove) await api('DELETE', `/issues/${number}/labels/${encodeURIComponent(name)}`, null, [404]);
  if (result.title !== issue.title) await api('PATCH', `/issues/${number}`, { title: result.title });

  const body = comment(result, await findDuplicates(api, number, result.ids));
  const own = (await everyPage(api, `/issues/${number}/comments`)).find((one) => one.user?.login === BOT && one.body?.startsWith(MARKER));
  if (!own) await api('POST', `/issues/${number}/comments`, { body });
  else if (own.body.replace(/\r\n/g, '\n') !== body) await api('PATCH', `/issues/comments/${own.id}`, { body });
  return 'done';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const outcome = await run({
    number: Number(event.issue.number),
    api: client(process.env.GITHUB_REPOSITORY, process.env.GITHUB_TOKEN),
    devices: JSON.parse(readFileSync(join(root, '.github', 'triage-devices.json'), 'utf8')),
    names: publicNames(readFileSync(join(root, 'SUPPORTED_DEVICES.md'), 'utf8')),
  });
  console.log(`Issue ${Number(event.issue.number)}: ${outcome}`);
}
