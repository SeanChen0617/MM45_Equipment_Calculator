// Might and Magic IV & V (World of Xeen: Clouds of Xeen / Darkside of Xeen)
// 裝備資料表：材質、前綴（元素/屬性）、後綴（屠殺/屬性/特殊效果）、基底武器與防具/飾品、神器、職業定義。
// 數值參考 World of Xeen 經典資料整理；若部分衍生詞綴為估算值會於 note 標註。

export const CLASSES = [
  { id: 'Kn', en: 'Knight', zh: '騎士', short: '騎' },
  { id: 'Pa', en: 'Paladin', zh: '聖騎士', short: '聖' },
  { id: 'Ar', en: 'Archer', zh: '弓箭手', short: '弓' },
  { id: 'Cl', en: 'Cleric', zh: '牧師', short: '牧' },
  { id: 'So', en: 'Sorcerer', zh: '法師', short: '法' },
  { id: 'Ro', en: 'Robber', zh: '盜賊', short: '盜' },
  { id: 'Ni', en: 'Ninja', zh: '忍者', short: '忍' },
  { id: 'Ba', en: 'Barbarian', zh: '野蠻人', short: '蠻' },
  { id: 'Dr', en: 'Druid', zh: '德魯伊', short: '德' },
  { id: 'Ra', en: 'Ranger', zh: '遊俠', short: '遊' },
];

export const ALL_CLASS_IDS = CLASSES.map((c) => c.id);

export const STAT_KEYS = [
  { key: 'might', en: 'Might', zh: '力量' },
  { key: 'intellect', en: 'Intellect', zh: '智力' },
  { key: 'personality', en: 'Personality', zh: '個性' },
  { key: 'endurance', en: 'Endurance', zh: '耐力' },
  { key: 'speed', en: 'Speed', zh: '速度' },
  { key: 'accuracy', en: 'Accuracy', zh: '準確' },
  { key: 'luck', en: 'Luck', zh: '幸運' },
];

export const RESIST_KEYS = [
  { key: 'fire', en: 'Fire', zh: '火焰抗性' },
  { key: 'cold', en: 'Cold', zh: '冰冷抗性' },
  { key: 'electric', en: 'Electric', zh: '電擊抗性' },
  { key: 'poison', en: 'Poison', zh: '毒/酸抗性' },
  { key: 'energy', en: 'Energy', zh: '能量抗性' },
  { key: 'magic', en: 'Magic', zh: '魔法抗性' },
];

// 材質表（Weapons: toHit / damage；Armor: ac；valueMult: 價格倍率）
export const MATERIALS = [
  { name: 'Leather', zh: '皮革', toHit: -4, damage: -6, ac: 0, valueMult: 0.25, tier: 1 },
  { name: 'Wood', zh: '木製', toHit: -3, damage: -3, ac: -3, valueMult: 0.5, tier: 1 },
  { name: 'Brass', zh: '黃銅', toHit: 3, damage: -4, ac: -2, valueMult: 0.5, tier: 2 },
  { name: 'Bronze', zh: '青銅', toHit: 2, damage: -2, ac: -1, valueMult: 0.75, tier: 2 },
  { name: 'Glass', zh: '玻璃', toHit: 0, damage: 0, ac: 0, valueMult: 2, tier: 3 },
  { name: 'Coral', zh: '珊瑚', toHit: 1, damage: 1, ac: 1, valueMult: 3, tier: 3 },
  { name: 'Crystal', zh: '水晶', toHit: 1, damage: 1, ac: 1, valueMult: 4, tier: 4 },
  { name: 'Iron', zh: '鐵', toHit: 1, damage: 2, ac: 1, valueMult: 1, tier: 4 },
  { name: 'Lapis', zh: '青金石', toHit: 2, damage: 2, ac: 2, valueMult: 10, tier: 5 },
  { name: 'Pearl', zh: '珍珠', toHit: 2, damage: 2, ac: 2, valueMult: 15, tier: 5 },
  { name: 'Amber', zh: '琥珀', toHit: 3, damage: 3, ac: 3, valueMult: 20, tier: 6 },
  { name: 'Silver', zh: '白銀', toHit: 2, damage: 4, ac: 2, valueMult: 5, tier: 6 },
  { name: 'Ebony', zh: '黑檀', toHit: 4, damage: 4, ac: 4, valueMult: 25, tier: 7 },
  { name: 'Steel', zh: '鋼鐵', toHit: 3, damage: 6, ac: 4, valueMult: 3, tier: 7 },
  { name: 'Quartz', zh: '石英', toHit: 5, damage: 5, ac: 5, valueMult: 50, tier: 8 },
  { name: 'Gold', zh: '黃金', toHit: 8, damage: 6, ac: 4, valueMult: 10, tier: 8 },
  { name: 'Platinum', zh: '白金', toHit: 6, damage: 10, ac: 8, valueMult: 50, tier: 9 },
  { name: 'Ruby', zh: '紅寶石', toHit: 6, damage: 12, ac: 10, valueMult: 60, tier: 10 },
  { name: 'Emerald', zh: '祖母綠', toHit: 7, damage: 15, ac: 12, valueMult: 70, tier: 11 },
  { name: 'Sapphire', zh: '藍寶石', toHit: 8, damage: 20, ac: 14, valueMult: 80, tier: 12 },
  { name: 'Diamond', zh: '鑽石', toHit: 9, damage: 30, ac: 16, valueMult: 90, tier: 13 },
  { name: 'Obsidian', zh: '黑曜石', toHit: 10, damage: 50, ac: 20, valueMult: 100, tier: 14 },
];

// 元素 / 屬性 / 特殊前綴
// 注意：在 Xeen 中，元素前綴放在防具/飾品上會提供對應抗性，放在武器上會附加對應元素傷害
export const PREFIXES = [
  // Fire
  { name: 'Burning', zh: '燃燒', category: 'element', resists: { fire: 5 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '1d3', avgBonus: 2 }, valueAdd: 250 },
  { name: 'Fiery', zh: '熾熱', category: 'element', resists: { fire: 7 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '1d4', avgBonus: 2.5 }, valueAdd: 350 },
  { name: 'Pyric', zh: '烈焰', category: 'element', resists: { fire: 9 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '1d6', avgBonus: 3.5 }, valueAdd: 500 },
  { name: 'Fuming', zh: '冒煙', category: 'element', resists: { fire: 12 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '2d3', avgBonus: 4 }, valueAdd: 700 },
  { name: 'Flaming', zh: '火焰', category: 'element', resists: { fire: 15 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 1000 },
  { name: 'Seething', zh: '沸騰', category: 'element', resists: { fire: 20 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '2d5', avgBonus: 6 }, valueAdd: 1500 },
  { name: 'Blazing', zh: '烈火', category: 'element', resists: { fire: 25 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '2d6', avgBonus: 7 }, valueAdd: 2500 },
  { name: 'Scorching', zh: '灼燒', category: 'element', resists: { fire: 30 }, weaponElem: { type: 'Fire', label: '火焰傷害', bonusDice: '3d6', avgBonus: 10.5 }, valueAdd: 4000 },

  // Cold
  { name: 'Icy', zh: '冰冷', category: 'element', resists: { cold: 5 }, weaponElem: { type: 'Cold', label: '冰冷傷害', bonusDice: '1d3', avgBonus: 2 }, valueAdd: 250 },
  { name: 'Frost', zh: '寒霜', category: 'element', resists: { cold: 10 }, weaponElem: { type: 'Cold', label: '冰冷傷害', bonusDice: '1d6', avgBonus: 3.5 }, valueAdd: 600 },
  { name: 'Freezing', zh: '凍結', category: 'element', resists: { cold: 15 }, weaponElem: { type: 'Cold', label: '冰冷傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 1000 },
  { name: 'Cold', zh: '嚴寒', category: 'element', resists: { cold: 20 }, weaponElem: { type: 'Cold', label: '冰冷傷害', bonusDice: '2d5', avgBonus: 6 }, valueAdd: 1500 },
  { name: 'Cryo', zh: '極凍', category: 'element', resists: { cold: 25 }, weaponElem: { type: 'Cold', label: '冰冷傷害', bonusDice: '2d6', avgBonus: 7 }, valueAdd: 2500 },

  // Electric
  { name: 'Flickering', zh: '微閃', category: 'element', resists: { electric: 5 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '1d3', avgBonus: 2 }, valueAdd: 250 },
  { name: 'Sparking', zh: '火花', category: 'element', resists: { electric: 7 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '1d4', avgBonus: 2.5 }, valueAdd: 350 },
  { name: 'Static', zh: '靜電', category: 'element', resists: { electric: 9 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '1d6', avgBonus: 3.5 }, valueAdd: 500 },
  { name: 'Flashing', zh: '閃光', category: 'element', resists: { electric: 12 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '2d3', avgBonus: 4 }, valueAdd: 700 },
  { name: 'Shocking', zh: '震擊', category: 'element', resists: { electric: 15 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 1000 },
  { name: 'Electric', zh: '雷電', category: 'element', resists: { electric: 20 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '2d5', avgBonus: 6 }, valueAdd: 1500 },
  { name: 'Dyna', zh: '強電', category: 'element', resists: { electric: 25 }, weaponElem: { type: 'Electric', label: '電擊傷害', bonusDice: '2d6', avgBonus: 7 }, valueAdd: 2500 },

  // Poison / Acid
  { name: 'Acidic', zh: '酸蝕', category: 'element', resists: { poison: 10 }, weaponElem: { type: 'Acid/Poison', label: '毒/酸傷害', bonusDice: '1d6', avgBonus: 3.5 }, valueAdd: 600 },
  { name: 'Venomous', zh: '劇毒', category: 'element', resists: { poison: 15 }, weaponElem: { type: 'Acid/Poison', label: '毒/酸傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 1000 },
  { name: 'Poisonous', zh: '猛毒', category: 'element', resists: { poison: 20 }, weaponElem: { type: 'Acid/Poison', label: '毒/酸傷害', bonusDice: '2d5', avgBonus: 6 }, valueAdd: 1500 },
  { name: 'Toxic', zh: '毒瘴', category: 'element', resists: { poison: 25 }, weaponElem: { type: 'Acid/Poison', label: '毒/酸傷害', bonusDice: '2d6', avgBonus: 7 }, valueAdd: 2500 },
  { name: 'Noxious', zh: '腐毒', category: 'element', resists: { poison: 40 }, weaponElem: { type: 'Acid/Poison', label: '毒/酸傷害', bonusDice: '3d6', avgBonus: 10.5 }, valueAdd: 5000 },

  // Energy
  { name: 'Glowing', zh: '微光', category: 'element', resists: { energy: 5 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '1d3', avgBonus: 2 }, valueAdd: 250 },
  { name: 'Incandescent', zh: '熾白', category: 'element', resists: { energy: 7 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '1d4', avgBonus: 2.5 }, valueAdd: 350 },
  { name: 'Dense', zh: '高密', category: 'element', resists: { energy: 9 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '1d6', avgBonus: 3.5 }, valueAdd: 500 },
  { name: 'Sonic', zh: '音波', category: 'element', resists: { energy: 11 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '2d3', avgBonus: 4 }, valueAdd: 650 },
  { name: 'Power', zh: '強力', category: 'element', stats: { might: 30 }, resists: { energy: 13 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 3500, note: 'Power 在不同詞綴表也可能代表 +30 力量或 +13 能量抗性' },
  { name: 'Thermal', zh: '熱能', category: 'element', resists: { energy: 15 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '2d4', avgBonus: 5 }, valueAdd: 1000 },
  { name: 'Radiating', zh: '輻射', category: 'element', resists: { energy: 20 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '2d5', avgBonus: 6 }, valueAdd: 1500 },
  { name: 'Kinetic', zh: '動能', category: 'element', resists: { energy: 25 }, weaponElem: { type: 'Energy', label: '能量傷害', bonusDice: '2d6', avgBonus: 7 }, valueAdd: 2500 },

  // Magic
  { name: 'Mystic', zh: '神秘', category: 'element', resists: { magic: 5 }, valueAdd: 300 },
  { name: 'Magical', zh: '魔法', category: 'element', resists: { magic: 10 }, valueAdd: 800 },

  // Might progression (verified Xeen values)
  { name: 'Might', zh: '力量', category: 'stat', stats: { might: 2 }, valueAdd: 200 },
  { name: 'Strength', zh: '強健', category: 'stat', stats: { might: 3 }, valueAdd: 300 },
  { name: 'Warrior', zh: '戰士', category: 'stat', stats: { might: 5 }, valueAdd: 500 },
  { name: 'Ogre', zh: '食人魔', category: 'stat', stats: { might: 8 }, valueAdd: 800 },
  { name: 'Giant', zh: '巨人', category: 'stat', stats: { might: 12 }, valueAdd: 1200 },
  { name: 'Thunder', zh: '雷霆', category: 'stat', stats: { might: 17 }, valueAdd: 1700 },
  { name: 'Force', zh: '原力', category: 'stat', stats: { might: 23 }, valueAdd: 2300 },
  { name: 'Dragon', zh: '巨龍', category: 'stat', stats: { might: 38 }, valueAdd: 4000 },
  { name: 'Photon', zh: '光子', category: 'stat', stats: { might: 47 }, valueAdd: 5500 },

  // Intellect
  { name: 'Clever', zh: '聰穎', category: 'stat', stats: { intellect: 2 }, valueAdd: 200 },
  { name: 'Mind', zh: '心智', category: 'stat', stats: { intellect: 3 }, valueAdd: 300 },
  { name: 'Sage', zh: '賢者', category: 'stat', stats: { intellect: 5 }, valueAdd: 500 },
  { name: 'Thought', zh: '思維', category: 'stat', stats: { intellect: 8 }, valueAdd: 800 },
  { name: 'Knowledge', zh: '學識', category: 'stat', stats: { intellect: 12 }, valueAdd: 1200 },
  { name: 'Intellect', zh: '智慧', category: 'stat', stats: { intellect: 17 }, valueAdd: 1700 },
  { name: 'Wisdom', zh: '睿智', category: 'stat', stats: { intellect: 23 }, valueAdd: 2300 },
  { name: 'Genius', zh: '天才', category: 'stat', stats: { intellect: 30 }, valueAdd: 3200 },

  // Personality
  { name: 'Buddy', zh: '友善', category: 'stat', stats: { personality: 2 }, valueAdd: 200 },
  { name: 'Friendship', zh: '友誼', category: 'stat', stats: { personality: 3 }, valueAdd: 300 },
  { name: 'Charm', zh: '魅力', category: 'stat', stats: { personality: 5 }, valueAdd: 500 },
  { name: 'Personality', zh: '人格', category: 'stat', stats: { personality: 8 }, valueAdd: 800 },
  { name: 'Charisma', zh: '領袖', category: 'stat', stats: { personality: 12 }, valueAdd: 1200 },
  { name: 'Leadership', zh: '統御', category: 'stat', stats: { personality: 17 }, valueAdd: 1700 },
  { name: 'Ego', zh: '自我', category: 'stat', stats: { personality: 23 }, valueAdd: 2300 },
  { name: 'Holy', zh: '神聖', category: 'stat', stats: { personality: 30 }, valueAdd: 3200 },

  // Endurance
  { name: 'Vigor', zh: '活力', category: 'stat', stats: { endurance: 2 }, valueAdd: 200 },
  { name: 'Health', zh: '健康', category: 'stat', stats: { endurance: 3 }, valueAdd: 300 },
  { name: 'Life', zh: '生命', category: 'stat', stats: { endurance: 5 }, valueAdd: 500 },
  { name: 'Troll', zh: '巨魔', category: 'stat', stats: { endurance: 8 }, valueAdd: 800 },
  { name: 'Vampyric', zh: '吸血', category: 'stat', stats: { endurance: 12 }, specials: ['攻擊時可能具吸血/耐力強化效果（依原版詞綴分類）'], valueAdd: 1400 },
  { name: 'Endurance', zh: '耐力', category: 'stat', stats: { endurance: 17 }, valueAdd: 1700 },
  { name: 'Tough', zh: '堅韌', category: 'stat', stats: { endurance: 23 }, valueAdd: 2300 },

  // Speed
  { name: 'Quick', zh: '敏捷', category: 'stat', stats: { speed: 2 }, valueAdd: 200 },
  { name: 'Swift', zh: '迅捷', category: 'stat', stats: { speed: 3 }, valueAdd: 300 },
  { name: 'Fast', zh: '快速', category: 'stat', stats: { speed: 5 }, valueAdd: 500 },
  { name: 'Rapid', zh: '急速', category: 'stat', stats: { speed: 8 }, valueAdd: 800 },
  { name: 'Speed', zh: '速度', category: 'stat', stats: { speed: 12 }, valueAdd: 1200 },
  { name: 'Wind', zh: '疾風', category: 'stat', stats: { speed: 17 }, valueAdd: 1700 },
  { name: 'Accelerator', zh: '加速', category: 'stat', stats: { speed: 23 }, valueAdd: 2300 },
  { name: 'Velocity', zh: '光速', category: 'stat', stats: { speed: 30 }, valueAdd: 3200 },

  // Accuracy
  { name: 'Sharp', zh: '鋒利', category: 'stat', stats: { accuracy: 2 }, valueAdd: 200 },
  { name: 'Accurate', zh: '精準', category: 'stat', stats: { accuracy: 3 }, valueAdd: 300 },
  { name: 'Marksman', zh: '神射', category: 'stat', stats: { accuracy: 5 }, valueAdd: 500 },
  { name: 'Precision', zh: '精密', category: 'stat', stats: { accuracy: 15 }, valueAdd: 1500 },
  { name: 'True', zh: '真實', category: 'stat', stats: { accuracy: 20 }, valueAdd: 2000 },
  { name: 'Exacto', zh: '絕對準確', category: 'stat', stats: { accuracy: 30 }, valueAdd: 3000 },

  // Luck
  { name: 'Chance', zh: '機會', category: 'stat', stats: { luck: 2 }, valueAdd: 200 },
  { name: 'Fortune', zh: '好運', category: 'stat', stats: { luck: 3 }, valueAdd: 300 },
  { name: 'Winner', zh: '贏家', category: 'stat', stats: { luck: 5 }, valueAdd: 500 },
  { name: 'Luck', zh: '幸運', category: 'stat', stats: { luck: 8 }, valueAdd: 800 },
  { name: 'Gambler', zh: '賭徒', category: 'stat', stats: { luck: 12 }, valueAdd: 1200 },
  { name: 'Leprechaun', zh: '妖精', category: 'stat', stats: { luck: 17 }, valueAdd: 1700 },

  // Special combat prefixes
  { name: 'Vampiric', zh: '吸血鬼', category: 'special', specials: ['吸取敵人生命力（依傷害回血）'], valueAdd: 2000 },
  { name: 'Mighty', zh: '強大', category: 'stat', stats: { might: 5 }, valueAdd: 500 },
  { name: 'Wise', zh: '明智', category: 'stat', stats: { intellect: 5 }, valueAdd: 500 },
  { name: 'Healthy', zh: '強壯', category: 'stat', stats: { endurance: 5 }, valueAdd: 500 },
  { name: 'Lucky', zh: '幸運', category: 'stat', stats: { luck: 5 }, valueAdd: 500 },
  { name: 'Divine', zh: '神聖', category: 'special', stats: { personality: 15, luck: 10 }, ac: 4, valueAdd: 4000 },
  { name: 'Protector', zh: '守護者', category: 'special', ac: 5, valueAdd: 1200 },
];

// 後綴表（含 Slayer/Eater 3倍傷害詞綴、屬性後綴、防禦/功能後綴）
export const SUFFIXES = [
  // Slayer / Eater (3x damage vs enemy family)
  { name: 'of Undead Eater', zh: '噬不死', category: 'slayer', slayer: { target: '不死族 (Undead)', mult: 3 }, valueAdd: 2000 },
  { name: 'of Undead Slayer', zh: '屠不死', category: 'slayer', slayer: { target: '不死族 (Undead)', mult: 3 }, valueAdd: 2000 },
  { name: 'of Dragon Slayer', zh: '屠龍者', category: 'slayer', slayer: { target: '龍族 (Dragons)', mult: 3 }, valueAdd: 3000 },
  { name: 'of Orc Bane', zh: '獸人剋星', category: 'slayer', slayer: { target: '獸人/哥布林 (Orcs/Goblins)', mult: 3 }, valueAdd: 1500 },
  { name: 'of Demon Slaying', zh: '斬魔', category: 'slayer', slayer: { target: '惡魔 (Demons)', mult: 3 }, valueAdd: 2500 },
  { name: 'of Demon Slayer', zh: '屠魔者', category: 'slayer', slayer: { target: '惡魔 (Demons)', mult: 3 }, valueAdd: 2500 },
  { name: 'of Bug Swatter', zh: '滅蟲', category: 'slayer', slayer: { target: '昆蟲類 (Insects)', mult: 3 }, valueAdd: 1200 },
  { name: 'of Giant Killer', zh: '殺巨人', category: 'slayer', slayer: { target: '巨人族 (Giants)', mult: 3 }, valueAdd: 2000 },
  { name: 'of Golem Crusher', zh: '碎魔像', category: 'slayer', slayer: { target: '魔像 (Golems)', mult: 3 }, valueAdd: 2000 },
  { name: 'of Beast Bashing', zh: '痛擊野獸', category: 'slayer', slayer: { target: '野獸 (Beasts)', mult: 3 }, valueAdd: 1500 },
  { name: 'of Troll Butcher', zh: '屠巨魔', category: 'slayer', slayer: { target: '巨魔 (Trolls)', mult: 3 }, valueAdd: 1800 },
  { name: 'of Monster Mash', zh: '碎怪', category: 'slayer', slayer: { target: '特定怪物群', mult: 3 }, valueAdd: 1800 },
  { name: 'of Slayer', zh: '殺戮者', category: 'slayer', slayer: { target: '特定種族 (Slayer)', mult: 3 }, valueAdd: 2200 },

  // Stat suffixes
  { name: 'of Might', zh: '之力', category: 'stat', stats: { might: 2 }, valueAdd: 200 },
  { name: 'of Strength', zh: '之強健', category: 'stat', stats: { might: 3 }, valueAdd: 300 },
  { name: 'of the Warrior', zh: '戰士之', category: 'stat', stats: { might: 5 }, valueAdd: 500 },
  { name: 'of the Ogre', zh: '食人魔之', category: 'stat', stats: { might: 8 }, valueAdd: 800 },
  { name: 'of the Giant', zh: '巨人之', category: 'stat', stats: { might: 12 }, valueAdd: 1200 },
  { name: 'of Thunder', zh: '之雷霆', category: 'stat', stats: { might: 17 }, valueAdd: 1700 },
  { name: 'of Force', zh: '之原力', category: 'stat', stats: { might: 23 }, specials: ['附帶強力擊退效果'], valueAdd: 2500 },
  { name: 'of Power', zh: '之強力', category: 'stat', stats: { might: 30 }, valueAdd: 3200 },
  { name: 'of the Dragon', zh: '巨龍之', category: 'stat', stats: { might: 38 }, valueAdd: 4500 },
  { name: 'of Photon', zh: '之光子', category: 'stat', stats: { might: 47 }, valueAdd: 6000 },

  { name: 'of Intellect', zh: '之智慧', category: 'stat', stats: { intellect: 17 }, valueAdd: 1700 },
  { name: 'of Wisdom', zh: '之睿智', category: 'stat', stats: { intellect: 23 }, valueAdd: 2300 },
  { name: 'of the Sage', zh: '賢者之', category: 'stat', stats: { intellect: 5 }, valueAdd: 500 },
  { name: 'of Knowledge', zh: '之學識', category: 'stat', stats: { intellect: 12 }, valueAdd: 1200 },

  { name: 'of Personality', zh: '之人格', category: 'stat', stats: { personality: 8 }, valueAdd: 800 },
  { name: 'of Charisma', zh: '之魅力', category: 'stat', stats: { personality: 12 }, valueAdd: 1200 },
  { name: 'of Leadership', zh: '之統御', category: 'stat', stats: { personality: 17 }, valueAdd: 1700 },

  { name: 'of Endurance', zh: '之耐力', category: 'stat', stats: { endurance: 17 }, valueAdd: 1700 },
  { name: 'of Health', zh: '之健康', category: 'stat', stats: { endurance: 3 }, valueAdd: 300 },
  { name: 'of Life', zh: '之生命', category: 'stat', stats: { endurance: 5 }, specials: ['提升生命上限 / 生存力'], valueAdd: 600 },

  { name: 'of Speed', zh: '之速度', category: 'stat', stats: { speed: 12 }, specials: ['加快攻擊恢復速度'], valueAdd: 1400 },
  { name: 'of Swiftness', zh: '之迅捷', category: 'stat', stats: { speed: 5 }, specials: ['加快出手速度'], valueAdd: 600 },

  { name: 'of Accuracy', zh: '之準確', category: 'stat', stats: { accuracy: 5 }, toHit: 2, valueAdd: 600 },
  { name: 'of Precision', zh: '之精密', category: 'stat', stats: { accuracy: 15 }, valueAdd: 1500 },
  { name: 'of True', zh: '之真實', category: 'stat', stats: { accuracy: 20 }, valueAdd: 2000 },
  { name: 'of Exacto', zh: '之絕對準確', category: 'stat', stats: { accuracy: 30 }, valueAdd: 3000 },

  { name: 'of Luck', zh: '之幸運', category: 'stat', stats: { luck: 8 }, valueAdd: 800 },
  { name: 'of Fortune', zh: '之好運', category: 'stat', stats: { luck: 3 }, valueAdd: 300 },

  // Defensive / Utility suffixes
  { name: 'of Protection', zh: '之防護', category: 'utility', ac: 5, valueAdd: 1000 },
  { name: 'of Defense', zh: '之防禦', category: 'utility', ac: 4, valueAdd: 800 },
  { name: 'of Shielding', zh: '之護盾', category: 'utility', ac: 6, valueAdd: 1200 },
  { name: 'of Wizardry', zh: '之巫術', category: 'utility', stats: { intellect: 8, personality: 8 }, specials: ['增加法術點數 (SP) 與施法能力'], valueAdd: 2000 },
  { name: 'of Magic', zh: '之魔法', category: 'utility', resists: { magic: 10 }, specials: ['提升魔法抗性 / 法術相關加成'], valueAdd: 1500 },
  { name: 'of Thievery', zh: '之竊盜', category: 'utility', specials: ['提升開鎖與解除陷阱技能 (Thievery)'], valueAdd: 1000 },
  { name: 'of Recovery', zh: '之回復', category: 'utility', specials: ['加快攻擊恢復速度'], valueAdd: 1200 },
  { name: 'of Vampirism', zh: '之吸血', category: 'utility', specials: ['吸取敵人生命值'], valueAdd: 2000 },
  { name: 'of Resistance', zh: '之抗性', category: 'utility', resists: { fire: 10, cold: 10, electric: 10, poison: 10 }, valueAdd: 2200 },
  { name: 'of the Gods', zh: '諸神之', category: 'utility', stats: { might: 10, intellect: 10, personality: 10, endurance: 10, speed: 10, accuracy: 10, luck: 10 }, valueAdd: 8000 },
];

// 基底裝備表
// type: '1h' | '2h' | 'missile' | 'armor' | 'shield' | 'helm' | 'gauntlets' | 'boots' | 'cloak' | 'accessory'
export const BASE_ITEMS = [
  // One-Handed Weapons
  { name: 'Club', zh: '木棒', type: '1h', slotLabel: '單手武器', damage: '1d3', cost: 1, classes: ALL_CLASS_IDS },
  { name: 'Dagger', zh: '匕首', type: '1h', slotLabel: '單手武器', damage: '2d2', cost: 8, classes: ALL_CLASS_IDS.filter((c) => c !== 'Cl') },
  { name: 'Hand Axe', zh: '手斧', type: '1h', slotLabel: '單手武器', damage: '2d3', cost: 10, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So'].includes(c)) },
  { name: 'Cudgel', zh: '短棍', type: '1h', slotLabel: '單手武器', damage: '1d6', cost: 15, classes: ALL_CLASS_IDS.filter((c) => c !== 'So') },
  { name: 'Short Sword', zh: '短劍', type: '1h', slotLabel: '單手武器', damage: '2d3', cost: 20, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ni', 'Ba', 'Ra'] },
  { name: 'Cutlass', zh: '彎刀', type: '1h', slotLabel: '單手武器', damage: '2d4', cost: 40, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Sabre', zh: '軍刀', type: '1h', slotLabel: '單手武器', damage: '4d2', cost: 60, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Scimitar', zh: '土耳其彎刀', type: '1h', slotLabel: '單手武器', damage: '2d5', cost: 80, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Long Sword', zh: '長劍', type: '1h', slotLabel: '單手武器', damage: '3d3', cost: 80, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ra'] },
  { name: 'Broad Sword', zh: '闊劍', type: '1h', slotLabel: '單手武器', damage: '3d4', cost: 100, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Flail', zh: '連枷', type: '1h', slotLabel: '單手武器', damage: '1d10', cost: 100, classes: ALL_CLASS_IDS.filter((c) => c !== 'So') },
  { name: 'Mace', zh: '釘頭錘', type: '1h', slotLabel: '單手武器', damage: '2d4', cost: 50, classes: ALL_CLASS_IDS.filter((c) => c !== 'So') },
  { name: 'Katana', zh: '武士刀', type: '1h', slotLabel: '單手武器', damage: '4d3', cost: 150, classes: ['Kn', 'Pa', 'Ni'] },
  { name: 'Wakazashi', zh: '脇差', type: '1h', slotLabel: '單手武器', damage: '3d3', cost: 60, classes: ['Kn', 'Pa', 'Ni'] },
  { name: 'Spear', zh: '長矛', type: '1h', slotLabel: '單手武器', damage: '1d9', cost: 25, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So'].includes(c)) },
  { name: 'Hammer', zh: '戰錘', type: '1h', slotLabel: '單手武器', damage: '2d5', cost: 120, classes: ['Kn', 'Pa', 'Cl', 'Ba', 'Ra'] },

  // Two-Handed Weapons
  { name: 'Staff', zh: '法杖', type: '2h', slotLabel: '雙手武器', damage: '2d4', cost: 40, classes: ALL_CLASS_IDS },
  { name: 'Glaive', zh: '長刀', type: '2h', slotLabel: '雙手武器', damage: '4d3', cost: 80, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },
  { name: 'Battle Axe', zh: '戰斧', type: '2h', slotLabel: '雙手武器', damage: '3d5', cost: 100, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Grand Axe', zh: '巨戰斧', type: '2h', slotLabel: '雙手武器', damage: '3d6', cost: 200, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Bardiche', zh: '長柄斧', type: '2h', slotLabel: '雙手武器', damage: '4d4', cost: 200, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },
  { name: 'Halberd', zh: '戟', type: '2h', slotLabel: '雙手武器', damage: '3d6', cost: 250, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So'].includes(c)) },
  { name: 'Great Axe', zh: '大巨斧', type: '2h', slotLabel: '雙手武器', damage: '3d7', cost: 300, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Ba', 'Ra'] },
  { name: 'Flamberge', zh: '焰形雙手劍', type: '2h', slotLabel: '雙手武器', damage: '4d5', cost: 400, classes: ['Kn', 'Pa', 'Ar', 'Ra'] },

  // Missile Weapons
  { name: 'Sling', zh: '投石索', type: 'missile', slotLabel: '遠程武器', damage: '2d2', cost: 15, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },
  { name: 'Short Bow', zh: '短弓', type: 'missile', slotLabel: '遠程武器', damage: '3d2', cost: 25, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },
  { name: 'Crossbow', zh: '十字弓', type: 'missile', slotLabel: '遠程武器', damage: '4d2', cost: 50, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },
  { name: 'Long Bow', zh: '長弓', type: 'missile', slotLabel: '遠程武器', damage: '5d2', cost: 100, classes: ALL_CLASS_IDS.filter((c) => !['Cl', 'So', 'Dr'].includes(c)) },

  // Body Armor
  { name: 'Robes', zh: '長袍', type: 'armor', slotLabel: '身體防具', ac: 2, cost: 20, classes: ALL_CLASS_IDS },
  { name: 'Scale Armor', zh: '鱗甲', type: 'armor', slotLabel: '身體防具', ac: 4, cost: 100, classes: ALL_CLASS_IDS.filter((c) => !['So', 'Dr'].includes(c)) },
  { name: 'Ring Mail', zh: '環甲', type: 'armor', slotLabel: '身體防具', ac: 5, cost: 200, classes: ALL_CLASS_IDS.filter((c) => !['So', 'Ba', 'Dr'].includes(c)) },
  { name: 'Chain Mail', zh: '鎖子甲', type: 'armor', slotLabel: '身體防具', ac: 6, cost: 400, classes: ['Kn', 'Pa', 'Ar', 'Ro', 'Cl', 'Ra'] },
  { name: 'Splint Mail', zh: '板條甲', type: 'armor', slotLabel: '身體防具', ac: 7, cost: 600, classes: ['Kn', 'Pa', 'Cl', 'Ra'] },
  { name: 'Plate Mail', zh: '板甲', type: 'armor', slotLabel: '身體防具', ac: 8, cost: 1000, classes: ['Kn', 'Pa'] },
  { name: 'Plate Armor', zh: '全身板甲', type: 'armor', slotLabel: '身體防具', ac: 10, cost: 2000, classes: ['Kn', 'Pa'] },

  // Shields, Helms, Gauntlets, Boots, Cloaks
  { name: 'Shield', zh: '盾牌', type: 'shield', slotLabel: '盾牌', ac: 4, cost: 100, classes: ['Kn', 'Pa', 'Cl', 'Ro', 'Ba', 'Ra'] },
  { name: 'Helm', zh: '頭盔', type: 'helm', slotLabel: '頭盔', ac: 2, cost: 60, classes: ALL_CLASS_IDS },
  { name: 'Gauntlets', zh: '護手', type: 'gauntlets', slotLabel: '護手', ac: 1, cost: 100, classes: ALL_CLASS_IDS },
  { name: 'Boots', zh: '長靴', type: 'boots', slotLabel: '靴子', ac: 1, cost: 40, classes: ALL_CLASS_IDS },
  { name: 'Cape', zh: '斗篷', type: 'cloak', slotLabel: '披風/斗篷', ac: 1, cost: 200, classes: ALL_CLASS_IDS },
  { name: 'Cloak', zh: '披風', type: 'cloak', slotLabel: '披風/斗篷', ac: 1, cost: 250, classes: ALL_CLASS_IDS },

  // Accessories
  { name: 'Ring', zh: '戒指', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 50, classes: ALL_CLASS_IDS },
  { name: 'Amulet', zh: '護身符', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 100, classes: ALL_CLASS_IDS },
  { name: 'Belt', zh: '腰帶', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 40, classes: ALL_CLASS_IDS },
  { name: 'Broach', zh: '胸針', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 100, classes: ALL_CLASS_IDS },
  { name: 'Medal', zh: '獎章', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 100, classes: ALL_CLASS_IDS },
  { name: 'Charm', zh: '護符', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 150, classes: ALL_CLASS_IDS },
  { name: 'Cameo', zh: '浮雕墜飾', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 150, classes: ALL_CLASS_IDS },
  { name: 'Scarab', zh: '聖甲蟲墜飾', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 200, classes: ALL_CLASS_IDS },
  { name: 'Pendant', zh: '墜飾', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 200, classes: ALL_CLASS_IDS },
  { name: 'Necklace', zh: '項鍊', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 300, classes: ALL_CLASS_IDS },
  { name: 'Orb', zh: '寶珠', type: 'accessory', slotLabel: '飾品', ac: 0, cost: 500, classes: ALL_CLASS_IDS },
];

// 特殊任務 / 神器裝備
export const UNIQUE_ITEMS = [
  {
    name: 'Xeen Slayer Sword',
    zh: '屠欣神劍',
    type: '1h',
    slotLabel: '單手武器（神器）',
    damage: '6d4',
    toHit: 10,
    damageBonus: 10,
    cost: 0,
    isUnique: true,
    classes: ALL_CLASS_IDS,
    specials: [
      '任務神器：擊敗 Lord Xeen 的關鍵武器（全職業可裝備）',
      '對 Xeen 相關最終頭目具決定性傷害效果',
    ],
  },
];

export const SAMPLE_PAIRS = [
  {
    label: '黑曜石闊劍 vs 翡翠焰形雙手劍',
    labelEn: 'Obsidian Broad Sword vs Emerald Flamberge',
    a: 'Obsidian Broad Sword of Dragon Slayer',
    b: 'Emerald Flamberge of the Dragon',
  },
  {
    label: '鑽石全身板甲 vs 火焰鎖子甲',
    labelEn: 'Diamond Plate Armor vs Flaming Chain Mail',
    a: 'Diamond Plate Armor',
    b: 'Flaming Chain Mail of Protection',
  },
  {
    label: '白金武士刀 vs 屠欣神劍',
    labelEn: 'Platinum Katana vs Xeen Slayer Sword',
    a: 'Platinum Katana of Undead Eater',
    b: 'Xeen Slayer Sword',
  },
  {
    label: '藍寶石長弓 vs 雷電十字弓',
    labelEn: 'Sapphire Long Bow vs Electric Crossbow',
    a: 'Sapphire Long Bow of Precision',
    b: 'Electric Crossbow of Speed',
  },
];

export const SLOT_LABELS_EN = {
  '1h': 'One-Handed Weapon',
  '2h': 'Two-Handed Weapon',
  missile: 'Missile Weapon',
  armor: 'Body Armor',
  shield: 'Shield',
  helm: 'Helm',
  gauntlets: 'Gauntlets',
  boots: 'Boots',
  cloak: 'Cloak / Cape',
  accessory: 'Accessory',
  unique1h: 'One-Handed Weapon (Artifact)',
};

export const ELEM_LABELS_EN = {
  '火焰傷害': 'Fire damage',
  '冰冷傷害': 'Cold damage',
  '電擊傷害': 'Electric damage',
  '毒/酸傷害': 'Acid/Poison damage',
  '能量傷害': 'Energy damage',
};

export const SLAYER_TARGETS_EN = {
  '不死族 (Undead)': 'Undead',
  '龍族 (Dragons)': 'Dragons',
  '獸人/哥布林 (Orcs/Goblins)': 'Orcs / Goblins',
  '惡魔 (Demons)': 'Demons',
  '昆蟲類 (Insects)': 'Insects',
  '巨人族 (Giants)': 'Giants',
  '魔像 (Golems)': 'Golems',
  '野獸 (Beasts)': 'Beasts',
  '巨魔 (Trolls)': 'Trolls',
  '特定怪物群': 'Specific monster group',
  '特定種族 (Slayer)': 'Specific family (Slayer)',
};

export const SPECIALS_EN = {
  '攻擊時可能具吸血/耐力強化效果（依原版詞綴分類）': 'May grant life-steal / Endurance boost (per vanilla affix category)',
  '吸取敵人生命力（依傷害回血）': 'Drains enemy HP on hit',
  '附帶強力擊退效果': 'Adds strong knockback effect',
  '提升生命上限 / 生存力': 'Boosts max HP / survivability',
  '加快攻擊恢復速度': 'Improves attack recovery speed',
  '加快出手速度': 'Improves attack speed',
  '增加法術點數 (SP) 與施法能力': 'Increases Spell Points (SP) & spellcasting power',
  '提升魔法抗性 / 法術相關加成': 'Improves Magic resistance / spellcasting bonus',
  '提升開鎖與解除陷阱技能 (Thievery)': 'Boosts Thievery (lockpicking / disarm traps)',
  '吸取敵人生命值': 'Drains enemy HP',
  '任務神器：擊敗 Lord Xeen 的關鍵武器（全職業可裝備）': 'Quest Artifact: Key weapon to defeat Lord Xeen (All classes)',
  '對 Xeen 相關最終頭目具決定性傷害效果': 'Deals decisive damage against Lord Xeen / final bosses',
};

export const NOTES_EN = {
  'Power 在不同詞綴表也可能代表 +30 力量或 +13 能量抗性':
    '"Power" may represent either +30 Might or +13 Energy Resistance depending on the affix table.',
};
