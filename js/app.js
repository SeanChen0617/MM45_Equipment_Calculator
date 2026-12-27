import {
  CLASSES,
  STAT_KEYS,
  RESIST_KEYS,
  MATERIALS,
  PREFIXES,
  SUFFIXES,
  BASE_ITEMS,
  UNIQUE_ITEMS,
  SAMPLE_PAIRS,
} from './data.js';
import {
  parseItemName,
  buildItemName,
  computeItemStats,
  getAutocompleteSuggestions,
  compareValues,
} from './parser.js';
import { I18N } from './i18n.js';

const STORAGE_KEY_LANG = 'mm45-lang';
let currentLang = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    return saved === 'en' ? 'en' : 'zh';
  } catch {
    return 'zh';
  }
})();

const state = {
  a: parseItemName(SAMPLE_PAIRS[0].a),
  b: parseItemName(SAMPLE_PAIRS[0].b),
};

const activeIndex = { a: -1, b: -1 };
const currentSuggestions = { a: [], b: [] };

function tr() {
  return I18N[currentLang] || I18N.zh;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmtSigned(n) {
  if (n > 0) return `+${n}`;
  return `${n}`;
}

function fmtGold(n) {
  if (!n) return '—';
  return `${n.toLocaleString('en-US')} gp`;
}

function localizeTag(tag) {
  const t = tr();
  const map = {
    '範例': t.tagSample,
    '神器': t.tagUnique,
    '後綴': t.tagSuffix,
    '材質': t.tagMaterial,
    '前綴': t.tagPrefix,
    '基底': t.tagBase,
  };
  return map[tag] || tag;
}

function applyStaticTranslations() {
  const t = tr();
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-Hant';
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof t[key] === 'string') {
      el.textContent = t[key];
    }
  });

  document.getElementById('swapBtn').title = t.swapTitle;
  document.getElementById('input-a').placeholder = t.placeholderA;
  document.getElementById('input-b').placeholder = t.placeholderB;
  document.querySelector('.clear-slot-btn[data-slot="a"]').setAttribute('aria-label', t.clearSlotAriaA);
  document.querySelector('.clear-slot-btn[data-slot="b"]').setAttribute('aria-label', t.clearSlotAriaB);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === currentLang ? 'true' : 'false');
  });
}

function populateSelects(slot) {
  const t = tr();
  const isEn = currentLang === 'en';
  const preSel = document.getElementById(`prefix-${slot}`);
  const matSel = document.getElementById(`material-${slot}`);
  const baseSel = document.getElementById(`base-${slot}`);
  const sufSel = document.getElementById(`suffix-${slot}`);

  preSel.innerHTML = `<option value="">${escapeHtml(t.noPrefix)}</option>` +
    PREFIXES.map((p) => {
      const tag = p.category === 'element' ? t.tagElement : p.category === 'stat' ? t.tagStat : t.tagSpecial;
      const bonusHints = [];
      if (p.stats) {
        for (const s of STAT_KEYS) {
          if (p.stats[s.key]) bonusHints.push(`${isEn ? s.en : s.zh} ${fmtSigned(p.stats[s.key])}`);
        }
      }
      if (p.resists) {
        for (const r of RESIST_KEYS) {
          if (p.resists[r.key]) bonusHints.push(`${isEn ? r.en : r.zh} ${fmtSigned(p.resists[r.key])}`);
        }
      }
      if (p.ac) bonusHints.push(`AC ${fmtSigned(p.ac)}`);
      const hintStr = bonusHints.length ? ` (${bonusHints.join(', ')})` : '';
      const label = isEn ? `${p.name}${hintStr} [${tag}]` : `${p.name} · ${p.zh}${hintStr} [${tag}]`;
      return `<option value="${escapeHtml(p.name)}">${escapeHtml(label)}</option>`;
    }).join('');

  matSel.innerHTML = `<option value="">${escapeHtml(t.noMaterial)}</option>` +
    MATERIALS.map((m) => {
      const label = isEn
        ? `${m.name} (Hit ${fmtSigned(m.toHit)} / Dmg ${fmtSigned(m.damage)} / AC ${fmtSigned(m.ac)})`
        : `${m.name} · ${m.zh} (Hit ${fmtSigned(m.toHit)} / Dmg ${fmtSigned(m.damage)} / AC ${fmtSigned(m.ac)})`;
      return `<option value="${escapeHtml(m.name)}">${escapeHtml(label)}</option>`;
    }).join('');

  const groupedBases = [
    { label: t.groupUnique, items: UNIQUE_ITEMS },
    { label: t.group1h, items: BASE_ITEMS.filter((b) => b.type === '1h') },
    { label: t.group2h, items: BASE_ITEMS.filter((b) => b.type === '2h') },
    { label: t.groupMissile, items: BASE_ITEMS.filter((b) => b.type === 'missile') },
    { label: t.groupArmor, items: BASE_ITEMS.filter((b) => b.type === 'armor') },
    { label: t.groupGear, items: BASE_ITEMS.filter((b) => ['shield', 'helm', 'gauntlets', 'boots', 'cloak'].includes(b.type)) },
    { label: t.groupAccessory, items: BASE_ITEMS.filter((b) => b.type === 'accessory') },
  ];

  baseSel.innerHTML = `<option value="">${escapeHtml(t.selectBase)}</option>` +
    groupedBases.map((g) =>
      `<optgroup label="${escapeHtml(g.label)}">` +
      g.items.map((b) => {
        const meta = b.damage ? b.damage : b.ac !== undefined ? `AC ${b.ac}` : '';
        const label = isEn
          ? `${b.name}${meta ? ` (${meta})` : ''}`
          : `${b.name} · ${b.zh}${meta ? ` (${meta})` : ''}`;
        return `<option value="${escapeHtml(b.name)}">${escapeHtml(label)}</option>`;
      }).join('') +
      `</optgroup>`
    ).join('');

  sufSel.innerHTML = `<option value="">${escapeHtml(t.noSuffix)}</option>` +
    SUFFIXES.map((s) => {
      const label = isEn ? s.name : `${s.name} · ${s.zh}`;
      return `<option value="${escapeHtml(s.name)}">${escapeHtml(label)}</option>`;
    }).join('');
}

function syncSelectsFromState(slot) {
  const parsed = state[slot];
  const isUnique = Boolean(parsed.unique);
  const preSel = document.getElementById(`prefix-${slot}`);
  const matSel = document.getElementById(`material-${slot}`);
  const baseSel = document.getElementById(`base-${slot}`);
  const sufSel = document.getElementById(`suffix-${slot}`);

  preSel.value = isUnique ? '' : parsed.prefix?.name || '';
  matSel.value = isUnique ? '' : parsed.material?.name || '';
  baseSel.value = isUnique ? parsed.unique.name : parsed.base?.name || '';
  sufSel.value = isUnique ? '' : parsed.suffix?.name || '';

  preSel.disabled = isUnique;
  matSel.disabled = isUnique;
  sufSel.disabled = isUnique;
}

function renderSamples() {
  const container = document.getElementById('samplesContainer');
  const isEn = currentLang === 'en';
  container.innerHTML = SAMPLE_PAIRS.map((pair, idx) =>
    `<button type="button" class="sample-chip" data-sample-idx="${idx}">${escapeHtml(isEn ? pair.labelEn : pair.label)}</button>`
  ).join('');
}

function renderFeedback(slot, parsed, stats) {
  const t = tr();
  const box = document.getElementById(`feedback-${slot}`);
  const parts = [];

  if (parsed.correctionItems && parsed.correctionItems.length > 0) {
    const partNames = {
      material: t.fixPartMaterial,
      prefix: t.fixPartPrefix,
      base: t.fixPartBase,
      suffix: t.fixPartSuffix,
    };
    const formatted = parsed.correctionItems
      .map((c) => `${partNames[c.part] || ''} "${c.from}" → "${c.to}"`.trim())
      .join(', ');
    const canonical = buildItemName(parsed);
    parts.push(
      `<div class="msg msg-fix">${escapeHtml(t.autoFixed(formatted))}` +
      `<button type="button" class="apply-fix-btn" data-slot="${slot}" data-canonical="${escapeHtml(canonical)}">${escapeHtml(t.applyFix)}</button></div>`
    );
  }

  if (parsed.warningCodes && parsed.warningCodes.length > 0) {
    for (const code of parsed.warningCodes) {
      const text = code === 'stack' ? t.warnStack : code === '2hShield' ? t.warn2hShield : '';
      if (text) parts.push(`<div class="msg msg-warn">⚠ ${escapeHtml(text)}</div>`);
    }
  } else if (parsed.warnings && parsed.warnings.length > 0) {
    for (const w of parsed.warnings) {
      parts.push(`<div class="msg msg-warn">⚠ ${escapeHtml(w)}</div>`);
    }
  }

  if (parsed.unrecognized.length > 0) {
    parts.push(`<div class="msg msg-err">${escapeHtml(t.unrecognized(parsed.unrecognized.join(', ')))}</div>`);
  }
  if (parsed.raw && !stats) {
    parts.push(`<div class="msg msg-err">${escapeHtml(t.notMatched)}</div>`);
  }

  box.innerHTML = parts.join('');
}

function renderSlotSummary(slot, stats) {
  const t = tr();
  const isEn = currentLang === 'en';
  const el = document.getElementById(`summary-${slot}`);
  if (!stats) {
    el.innerHTML = `<div class="summary-empty">${escapeHtml(t.summaryEmpty)}</div>`;
    return;
  }

  const dmgDisplay = stats.isWeapon ? `${stats.avgDmg}` : '—';
  const dmgSub = stats.isWeapon ? `${stats.damageText}` : t.kpiNonWeapon;
  const primaryDefense = stats.ac !== 0 ? fmtSigned(stats.ac) : stats.isArmorLike ? '0' : '—';

  // Build explicit attribute & resistance bonus chips so players immediately see WHICH stats are boosted
  const bonusChips = [];
  for (const s of STAT_KEYS) {
    const val = stats.stats[s.key];
    if (val) {
      const label = isEn ? s.en : `${s.zh} (${s.en})`;
      bonusChips.push(`<span class="bonus-chip bonus-stat">${escapeHtml(label)} <strong>${fmtSigned(val)}</strong></span>`);
    }
  }
  for (const r of RESIST_KEYS) {
    const val = stats.resists[r.key];
    if (val) {
      const label = isEn ? `${r.en} Resist` : `${r.zh} (${r.en})`;
      bonusChips.push(`<span class="bonus-chip bonus-resist">${escapeHtml(label)} <strong>${fmtSigned(val)}</strong></span>`);
    }
  }

  const bonusSection = bonusChips.length
    ? `<div class="summary-bonuses">${bonusChips.join('')}</div>`
    : '';

  el.innerHTML = `
    <div class="summary-title">
      <div class="summary-name">${escapeHtml(stats.displayName)}</div>
      <span class="summary-type">${escapeHtml(stats.slotLabel)}</span>
    </div>
    ${stats.zhName ? `<div class="summary-zh">${escapeHtml(stats.zhName)}</div>` : ''}
    <div class="summary-kpis">
      <div class="kpi">
        <div class="kpi-label">${escapeHtml(t.kpiAvgDmg)}</div>
        <div class="kpi-val">${escapeHtml(dmgDisplay)}</div>
        <div class="kpi-label">${escapeHtml(dmgSub)}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${escapeHtml(t.kpiHitAc)}</div>
        <div class="kpi-val">${stats.toHit ? fmtSigned(stats.toHit) : '0'} / ${escapeHtml(primaryDefense)}</div>
        <div class="kpi-label">${escapeHtml(t.kpiHitAcSub)}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${escapeHtml(t.kpiStatsRes)}</div>
        <div class="kpi-val">${fmtSigned(stats.totalStatsBonus)} / ${fmtSigned(stats.totalResistsBonus)}</div>
        <div class="kpi-label">${escapeHtml(t.kpiStatsResSub)}</div>
      </div>
      <div class="kpi">
        <div class="kpi-label">${escapeHtml(t.kpiValue)}</div>
        <div class="kpi-val">${stats.isUnique ? escapeHtml(t.kpiUnique) : stats.estimatedValue.toLocaleString('en-US')}</div>
        <div class="kpi-label">${stats.isUnique ? escapeHtml(t.kpiNotForSale) : escapeHtml(t.kpiSellApprox(stats.estimatedSell.toLocaleString('en-US')))}</div>
      </div>
    </div>
    ${bonusSection}
  `;
}

function renderVerdict(aStats, bStats) {
  const t = tr();
  const banner = document.getElementById('verdictBanner');
  if (!aStats || !bStats) {
    banner.innerHTML = '';
    return;
  }

  const notes = [];
  if (aStats.isWeapon && bStats.isWeapon) {
    const d = Number((aStats.avgDmg - bStats.avgDmg).toFixed(2));
    if (d > 0) notes.push(`<span class="verdict-win-a">${escapeHtml(t.verdictDmgA(d))}</span>`);
    else if (d < 0) notes.push(`<span class="verdict-win-b">${escapeHtml(t.verdictDmgB(Math.abs(d)))}</span>`);
    else notes.push(escapeHtml(t.verdictDmgTie(aStats.avgDmg)));
  }

  if (aStats.ac !== bStats.ac) {
    const d = aStats.ac - bStats.ac;
    notes.push(d > 0
      ? `<span class="verdict-win-a">${escapeHtml(t.verdictAcA(d))}</span>`
      : `<span class="verdict-win-b">${escapeHtml(t.verdictAcB(Math.abs(d)))}</span>`);
  }

  if (aStats.totalStatsBonus !== bStats.totalStatsBonus) {
    const d = aStats.totalStatsBonus - bStats.totalStatsBonus;
    notes.push(d > 0
      ? `<span class="verdict-win-a">${escapeHtml(t.verdictStatA(d))}</span>`
      : `<span class="verdict-win-b">${escapeHtml(t.verdictStatB(Math.abs(d)))}</span>`);
  }

  if (aStats.totalResistsBonus !== bStats.totalResistsBonus) {
    const d = aStats.totalResistsBonus - bStats.totalResistsBonus;
    notes.push(d > 0
      ? `<span class="verdict-win-a">${escapeHtml(t.verdictResA(d))}</span>`
      : `<span class="verdict-win-b">${escapeHtml(t.verdictResB(Math.abs(d)))}</span>`);
  }

  if (!aStats.isUnique && !bStats.isUnique && aStats.estimatedValue !== bStats.estimatedValue) {
    const d = Math.abs(aStats.estimatedValue - bStats.estimatedValue).toLocaleString('en-US');
    notes.push(aStats.estimatedValue > bStats.estimatedValue
      ? `<span class="verdict-win-a">${escapeHtml(t.verdictValA(d))}</span>`
      : `<span class="verdict-win-b">${escapeHtml(t.verdictValB(d))}</span>`);
  }

  if (!notes.length) notes.push(escapeHtml(t.verdictSame));

  banner.innerHTML = `<span class="verdict-tag">${escapeHtml(t.verdictTag)}</span>` + notes.map((n) => `<span>${n}</span>`).join('');
}

function makeCompareRow(label, aDisplay, bDisplay, aNum, bNum, unit = '', higherIsBetter = true, hideWhenZero = false) {
  if (hideWhenZero && (!aNum && !bNum)) return '';
  const winner = compareValues(aNum, bNum, higherIsBetter);
  const aCls = winner === 'a' ? 'cell-win' : winner === 'b' ? 'cell-lose' : winner === 'tie' ? 'cell-tie' : 'cell-muted';
  const bCls = winner === 'b' ? 'cell-win' : winner === 'a' ? 'cell-lose' : winner === 'tie' ? 'cell-tie' : 'cell-muted';

  let diffHtml = '—';
  if (typeof aNum === 'number' && typeof bNum === 'number') {
    const diff = Number((aNum - bNum).toFixed(2));
    if (diff === 0) diffHtml = '0';
    else if (diff > 0) diffHtml = `<span class="diff-a">+${diff}${unit}</span>`;
    else diffHtml = `<span class="diff-b">${diff}${unit}</span>`;
  }

  return `
    <tr>
      <th scope="row">${escapeHtml(label)}</th>
      <td class="col-val ${aCls}">${escapeHtml(aDisplay)}</td>
      <td class="col-diff">${diffHtml}</td>
      <td class="col-val ${bCls}">${escapeHtml(bDisplay)}</td>
    </tr>
  `;
}

function makeGroupRow(title) {
  return `<tr class="group-row"><td colspan="4">${escapeHtml(title)}</td></tr>`;
}

function renderCompareTable(aStats, bStats) {
  const t = tr();
  const isEn = currentLang === 'en';
  const tbody = document.getElementById('compareTableBody');
  const rows = [];

  rows.push(makeGroupRow(t.grpBasic));
  rows.push(`
    <tr>
      <th scope="row">${escapeHtml(t.rowType)}</th>
      <td class="col-val">${escapeHtml(aStats?.slotLabel || '—')}</td>
      <td class="col-diff">—</td>
      <td class="col-val">${escapeHtml(bStats?.slotLabel || '—')}</td>
    </tr>
  `);

  rows.push(makeGroupRow(t.grpCombat));
  rows.push(`
    <tr>
      <th scope="row">${escapeHtml(t.rowDice)}</th>
      <td class="col-val">${escapeHtml(aStats?.isWeapon ? aStats.damageText : '—')}</td>
      <td class="col-diff">—</td>
      <td class="col-val">${escapeHtml(bStats?.isWeapon ? bStats.damageText : '—')}</td>
    </tr>
  `);
  rows.push(makeCompareRow(t.rowMinDmg, aStats?.isWeapon ? `${aStats.minDmg}` : '—', bStats?.isWeapon ? `${bStats.minDmg}` : '—', aStats?.isWeapon ? aStats.minDmg : null, bStats?.isWeapon ? bStats.minDmg : null));
  rows.push(makeCompareRow(t.rowMaxDmg, aStats?.isWeapon ? `${aStats.maxDmg}` : '—', bStats?.isWeapon ? `${bStats.maxDmg}` : '—', aStats?.isWeapon ? aStats.maxDmg : null, bStats?.isWeapon ? bStats.maxDmg : null));
  rows.push(makeCompareRow(t.rowAvgDmg, aStats?.isWeapon ? `${aStats.avgDmg}` : '—', bStats?.isWeapon ? `${bStats.avgDmg}` : '—', aStats?.isWeapon ? aStats.avgDmg : null, bStats?.isWeapon ? bStats.avgDmg : null));

  if (aStats?.slayerAvgDmg || bStats?.slayerAvgDmg) {
    rows.push(makeCompareRow(
      t.rowSlayerDmg,
      aStats?.slayerAvgDmg ? `${aStats.slayerAvgDmg} (${aStats.slayerTarget})` : '—',
      bStats?.slayerAvgDmg ? `${bStats.slayerAvgDmg} (${bStats.slayerTarget})` : '—',
      aStats?.slayerAvgDmg ?? null,
      bStats?.slayerAvgDmg ?? null
    ));
  }

  rows.push(makeCompareRow(t.rowToHit, aStats ? fmtSigned(aStats.toHit) : '—', bStats ? fmtSigned(bStats.toHit) : '—', aStats ? aStats.toHit : null, bStats ? bStats.toHit : null));
  rows.push(makeCompareRow(t.rowAc, aStats ? fmtSigned(aStats.ac) : '—', bStats ? fmtSigned(bStats.ac) : '—', aStats ? aStats.ac : null, bStats ? bStats.ac : null));

  rows.push(makeGroupRow(t.grpStats));
  let hasAnyStat = false;
  for (const s of STAT_KEYS) {
    const aV = aStats?.stats[s.key] ?? 0;
    const bV = bStats?.stats[s.key] ?? 0;
    if (aV || bV) hasAnyStat = true;
    const label = isEn ? s.en : `${s.zh} (${s.en})`;
    rows.push(makeCompareRow(label, aStats ? fmtSigned(aV) : '—', bStats ? fmtSigned(bV) : '—', aStats ? aV : null, bStats ? bV : null, '', true, true));
  }
  if (!hasAnyStat) {
    rows.push(`<tr><td colspan="4" class="cell-muted" style="text-align:center;">${escapeHtml(t.noStats)}</td></tr>`);
  }

  rows.push(makeGroupRow(t.grpResists));
  let hasAnyResist = false;
  for (const r of RESIST_KEYS) {
    const aV = aStats?.resists[r.key] ?? 0;
    const bV = bStats?.resists[r.key] ?? 0;
    if (aV || bV) hasAnyResist = true;
    const label = isEn ? `${r.en} Resistance` : `${r.zh} (${r.en})`;
    rows.push(makeCompareRow(label, aStats ? fmtSigned(aV) : '—', bStats ? fmtSigned(bV) : '—', aStats ? aV : null, bStats ? bV : null, '', true, true));
  }
  if (!hasAnyResist) {
    rows.push(`<tr><td colspan="4" class="cell-muted" style="text-align:center;">${escapeHtml(t.noResists)}</td></tr>`);
  }

  rows.push(makeGroupRow(t.grpValue));
  rows.push(makeCompareRow(
    t.rowValue,
    aStats ? (aStats.isUnique ? t.kpiUnique : fmtGold(aStats.estimatedValue)) : '—',
    bStats ? (bStats.isUnique ? t.kpiUnique : fmtGold(bStats.estimatedValue)) : '—',
    aStats && !aStats.isUnique ? aStats.estimatedValue : null,
    bStats && !bStats.isUnique ? bStats.estimatedValue : null,
    ' gp'
  ));
  rows.push(makeCompareRow(
    t.rowSell,
    aStats ? (aStats.isUnique ? t.kpiNotForSale : fmtGold(aStats.estimatedSell)) : '—',
    bStats ? (bStats.isUnique ? t.kpiNotForSale : fmtGold(bStats.estimatedSell)) : '—',
    aStats && !aStats.isUnique ? aStats.estimatedSell : null,
    bStats && !bStats.isUnique ? bStats.estimatedSell : null,
    ' gp'
  ));

  tbody.innerHTML = rows.join('');
}

function renderClassTable(aStats, bStats) {
  const t = tr();
  const isEn = currentLang === 'en';
  const tbody = document.getElementById('classTableBody');
  const aSet = new Set(aStats?.classes || []);
  const bSet = new Set(bStats?.classes || []);

  tbody.innerHTML = CLASSES.map((cls) => {
    const aCell = !aStats
      ? `<span class="cell-muted">—</span>`
      : aSet.has(cls.id)
        ? `<span class="class-badge-yes">${escapeHtml(t.canEquip)}</span>`
        : `<span class="class-badge-no">${escapeHtml(t.cantEquip)}</span>`;
    const bCell = !bStats
      ? `<span class="cell-muted">—</span>`
      : bSet.has(cls.id)
        ? `<span class="class-badge-yes">${escapeHtml(t.canEquip)}</span>`
        : `<span class="class-badge-no">${escapeHtml(t.cantEquip)}</span>`;

    const nameHtml = isEn
      ? escapeHtml(cls.en)
      : `${escapeHtml(cls.zh)} <span class="cell-muted">(${escapeHtml(cls.en)})</span>`;

    return `
      <tr>
        <th scope="row">${nameHtml}</th>
        <td class="col-class-val">${aCell}</td>
        <td class="col-class-val">${bCell}</td>
      </tr>
    `;
  }).join('');
}

function renderSpecials(slot, stats) {
  const t = tr();
  const isEn = currentLang === 'en';
  const el = document.getElementById(`specials-${slot}`);
  if (!stats) {
    el.innerHTML = `<div class="summary-empty">${escapeHtml(t.noSlotItem)}</div>`;
    return;
  }

  const lines = [];
  if (stats.specials.length > 0) {
    lines.push(`<ul class="specials-list">${stats.specials.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`);
  } else {
    lines.push(`<div class="cell-muted">${escapeHtml(t.noSpecials)}</div>`);
  }

  if (stats.classes.length > 0) {
    const sep = isEn ? ', ' : '、';
    const classNames = CLASSES.filter((c) => stats.classes.includes(c.id)).map((c) => (isEn ? c.en : c.zh)).join(sep);
    const cantNames = CLASSES.filter((c) => !stats.classes.includes(c.id)).map((c) => (isEn ? c.en : c.zh)).join(sep);
    lines.push(
      `<div class="specials-note"><strong>${escapeHtml(t.canEquipLabel)}</strong>${escapeHtml(classNames)}` +
      `${cantNames ? `<br><strong>${escapeHtml(t.cantEquipLabel)}</strong>${escapeHtml(cantNames)}` : escapeHtml(t.allClassesNote)}</div>`
    );
  }

  if (stats.notes.length > 0) {
    for (const n of stats.notes) {
      lines.push(`<div class="specials-note">${escapeHtml(n)}</div>`);
    }
  }

  el.innerHTML = lines.join('');
}

function renderAll() {
  const aStats = computeItemStats(state.a, currentLang);
  const bStats = computeItemStats(state.b, currentLang);

  renderFeedback('a', state.a, aStats);
  renderFeedback('b', state.b, bStats);
  renderSlotSummary('a', aStats);
  renderSlotSummary('b', bStats);
  renderVerdict(aStats, bStats);
  renderCompareTable(aStats, bStats);
  renderClassTable(aStats, bStats);
  renderSpecials('a', aStats);
  renderSpecials('b', bStats);
}

function setLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'zh';
  try {
    localStorage.setItem(STORAGE_KEY_LANG, currentLang);
  } catch {
    // ignore storage errors
  }
  applyStaticTranslations();
  populateSelects('a');
  populateSelects('b');
  syncSelectsFromState('a');
  syncSelectsFromState('b');
  renderSamples();
  renderAll();
}

function setSlotFromText(slot, text, updateInputValue = true) {
  state[slot] = parseItemName(text);
  if (updateInputValue) {
    document.getElementById(`input-${slot}`).value = text;
  }
  syncSelectsFromState(slot);
  renderAll();
}

function setSlotFromSelects(slot) {
  const preName = document.getElementById(`prefix-${slot}`).value;
  const matName = document.getElementById(`material-${slot}`).value;
  const baseName = document.getElementById(`base-${slot}`).value;
  const sufName = document.getElementById(`suffix-${slot}`).value;

  const unique = UNIQUE_ITEMS.find((u) => u.name === baseName) || null;
  if (unique) {
    state[slot] = {
      raw: unique.name,
      prefix: null,
      material: null,
      base: unique,
      suffix: null,
      unique,
      warnings: [],
      warningCodes: [],
      corrections: [],
      correctionItems: [],
      unrecognized: [],
      confidence: 1,
    };
  } else {
    const prefix = PREFIXES.find((p) => p.name === preName) || null;
    const material = MATERIALS.find((m) => m.name === matName) || null;
    const base = BASE_ITEMS.find((b) => b.name === baseName) || null;
    const suffix = SUFFIXES.find((s) => s.name === sufName) || null;
    const warningCodes = [];
    if (prefix && material) warningCodes.push('stack');
    if (base && base.type === '2h' && suffix?.name === 'of Shielding') warningCodes.push('2hShield');

    state[slot] = {
      raw: buildItemName({ prefix, material, base, suffix, unique: null }),
      prefix,
      material,
      base,
      suffix,
      unique: null,
      warnings: [],
      warningCodes,
      corrections: [],
      correctionItems: [],
      unrecognized: [],
      confidence: base ? 1 : 0.4,
    };
  }

  document.getElementById(`input-${slot}`).value = buildItemName(state[slot]);
  syncSelectsFromState(slot);
  renderAll();
}

function closeAutocomplete(slot) {
  const list = document.getElementById(`listbox-${slot}`);
  const input = document.getElementById(`input-${slot}`);
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  activeIndex[slot] = -1;
}

function openAutocomplete(slot, query) {
  const list = document.getElementById(`listbox-${slot}`);
  const input = document.getElementById(`input-${slot}`);
  const suggestions = getAutocompleteSuggestions(query, 8);
  currentSuggestions[slot] = suggestions;
  activeIndex[slot] = -1;

  if (!suggestions.length) {
    closeAutocomplete(slot);
    return;
  }

  list.innerHTML = suggestions.map((s, idx) => `
    <li class="autocomplete-item" role="option" id="opt-${slot}-${idx}" aria-selected="false" data-idx="${idx}">
      <span>${escapeHtml(s.text)}</span>
      <span class="ac-tag">${escapeHtml(localizeTag(s.tag))}</span>
    </li>
  `).join('');

  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function highlightAutocomplete(slot, nextIdx) {
  const list = document.getElementById(`listbox-${slot}`);
  const items = list.querySelectorAll('.autocomplete-item');
  if (!items.length) return;

  items.forEach((item, i) => {
    item.setAttribute('aria-selected', i === nextIdx ? 'true' : 'false');
  });
  activeIndex[slot] = nextIdx;
}

function bindSlotEvents(slot) {
  const input = document.getElementById(`input-${slot}`);
  const list = document.getElementById(`listbox-${slot}`);

  input.addEventListener('input', () => {
    setSlotFromText(slot, input.value, false);
    openAutocomplete(slot, input.value);
  });

  input.addEventListener('focus', () => {
    openAutocomplete(slot, input.value);
  });

  input.addEventListener('keydown', (e) => {
    const items = currentSuggestions[slot];
    if (e.key === 'ArrowDown') {
      if (list.hidden) openAutocomplete(slot, input.value);
      e.preventDefault();
      if (items.length) highlightAutocomplete(slot, (activeIndex[slot] + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (items.length) highlightAutocomplete(slot, (activeIndex[slot] - 1 + items.length) % items.length);
    } else if (e.key === 'Enter' && !list.hidden && activeIndex[slot] >= 0) {
      e.preventDefault();
      const chosen = items[activeIndex[slot]];
      if (chosen) {
        setSlotFromText(slot, chosen.text);
        closeAutocomplete(slot);
      }
    } else if (e.key === 'Escape') {
      closeAutocomplete(slot);
    }
  });

  input.addEventListener('blur', () => {
    setTimeout(() => closeAutocomplete(slot), 150);
  });

  list.addEventListener('mousedown', (e) => {
    const option = e.target.closest('.autocomplete-item');
    if (!option) return;
    e.preventDefault();
    const chosen = currentSuggestions[slot][Number(option.dataset.idx)];
    if (chosen) {
      setSlotFromText(slot, chosen.text);
      closeAutocomplete(slot);
    }
  });

  for (const part of ['prefix', 'material', 'base', 'suffix']) {
    document.getElementById(`${part}-${slot}`).addEventListener('change', () => {
      setSlotFromSelects(slot);
    });
  }
}

function init() {
  applyStaticTranslations();
  populateSelects('a');
  populateSelects('b');
  renderSamples();
  bindSlotEvents('a');
  bindSlotEvents('b');

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  document.getElementById('samplesContainer').addEventListener('click', (e) => {
    const btn = e.target.closest('.sample-chip');
    if (!btn) return;
    const pair = SAMPLE_PAIRS[Number(btn.dataset.sampleIdx)];
    if (!pair) return;
    setSlotFromText('a', pair.a);
    setSlotFromText('b', pair.b);
  });

  document.addEventListener('click', (e) => {
    const fixBtn = e.target.closest('.apply-fix-btn');
    if (fixBtn) {
      setSlotFromText(fixBtn.dataset.slot, fixBtn.dataset.canonical);
      return;
    }

    const clearBtn = e.target.closest('.clear-slot-btn');
    if (clearBtn) {
      setSlotFromText(clearBtn.dataset.slot, '');
    }
  });

  document.getElementById('swapBtn').addEventListener('click', () => {
    const aText = document.getElementById('input-a').value;
    const bText = document.getElementById('input-b').value;
    setSlotFromText('a', bText);
    setSlotFromText('b', aText);
  });

  document.getElementById('clearAllBtn').addEventListener('click', () => {
    setSlotFromText('a', '');
    setSlotFromText('b', '');
  });

  document.getElementById('input-a').value = SAMPLE_PAIRS[0].a;
  document.getElementById('input-b').value = SAMPLE_PAIRS[0].b;
  syncSelectsFromState('a');
  syncSelectsFromState('b');
  renderAll();
}

init();
