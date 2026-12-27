import {
  MATERIALS,
  PREFIXES,
  SUFFIXES,
  BASE_ITEMS,
  UNIQUE_ITEMS,
  STAT_KEYS,
  RESIST_KEYS,
  SLOT_LABELS_EN,
  ELEM_LABELS_EN,
  SLAYER_TARGETS_EN,
  SPECIALS_EN,
  NOTES_EN,
} from './data.js';
import { I18N } from './i18n.js';

function normalize(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Levenshtein distance for typo tolerance
export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix = [];
  for (let i = 0; i <= b.length; i += 1) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j += 1) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i += 1) {
    for (let j = 1; j <= a.length; j += 1) {
      const cost = b.charAt(i - 1) === a.charAt(j - 1) ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[b.length][a.length];
}

function similarity(a, b) {
  const maxLen = Math.max(a.length, b.length);
  if (!maxLen) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

function parseDice(diceStr) {
  if (!diceStr) return null;
  const match = /^(\d+)d(\d+)$/i.exec(diceStr.trim());
  if (!match) return null;
  const count = Number(match[1]);
  const sides = Number(match[2]);
  return { count, sides, min: count, max: count * sides, avg: (count * (sides + 1)) / 2 };
}

function findExactAtEnd(text, items) {
  const sorted = [...items].sort((a, b) => b.name.length - a.name.length);
  for (const item of sorted) {
    const key = normalize(item.name);
    if (text === key) return { item, rest: '', exact: true, score: 1 };
    if (text.endsWith(` ${key}`)) {
      return { item, rest: text.slice(0, text.length - key.length).trim(), exact: true, score: 1 };
    }
  }
  return null;
}

function findFuzzyAtEnd(text, items, minScore = 0.72) {
  const words = text.split(' ').filter(Boolean);
  if (!words.length) return null;

  let best = null;
  for (const item of items) {
    const key = normalize(item.name);
    const keyWords = key.split(' ');
    const compactKey = key.replace(/\s+/g, '');

    // Standard multi-word tail match
    if (words.length >= keyWords.length) {
      const tail = words.slice(words.length - keyWords.length).join(' ');
      const score = similarity(tail, key);
      if (score >= minScore && (!best || score > best.score || (score === best.score && key.length > best.keyLen))) {
        best = {
          item,
          rest: words.slice(0, words.length - keyWords.length).join(' ').trim(),
          exact: score === 1,
          score,
          matchedText: tail,
          keyLen: key.length,
        };
      }
    }

    // Compact match for missing spaces (e.g. "brodsword" -> "Broad Sword")
    if (keyWords.length > 1) {
      const lastWord = words[words.length - 1];
      const compactScore = similarity(lastWord, compactKey);
      if (compactScore >= Math.max(0.75, minScore) && (!best || compactScore > best.score)) {
        best = {
          item,
          rest: words.slice(0, words.length - 1).join(' ').trim(),
          exact: false,
          score: compactScore,
          matchedText: lastWord,
          keyLen: key.length,
        };
      }
    }
  }
  return best;
}

function findExactAtStart(text, items) {
  const sorted = [...items].sort((a, b) => b.name.length - a.name.length);
  for (const item of sorted) {
    const key = normalize(item.name);
    if (text === key) return { item, rest: '', exact: true, score: 1 };
    if (text.startsWith(`${key} `)) {
      return { item, rest: text.slice(key.length).trim(), exact: true, score: 1 };
    }
  }
  return null;
}

function findBestFuzzyToken(token, items, minScore = 0.68) {
  let best = null;
  for (const item of items) {
    const key = normalize(item.name);
    const score = similarity(token, key);
    if (score >= minScore && (!best || score > best.score)) {
      best = { item, exact: score === 1, score, matchedText: token };
    }
  }
  return best;
}

/**
 * 解析完整英文名稱 -> { prefix, material, base, suffix, unique, warnings, corrections, unrecognized, confidence }
 */
export function parseItemName(rawInput) {
  const trimmed = (rawInput || '').trim();
  const norm = normalize(trimmed);

  const emptyResult = {
    raw: trimmed,
    prefix: null,
    material: null,
    base: null,
    suffix: null,
    unique: null,
    warnings: [],
    corrections: [],
    unrecognized: [],
    confidence: 0,
  };
  if (!norm) return emptyResult;

  // 1. Check unique items first (exact or strong fuzzy)
  const exactUnique = UNIQUE_ITEMS.find((u) => normalize(u.name) === norm);
  if (exactUnique) {
    return {
      ...emptyResult,
      unique: exactUnique,
      base: exactUnique,
      confidence: 1,
    };
  }
  let bestUnique = null;
  for (const u of UNIQUE_ITEMS) {
    const score = similarity(norm, normalize(u.name));
    if (score >= 0.78 && (!bestUnique || score > bestUnique.score)) {
      bestUnique = { item: u, score };
    }
  }
  if (bestUnique) {
    return {
      ...emptyResult,
      unique: bestUnique.item,
      base: bestUnique.item,
      corrections: [`「${trimmed}」→「${bestUnique.item.name}」`],
      correctionItems: [{ part: 'base', from: trimmed, to: bestUnique.item.name }],
      confidence: bestUnique.score,
    };
  }

  let working = norm;
  const corrections = [];
  const correctionItems = [];
  const warnings = [];
  const warningCodes = [];
  let suffix = null;
  let base = null;
  let material = null;
  let prefix = null;

  // 2. Match suffix (prioritize exact, then fuzzy "of ...")
  const exactSuffix = findExactAtEnd(working, SUFFIXES);
  if (exactSuffix) {
    suffix = exactSuffix.item;
    working = exactSuffix.rest;
  } else {
    const ofIndex = working.lastIndexOf(' of ');
    if (ofIndex !== -1) {
      const candidateSuffix = working.slice(ofIndex + 1).trim();
      const fuzzySuffix = findFuzzyAtEnd(candidateSuffix, SUFFIXES, 0.7);
      if (fuzzySuffix) {
        suffix = fuzzySuffix.item;
        working = working.slice(0, ofIndex).trim();
        if (!fuzzySuffix.exact) {
          corrections.push(`後綴「${candidateSuffix}」→「${suffix.name}」`);
          correctionItems.push({ part: 'suffix', from: candidateSuffix, to: suffix.name });
        }
      }
    }
  }

  // 3. Match base item at the end of remaining string
  const exactBase = findExactAtEnd(working, BASE_ITEMS);
  if (exactBase) {
    base = exactBase.item;
    working = exactBase.rest;
  } else {
    const fuzzyBase = findFuzzyAtEnd(working, BASE_ITEMS, 0.7);
    if (fuzzyBase) {
      base = fuzzyBase.item;
      working = fuzzyBase.rest;
      if (!fuzzyBase.exact) {
        corrections.push(`基底「${fuzzyBase.matchedText}」→「${base.name}」`);
        correctionItems.push({ part: 'base', from: fuzzyBase.matchedText, to: base.name });
      }
    }
  }

  // 4. Match remaining tokens as material and/or prefix
  const remainingTokens = working.split(' ').filter(Boolean);
  const unrecognized = [];

  for (const token of remainingTokens) {
    // Try exact material
    const exactMat = MATERIALS.find((m) => normalize(m.name) === token);
    if (exactMat && !material) {
      material = exactMat;
      continue;
    }
    // Try exact prefix
    const exactPre = PREFIXES.find((p) => normalize(p.name) === token);
    if (exactPre && !prefix) {
      prefix = exactPre;
      continue;
    }
    // Fuzzy check both material and prefix, pick best
    const fMat = !material ? findBestFuzzyToken(token, MATERIALS, 0.7) : null;
    const fPre = !prefix ? findBestFuzzyToken(token, PREFIXES, 0.7) : null;

    if (fMat && (!fPre || fMat.score >= fPre.score)) {
      material = fMat.item;
      corrections.push(`材質「${token}」→「${material.name}」`);
      correctionItems.push({ part: 'material', from: token, to: material.name });
    } else if (fPre) {
      prefix = fPre.item;
      corrections.push(`前綴「${token}」→「${prefix.name}」`);
      correctionItems.push({ part: 'prefix', from: token, to: prefix.name });
    } else {
      unrecognized.push(token);
    }
  }

  // 5. Rule warning: in MM4/5 random loot, material and elemental/stat prefix usually don't stack
  if (material && prefix) {
    warnings.push(
      '原版《魔法門 4 & 5》隨機生成中，「材質」與「元素/屬性前綴」通常二選一，此處仍依自由組合為您試算。'
    );
    warningCodes.push('stack');
  }
  if (base && base.type === '2h' && suffix?.name === 'of Shielding') {
    warnings.push('雙手武器無法同時裝備盾牌。');
    warningCodes.push('2hShield');
  }

  let matchedParts = 0;
  if (base) matchedParts += 2;
  if (material) matchedParts += 1;
  if (prefix) matchedParts += 1;
  if (suffix) matchedParts += 1;
  const penalty = unrecognized.length * 0.2 + corrections.length * 0.08;
  const confidence = base ? Math.max(0.2, Math.min(1, 0.6 + matchedParts * 0.1 - penalty)) : matchedParts > 0 ? 0.35 : 0;

  return {
    raw: trimmed,
    prefix,
    material,
    base,
    suffix,
    unique: null,
    warnings,
    warningCodes,
    corrections,
    correctionItems,
    unrecognized,
    confidence,
  };
}

export function buildItemName({ prefix, material, base, suffix, unique }) {
  if (unique) return unique.name;
  const parts = [];
  if (prefix) parts.push(prefix.name);
  if (material) parts.push(material.name);
  if (base) parts.push(base.name);
  if (suffix) parts.push(suffix.name);
  return parts.join(' ');
}

/**
 * 根據拆解後的組成計算完整屬性
 */
export function computeItemStats(parsed, lang = 'zh') {
  const { prefix, material, base, suffix, unique } = parsed || {};
  if (!base && !unique && !material && !prefix && !suffix) return null;

  const t = I18N[lang] || I18N.zh;
  const isEn = lang === 'en';
  const target = unique || base;
  const isWeapon = target && ['1h', '2h', 'missile'].includes(target.type);
  const isArmorLike = target && ['armor', 'shield', 'helm', 'gauntlets', 'boots', 'cloak'].includes(target.type);

  const stats = {};
  for (const s of STAT_KEYS) stats[s.key] = 0;

  const resists = {};
  for (const r of RESIST_KEYS) resists[r.key] = 0;

  let toHit = 0;
  let damageBonus = 0;
  let ac = 0;
  const specials = [];
  const notes = [];
  let slayerMult = 1;
  let slayerTarget = null;
  let elemAvgBonus = 0;

  // Base item
  const dice = target?.damage ? parseDice(target.damage) : null;
  if (target?.ac) ac += target.ac;
  if (target?.toHit) toHit += target.toHit;
  if (target?.damageBonus) damageBonus += target.damageBonus;
  if (target?.specials) {
    for (const sp of target.specials) specials.push(isEn ? (SPECIALS_EN[sp] || sp) : sp);
  }

  // Material
  if (material && !unique) {
    if (isWeapon) {
      toHit += material.toHit;
      damageBonus += material.damage;
    } else if (isArmorLike) {
      ac += material.ac;
    } else if (target) {
      notes.push(t.accessoryMatNote(material.name));
    }
  }

  // Prefix
  if (prefix) {
    if (prefix.stats) {
      for (const [k, v] of Object.entries(prefix.stats)) stats[k] = (stats[k] || 0) + v;
    }
    if (prefix.ac) ac += prefix.ac;
    if (prefix.toHit) toHit += prefix.toHit;
    if (prefix.specials) {
      for (const sp of prefix.specials) specials.push(isEn ? (SPECIALS_EN[sp] || sp) : sp);
    }
    if (prefix.note) notes.push(isEn ? (NOTES_EN[prefix.note] || prefix.note) : prefix.note);

    if (prefix.category === 'element') {
      if (isWeapon && prefix.weaponElem) {
        elemAvgBonus += prefix.weaponElem.avgBonus;
        const elemLabel = isEn
          ? (ELEM_LABELS_EN[prefix.weaponElem.label] || prefix.weaponElem.type)
          : prefix.weaponElem.label;
        specials.push(t.elemWeaponLine(prefix.weaponElem.bonusDice, elemLabel, prefix.weaponElem.avgBonus));
      } else if (prefix.resists) {
        for (const [k, v] of Object.entries(prefix.resists)) resists[k] = (resists[k] || 0) + v;
      }
    } else if (prefix.resists) {
      for (const [k, v] of Object.entries(prefix.resists)) resists[k] = (resists[k] || 0) + v;
    }
  }

  // Suffix
  if (suffix) {
    if (suffix.stats) {
      for (const [k, v] of Object.entries(suffix.stats)) stats[k] = (stats[k] || 0) + v;
    }
    if (suffix.resists) {
      for (const [k, v] of Object.entries(suffix.resists)) resists[k] = (resists[k] || 0) + v;
    }
    if (suffix.ac) ac += suffix.ac;
    if (suffix.toHit) toHit += suffix.toHit;
    if (suffix.specials) {
      for (const sp of suffix.specials) specials.push(isEn ? (SPECIALS_EN[sp] || sp) : sp);
    }
    if (suffix.slayer) {
      slayerMult = suffix.slayer.mult;
      slayerTarget = isEn ? (SLAYER_TARGETS_EN[suffix.slayer.target] || suffix.slayer.target) : suffix.slayer.target;
      specials.push(t.slayerLine(slayerTarget, suffix.slayer.mult));
    }
  }

  // Compute damage range & expected average
  let damageText = '—';
  let minDmg = 0;
  let maxDmg = 0;
  let avgDmg = 0;
  if (dice) {
    const sign = damageBonus > 0 ? `+${damageBonus}` : damageBonus < 0 ? `${damageBonus}` : '';
    damageText = `${target.damage}${sign}`;
    minDmg = Math.max(1, dice.min + damageBonus);
    maxDmg = Math.max(1, dice.max + damageBonus);
    avgDmg = Math.max(1, dice.avg + damageBonus) + elemAvgBonus;
  }

  // Gold value estimation
  const baseCost = target?.cost ?? 0;
  const matMult = material && !unique ? material.valueMult : 1;
  const preAdd = prefix?.valueAdd ?? 0;
  const sufAdd = suffix?.valueAdd ?? 0;
  const estimatedValue = unique ? 0 : Math.round(baseCost * matMult + preAdd + sufAdd);
  const estimatedSell = unique ? 0 : Math.round(estimatedValue * 0.25);

  const totalStatsBonus = Object.values(stats).reduce((sum, v) => sum + v, 0);
  const totalResistsBonus = Object.values(resists).reduce((sum, v) => sum + v, 0);

  const slotLabel = target
    ? isEn
      ? unique
        ? SLOT_LABELS_EN.unique1h
        : SLOT_LABELS_EN[target.type] || target.slotLabel
      : target.slotLabel
    : t.unknownType;

  return {
    displayName: buildItemName(parsed) || parsed.raw,
    zhName: isEn
      ? ''
      : [
          prefix?.zh,
          material?.zh,
          target?.zh,
          suffix?.zh ? `(${suffix.zh})` : '',
        ].filter(Boolean).join(' '),
    isUnique: Boolean(unique),
    type: target?.type || 'unknown',
    slotLabel,
    isWeapon: Boolean(isWeapon),
    isArmorLike: Boolean(isArmorLike),
    diceStr: target?.damage || null,
    damageText,
    minDmg,
    maxDmg,
    avgDmg: Number(avgDmg.toFixed(2)),
    slayerMult,
    slayerTarget,
    slayerAvgDmg: slayerMult > 1 ? Number((avgDmg * slayerMult).toFixed(2)) : null,
    toHit,
    ac,
    stats,
    resists,
    totalStatsBonus,
    totalResistsBonus,
    estimatedValue,
    estimatedSell,
    classes: target?.classes || [],
    specials,
    notes,
    warnings: parsed.warnings || [],
    warningCodes: parsed.warningCodes || [],
    corrections: parsed.corrections || [],
    correctionItems: parsed.correctionItems || [],
    unrecognized: parsed.unrecognized || [],
    confidence: parsed.confidence || 0,
    parts: { prefix, material, base, suffix, unique },
  };
}

/**
 * 自動補全建議清單（依當前輸入文字最後的詞或完整字串）
 */
export function getAutocompleteSuggestions(query, limit = 10) {
  const norm = normalize(query);
  if (!norm) {
    return [
      'Obsidian Broad Sword of Dragon Slayer',
      'Emerald Flamberge of the Dragon',
      'Diamond Plate Armor',
      'Flaming Chain Mail of Protection',
      'Platinum Katana of Undead Eater',
      'Xeen Slayer Sword',
    ].map((text) => ({ text, tag: '範例' }));
  }

  const parsed = parseItemName(query);
  const suggestions = [];
  const seen = new Set();

  const push = (text, tag, score = 0) => {
    const key = text.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    suggestions.push({ text, tag, score });
  };

  // Unique items match
  for (const u of UNIQUE_ITEMS) {
    const uNorm = normalize(u.name);
    if (uNorm.includes(norm) || similarity(uNorm, norm) >= 0.6) {
      push(u.name, '神器', uNorm.startsWith(norm) ? 100 : 80);
    }
  }

  // Context-aware next token suggestions
  const endsWithSpace = /\s$/.test(query);
  const tokens = norm.split(' ');
  const lastToken = endsWithSpace ? '' : tokens[tokens.length - 1];
  const prefixText = endsWithSpace
    ? query.trim()
    : query.trim().split(/\s+/).slice(0, -1).join(' ');

  const joinWithPrefix = (word) => (prefixText ? `${prefixText} ${word}` : word);

  if (lastToken === 'of' || /\bof\s+[a-z]*$/i.test(query)) {
    const afterOf = query.slice(query.toLowerCase().lastIndexOf('of')).trim().toLowerCase();
    for (const s of SUFFIXES) {
      const sNorm = normalize(s.name);
      if (sNorm.startsWith(afterOf) || sNorm.includes(afterOf.replace(/^of\s*/, ''))) {
        const beforeOf = query.slice(0, query.toLowerCase().lastIndexOf('of')).trim();
        push(beforeOf ? `${beforeOf} ${s.name}` : s.name, '後綴', 95);
      }
    }
  } else {
    // Suggest materials, prefixes, base items, or suffixes
    if (!parsed.material) {
      for (const m of MATERIALS) {
        const mNorm = normalize(m.name);
        if (!lastToken || mNorm.startsWith(lastToken) || similarity(mNorm, lastToken) >= 0.72) {
          push(joinWithPrefix(m.name), '材質', mNorm.startsWith(lastToken) ? 90 : 70);
        }
      }
    }
    if (!parsed.prefix) {
      for (const p of PREFIXES) {
        const pNorm = normalize(p.name);
        if (!lastToken || pNorm.startsWith(lastToken) || similarity(pNorm, lastToken) >= 0.74) {
          push(joinWithPrefix(p.name), '前綴', pNorm.startsWith(lastToken) ? 85 : 65);
        }
      }
    }
    if (!parsed.base) {
      for (const b of BASE_ITEMS) {
        const bNorm = normalize(b.name);
        if (!lastToken || bNorm.startsWith(lastToken) || bNorm.includes(lastToken) || similarity(bNorm, lastToken) >= 0.74) {
          push(joinWithPrefix(b.name), '基底', bNorm.startsWith(lastToken) ? 88 : 68);
        }
      }
    }
    if (parsed.base && !parsed.suffix) {
      for (const s of SUFFIXES) {
        const sNorm = normalize(s.name);
        if (!lastToken || sNorm.includes(lastToken)) {
          push(`${query.trim()} ${s.name}`.replace(/\s+/g, ' '), '後綴', 82);
        }
      }
    }
  }

  return suggestions
    .sort((a, b) => b.score - a.score || a.text.length - b.text.length)
    .slice(0, limit);
}

/**
 * 比較兩個數值，回傳 'a' | 'b' | 'tie' | 'na'
 */
export function compareValues(aVal, bVal, higherIsBetter = true) {
  const aValid = typeof aVal === 'number' && !Number.isNaN(aVal);
  const bValid = typeof bVal === 'number' && !Number.isNaN(bVal);
  if (!aValid && !bValid) return 'na';
  if (aValid && !bValid) return 'a';
  if (!aValid && bValid) return 'b';
  if (aVal === bVal) return 'tie';
  return higherIsBetter ? (aVal > bVal ? 'a' : 'b') : aVal < bVal ? 'a' : 'b';
}
