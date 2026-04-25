const fs = require('fs');
const en = JSON.parse(fs.readFileSync('i18n/lang/en.json', 'utf8'));
const ar = JSON.parse(fs.readFileSync('i18n/lang/ar.json', 'utf8'));
const fr = JSON.parse(fs.readFileSync('i18n/lang/fr.json', 'utf8'));

function getKeys(obj, prefix = '') {
  return Object.keys(obj).reduce((res, el) => {
    if (Array.isArray(obj[el])) {
      return [...res, prefix + el];
    } else if (typeof obj[el] === 'object' && obj[el] !== null) {
      return [...res, ...getKeys(obj[el], prefix + el + '.')];
    }
    return [...res, prefix + el];
  }, []);
}

const enKeys = getKeys(en);
const arKeys = getKeys(ar);
const frKeys = getKeys(fr);

const missingInAr = enKeys.filter(k => !arKeys.includes(k));
const missingInFr = enKeys.filter(k => !frKeys.includes(k));

console.log('--- MISSING IN ARABIC ---');
console.log(JSON.stringify(missingInAr, null, 2));
console.log('--- MISSING IN FRENCH ---');
console.log(JSON.stringify(missingInFr, null, 2));
