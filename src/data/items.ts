export type BinType = 'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE' | 'SAUVER';

export type RegionId = 'nord' | 'centre' | 'sud';

export type ItemCategoryRow = 'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE_ANTI_GASPI';

export type ArtTemplate =
  | 'small_bottle'
  | 'large_bottle'
  | 'detergent'
  | 'soda_bottle'
  | 'yogurt_cup'
  | 'shampoo'
  | 'lben_bottle'
  | 'plastic_cup'
  | 'plastic_cap'
  | 'oil_jug'
  | 'rigouta_tub'
  | 'citronnade_bottle'
  | 'legmi_bottle'
  | 'clean_box'
  | 'newspaper'
  | 'notebook'
  | 'cereal_box'
  | 'shoe_box'
  | 'paper_bag'
  | 'egg_carton'
  | 'envelope'
  | 'pastry_box'
  | 'cardboard_roll'
  | 'zlabia_bag'
  | 'makroudh_box'
  | 'halwa_box'
  | 'dates_box'
  | 'henna_bag'
  | 'harissa_jar'
  | 'olive_oil_glass'
  | 'lemonade_glass'
  | 'jam_jar'
  | 'honey_jar'
  | 'flower_water'
  | 'olives_jar'
  | 'capers_jar'
  | 'syrup_glass'
  | 'sun_tomato_jar'
  | 'geranium_flask'
  | 'tuna_jar'
  | 'octopus_jar'
  | 'bsissa_jar'
  | 'banana_peel'
  | 'veg_peels'
  | 'orange_peels'
  | 'date_pits'
  | 'olive_pits'
  | 'coffee_grounds'
  | 'egg_shells'
  | 'couscous_leftovers'
  | 'mint_leaves'
  | 'prickly_pear'
  | 'apple_core'
  | 'dry_brick'
  | 'brik_tunis'
  | 'zgougou_shells'
  | 'olive_pomace'
  | 'almond_shells'
  | 'palm_fronds'
  | 'rouz_jerbi'
  | 'dirty_pizza_box'
  | 'ramadan_bread';

export interface WasteItem {
  id: string;
  bin: BinType;
  categoryRow: ItemCategoryRow;
  nameFr: string;
  nameAr: string;
  ruleKey: 'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE' | 'PIEGE' | 'SAUVER';
  template: ArtTemplate;
  regionSpecialty?: RegionId;
  specialtyCityFr?: string;
  specialtyCityAr?: string;
  isTrap?: boolean;
  isSave?: boolean;
}

export const REGIONAL_ECO_FACTS: Record<
  RegionId,
  Array<{ fr: string; ar: string }>
> = {
  nord: [
    {
      fr: 'Le Saviez-Vous ? En Tunisie, 1 bouteille en plastique jetée en mer de Bizerte met plus de 400 ans à se dégrader.',
      ar: 'هل تعلم ؟ قارورة بلاستيك واحدة في بحر بنزرت تستغرق أكثر من 400 سنة للتحلل.',
    },
    {
      fr: 'Le Saviez-Vous ? Pendant le Ramadan, sauver le pain tabouna ou baguette permet d’éviter jusqu’à 900 000 pains gaspillés par jour.',
      ar: 'هل تعلم ؟ إنقاذ الخبز في رمضان يحمي مئات الآلاف من الخبزات من التبذير يوميا.',
    },
    {
      fr: 'Le Saviez-Vous ? Recycler les pots de Rigouta de Béja et flacons d’eau de géranium de Nabeul économise 70% d’énergie industrielle.',
      ar: 'هل تعلم ؟ رسكلة علب ريقوتة باجة وقوارير عطرشة نابل توفر 70% من الطاقة الصناعية.',
    },
  ],
  centre: [
    {
      fr: 'Le Saviez-Vous ? Les grignons d’olives (Fitoura) de Sfax et du Sahel forment un compost naturel exceptionnel pour les oliviers de Kairouan.',
      ar: 'هل تعلم ؟ فيتورة الزيتون بصفاقس والساحل تصنع سمادا طبيعيا ممتازا لزياتين القيروان.',
    },
    {
      fr: 'Le Saviez-Vous ? Une boîte de Makroudh de Kairouan en carton sec est 100% recyclable si elle n’est pas imbibée de sirop gras.',
      ar: 'هل تعلم ؟ علبة مقروض القيروان الكرتونية النظيفة قابلة للرسكلة 100% في حاوية الورق.',
    },
    {
      fr: 'Le Saviez-Vous ? Le verre tunisien (bocaux de câpres, huile d’olive, poulpe de Kerkennah) se recycle à l’infini sans perdre sa qualité.',
      ar: 'هل تعلم ؟ الزجاج التونسي (زيت الزيتون، برطمانات قرقنة) يعاد تدويره إلى ما لا نهاية.',
    },
  ],
  sud: [
    {
      fr: 'Le Saviez-Vous ? Les palmes sèches (Jérid) et noyaux de dattes Deglet Nour de Tozeur enrichissent le sol des oasis contre la désertification.',
      ar: 'هل تعلم ؟ جريد النخيل ونوى دقلة النور بتوزر يحمي تربة الواحات من التصحر.',
    },
    {
      fr: 'Le Saviez-Vous ? Chaque tonne de papier et carton recyclée à Gabès et Djerba sauve 17 arbres et 26 000 litres d’eau précieuse.',
      ar: 'هل تعلم ؟ كل طن من الورق المرسكل في قابس وجربة ينقذ 17 شجرة و26 ألف لتر من الماء.',
    },
    {
      fr: 'Le Saviez-Vous ? Le compostage organique dans les oasis du Sud réduit de 60% le volume des décharges municipales.',
      ar: 'هل تعلم ؟ التسميد العضوي في واحات الجنوب يقلص 60% من حجم المصبات البلدية.',
    },
  ],
};

export const RULE_TEXTS: Record<
  WasteItem['ruleKey'],
  { fr: string; ar: string }
> = {
  PLASTIQUE: {
    fr: 'Vide-la, écrase-la, remets le bouchon : plastique.',
    ar: 'فرّغها، اعصرها و رجّع الغطاء: مكانها البلاستيك.',
  },
  PAPIER: {
    fr: 'Papier et carton propres et secs : papier.',
    ar: 'الورق و الكرتون النظيف و اليابس: مكانو الورق.',
  },
  VERRE: {
    fr: 'Bouteilles et bocaux en verre : verre, sans bouchon ni couvercle.',
    ar: 'القوارير و البرطمانات الزجاجية: الزجاج، بلا غطاء.',
  },
  ORGANIQUE: {
    fr: 'Épluchures, restes de repas, marc de café : organique.',
    ar: 'القشور و بقايا الماكلة و القهوة: عضوي.',
  },
  PIEGE: {
    fr: 'Le gras abîme le papier : le carton souillé va dans Organique, pas Papier !',
    ar: 'الدهن يخرّب الورق: الكرتون المدهون يمشي للعضوي، موش للورق !',
  },
  SAUVER: {
    fr: 'Pain encore bon : sauve-le ou donne-le, ne le jette pas !',
    ar: 'الخبز الصالح: ما ترميهوش، عطيه ولا خزّنو !',
  },
};

// Complete 62-item catalog including all 44 base items + 18 Traditional Regional Specialties (Nord, Centre, Sud)
export const WASTE_ITEMS: WasteItem[] = [
  // PLASTIQUE (13 = 10 base + 3 regional traditional specialties)
  {
    id: 'petite-bouteille-eau',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: "Petite bouteille d'eau",
    nameAr: 'قارورة ماء صغيرة',
    ruleKey: 'PLASTIQUE',
    template: 'small_bottle',
  },
  {
    id: 'bouteille-eau-1-5l',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: "Bouteille d'eau 1,5 L",
    nameAr: 'قارورة ماء 1.5 لتر',
    ruleKey: 'PLASTIQUE',
    template: 'large_bottle',
  },
  {
    id: 'bidon-lessive',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bidon de lessive',
    nameAr: 'بيدون مسحوق غسيل',
    ruleKey: 'PLASTIQUE',
    template: 'detergent',
  },
  {
    id: 'bouteille-soda',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bouteille de soda',
    nameAr: 'قارورة مشروب غازي',
    ruleKey: 'PLASTIQUE',
    template: 'soda_bottle',
  },
  {
    id: 'pot-yaourt',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Pot de yaourt',
    nameAr: 'علبة ياغورت',
    ruleKey: 'PLASTIQUE',
    template: 'yogurt_cup',
  },
  {
    id: 'flacon-shampoing',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Flacon de shampoing',
    nameAr: 'قارورة شامبو',
    ruleKey: 'PLASTIQUE',
    template: 'shampoo',
  },
  {
    id: 'bouteille-lben',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bouteille de lben',
    nameAr: 'قارورة لبن',
    ruleKey: 'PLASTIQUE',
    template: 'lben_bottle',
  },
  {
    id: 'gobelet-plastique',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Gobelet en plastique',
    nameAr: 'كأس بلاستيك',
    ruleKey: 'PLASTIQUE',
    template: 'plastic_cup',
  },
  {
    id: 'bouchon-plastique',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bouchon de bidon',
    nameAr: 'غطاء بيدون بلاستيك',
    ruleKey: 'PLASTIQUE',
    template: 'plastic_cap',
  },
  {
    id: 'bidon-huile-plastique',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bidon alimentaire 5 L',
    nameAr: 'بيدون 5 لتر بلاستيك',
    ruleKey: 'PLASTIQUE',
    template: 'oil_jug',
  },
  {
    id: 'pot-rigouta-beja',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Barquette de Rigouta de Béja',
    nameAr: 'علبة ريقوتة باجة',
    ruleKey: 'PLASTIQUE',
    template: 'rigouta_tub',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Béja (Nord)',
    specialtyCityAr: 'باجة (الشمال)',
  },
  {
    id: 'bidon-citronnade-sahel',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bouteille de Citronnade du Sahel',
    nameAr: 'قارورة سيتروناد الساحل',
    ruleKey: 'PLASTIQUE',
    template: 'citronnade_bottle',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Sousse (Centre)',
    specialtyCityAr: 'سوسة (الوسط)',
  },
  {
    id: 'bouteille-legmi-oasis',
    bin: 'PLASTIQUE',
    categoryRow: 'PLASTIQUE',
    nameFr: 'Bouteille de Legmi des Oasis',
    nameAr: 'قارورة لاقمي',
    ruleKey: 'PLASTIQUE',
    template: 'legmi_bottle',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Gabès & Kebili (Sud)',
    specialtyCityAr: 'قابس و قبلي (الجنوب)',
  },

  // PAPIER (15 = 10 base + 5 regional traditional specialties)
  {
    id: 'carton-emballage-propre',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: "Carton d'emballage propre",
    nameAr: 'كرتونة نظيفة',
    ruleKey: 'PAPIER',
    template: 'clean_box',
  },
  {
    id: 'journal',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Journal',
    nameAr: 'جريدة',
    ruleKey: 'PAPIER',
    template: 'newspaper',
  },
  {
    id: 'cahier',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Cahier',
    nameAr: 'كراس',
    ruleKey: 'PAPIER',
    template: 'notebook',
  },
  {
    id: 'boite-cereales',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Boîte de céréales',
    nameAr: 'علبة حبوب الفطور',
    ruleKey: 'PAPIER',
    template: 'cereal_box',
  },
  {
    id: 'boite-chaussures',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Boîte à chaussures',
    nameAr: 'علبة صباط',
    ruleKey: 'PAPIER',
    template: 'shoe_box',
  },
  {
    id: 'sac-papier',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Sac en papier',
    nameAr: 'كيس ورق',
    ruleKey: 'PAPIER',
    template: 'paper_bag',
  },
  {
    id: 'boite-oeufs-carton',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: "Boîte d'œufs en carton",
    nameAr: 'علبة بيض كرتونية',
    ruleKey: 'PAPIER',
    template: 'egg_carton',
  },
  {
    id: 'enveloppe',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Enveloppe',
    nameAr: 'ظرف',
    ruleKey: 'PAPIER',
    template: 'envelope',
  },
  {
    id: 'boite-patisserie-propre',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Boîte de pâtisserie sèche',
    nameAr: 'علبة حلو يابسة ونظيفة',
    ruleKey: 'PAPIER',
    template: 'pastry_box',
  },
  {
    id: 'rouleau-carton',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Rouleau en carton',
    nameAr: 'لفّة كرتون',
    ruleKey: 'PAPIER',
    template: 'cardboard_roll',
  },
  {
    id: 'sac-zlabia-beja',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Cornet Kraft Mkharek & Zlabia de Béja',
    nameAr: 'قرطاس مخارق و زلابية باجة',
    ruleKey: 'PAPIER',
    template: 'zlabia_bag',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Béja (Nord)',
    specialtyCityAr: 'باجة (الشمال)',
  },
  {
    id: 'boite-makroudh-kairouan',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Boîte de Makroudh de Kairouan',
    nameAr: 'علبة مقروض القيروان',
    ruleKey: 'PAPIER',
    template: 'makroudh_box',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Kairouan (Centre)',
    specialtyCityAr: 'القيروان (الوسط)',
  },
  {
    id: 'etui-halwa-sfax',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Boîte de Halwa Chamia de Sfax',
    nameAr: 'علبة حلوى شامية صفاقس',
    ruleKey: 'PAPIER',
    template: 'halwa_box',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Sfax (Centre)',
    specialtyCityAr: 'صفاقس (الوسط)',
  },
  {
    id: 'coffret-deglet-nour-tozeur',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Coffret Dattes Deglet Nour de Tozeur',
    nameAr: 'علبة تمور دقلة النور توزر',
    ruleKey: 'PAPIER',
    template: 'dates_box',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Tozeur (Sud)',
    specialtyCityAr: 'توزر (الجنوب)',
  },
  {
    id: 'sachet-henne-gabes',
    bin: 'PAPIER',
    categoryRow: 'PAPIER',
    nameFr: 'Sachet en papier de Henné de Gabès',
    nameAr: 'كيس ورق حنّة قابس',
    ruleKey: 'PAPIER',
    template: 'henna_bag',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Gabès (Sud)',
    specialtyCityAr: 'قابس (الجنوب)',
  },

  // VERRE (14 = 10 base + 4 regional traditional specialties)
  {
    id: 'pot-harissa-verre',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Pot de harissa en verre',
    nameAr: 'برطمان هريسة',
    ruleKey: 'VERRE',
    template: 'harissa_jar',
  },
  {
    id: 'bouteille-huile-olive-verre',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: "Bouteille d'huile d'olive en verre",
    nameAr: 'قارورة زيت زيتون زجاج',
    ruleKey: 'VERRE',
    template: 'olive_oil_glass',
  },
  {
    id: 'bouteille-limonade-verre',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bouteille de limonade en verre',
    nameAr: 'قارورة ليموناضة زجاج',
    ruleKey: 'VERRE',
    template: 'lemonade_glass',
  },
  {
    id: 'pot-confiture',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Pot de confiture',
    nameAr: 'برطمان مربى',
    ruleKey: 'VERRE',
    template: 'jam_jar',
  },
  {
    id: 'pot-miel',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Pot de miel',
    nameAr: 'برطمان عسل',
    ruleKey: 'VERRE',
    template: 'honey_jar',
  },
  {
    id: 'flacon-eau-fleur-oranger',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: "Flacon d'eau de fleur d'oranger",
    nameAr: 'قارورة ماء الزهر',
    ruleKey: 'VERRE',
    template: 'flower_water',
  },
  {
    id: 'bocal-olives',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: "Bocal d'olives",
    nameAr: 'برطمان زيتون',
    ruleKey: 'VERRE',
    template: 'olives_jar',
  },
  {
    id: 'bocal-capres',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bocal de câpres',
    nameAr: 'برطمان قبّار',
    ruleKey: 'VERRE',
    template: 'capers_jar',
  },
  {
    id: 'bouteille-sirop-verre',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bouteille de sirop en verre',
    nameAr: 'قارورة شربات زجاج',
    ruleKey: 'VERRE',
    template: 'syrup_glass',
  },
  {
    id: 'bocal-tomates-sechees',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bocal de tomates séchées',
    nameAr: 'برطمان طماطم شايحة',
    ruleKey: 'VERRE',
    template: 'sun_tomato_jar',
  },
  {
    id: 'flacon-atarcha-nabeul',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Fiole d’Eau de Géranium (Atarcha) de Nabeul',
    nameAr: 'فاشكة ماء عطرشة نابل',
    ruleKey: 'VERRE',
    template: 'geranium_flask',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Nabeul (Nord)',
    specialtyCityAr: 'نابل (الشمال)',
  },
  {
    id: 'bocal-thon-bizerte',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bocal en verre de Thon de Bizerte',
    nameAr: 'برطمان تن بنزرت زجاجي',
    ruleKey: 'VERRE',
    template: 'tuna_jar',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Bizerte (Nord)',
    specialtyCityAr: 'بنزرت (الشمال)',
  },
  {
    id: 'bocal-poulpe-kerkennah',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bocal de Poulpe mariné de Kerkennah',
    nameAr: 'برطمان قرنيط قرقنة',
    ruleKey: 'VERRE',
    template: 'octopus_jar',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Kerkennah & Sfax (Centre)',
    specialtyCityAr: 'قرقنة و صفاقس (الوسط)',
  },
  {
    id: 'pot-bsissa-tataouine',
    bin: 'VERRE',
    categoryRow: 'VERRE',
    nameFr: 'Bocal en verre de Bsissa de Tataouine',
    nameAr: 'برطمان بسيسة تطاوين',
    ruleKey: 'VERRE',
    template: 'bsissa_jar',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Tataouine (Sud)',
    specialtyCityAr: 'تطاوين (الجنوب)',
  },

  // ORGANIQUE & ANTI-GASPILLAGE (20 = 14 base + 6 regional traditional specialties)
  {
    id: 'peau-banane',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Peau de banane',
    nameAr: 'قشرة موز',
    ruleKey: 'ORGANIQUE',
    template: 'banana_peel',
  },
  {
    id: 'epluchures-legumes',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Épluchures de légumes',
    nameAr: 'قشور خضر',
    ruleKey: 'ORGANIQUE',
    template: 'veg_peels',
  },
  {
    id: 'epluchures-orange',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: "Épluchures d'orange",
    nameAr: 'قشور برتقال',
    ruleKey: 'ORGANIQUE',
    template: 'orange_peels',
  },
  {
    id: 'noyaux-dattes',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Noyaux de dattes',
    nameAr: 'نوى تمر',
    ruleKey: 'ORGANIQUE',
    template: 'date_pits',
  },
  {
    id: 'noyaux-olives',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: "Noyaux d'olives",
    nameAr: 'نوى زيتون',
    ruleKey: 'ORGANIQUE',
    template: 'olive_pits',
  },
  {
    id: 'marc-cafe',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Marc de café',
    nameAr: 'بقايا القهوة',
    ruleKey: 'ORGANIQUE',
    template: 'coffee_grounds',
  },
  {
    id: 'coquilles-oeufs',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: "Coquilles d'œufs",
    nameAr: 'قشور بيض',
    ruleKey: 'ORGANIQUE',
    template: 'egg_shells',
  },
  {
    id: 'restes-couscous',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Restes de couscous',
    nameAr: 'بقايا كسكسي',
    ruleKey: 'ORGANIQUE',
    template: 'couscous_leftovers',
  },
  {
    id: 'feuilles-menthe',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Feuilles de menthe',
    nameAr: 'أوراق نعناع',
    ruleKey: 'ORGANIQUE',
    template: 'mint_leaves',
  },
  {
    id: 'epluchures-figue-barbarie',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Épluchures de figue de Barbarie',
    nameAr: 'قشور هندي',
    ruleKey: 'ORGANIQUE',
    template: 'prickly_pear',
  },
  {
    id: 'trognon-pomme',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Trognon de pomme',
    nameAr: 'قلب تفاحة',
    ruleKey: 'ORGANIQUE',
    template: 'apple_core',
  },
  {
    id: 'feuilles-brick',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Restes de feuilles de brick',
    nameAr: 'بقايا ملصوقة',
    ruleKey: 'ORGANIQUE',
    template: 'dry_brick',
  },
  {
    id: 'brik-oeuf-tunis',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Restes de Brik à l’Œuf de La Goulette',
    nameAr: 'بقايا بريك حلق الوادي',
    ruleKey: 'ORGANIQUE',
    template: 'brik_tunis',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Tunis (Nord)',
    specialtyCityAr: 'تونس (الشمال)',
  },
  {
    id: 'coques-zgougou-tabarka',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Coques de Pignons (Zgougou) de Tabarka',
    nameAr: 'قشور زقوقو طبرقة',
    ruleKey: 'ORGANIQUE',
    template: 'zgougou_shells',
    regionSpecialty: 'nord',
    specialtyCityFr: 'Tabarka & Béja (Nord)',
    specialtyCityAr: 'طبرقة و باجة (الشمال)',
  },
  {
    id: 'grignons-olives-sfax',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Grignons d’Olive (Fitoura) de Sfax',
    nameAr: 'فيتورة زيتون صفاقس',
    ruleKey: 'ORGANIQUE',
    template: 'olive_pomace',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Sfax (Centre)',
    specialtyCityAr: 'صفاقس (الوسط)',
  },
  {
    id: 'coques-amandes-sousse',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Coques d’Amandes & Pistaches du Centre',
    nameAr: 'قشور لوز و فستق الوسط',
    ruleKey: 'ORGANIQUE',
    template: 'almond_shells',
    regionSpecialty: 'centre',
    specialtyCityFr: 'Kairouan & Sidi Bouzid (Centre)',
    specialtyCityAr: 'القيروان و سيدي بوزيد (الوسط)',
  },
  {
    id: 'palmes-seches-tozeur',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Feuilles de Palmier (Jérid) de Tozeur',
    nameAr: 'سعف و جريد النخيل بتوزر',
    ruleKey: 'ORGANIQUE',
    template: 'palm_fronds',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Tozeur (Sud)',
    specialtyCityAr: 'توزر (الجنوب)',
  },
  {
    id: 'restes-rouz-djerba',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Restes de Riz Djerbien (Rouz Jerbi)',
    nameAr: 'بقايا روز جربي',
    ruleKey: 'ORGANIQUE',
    template: 'rouz_jerbi',
    regionSpecialty: 'sud',
    specialtyCityFr: 'Djerba (Sud)',
    specialtyCityAr: 'جربة (الجنوب)',
  },
  // PIÈGE: à vérifier avec une source officielle (correct bin ORGANIQUE)
  {
    id: 'carton-pizza-souille',
    bin: 'ORGANIQUE',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Carton à pizza souillé',
    nameAr: 'علبة بيتزا مدهونة',
    ruleKey: 'PIEGE',
    template: 'dirty_pizza_box',
    isTrap: true,
  },
  // SAUVER: anti-gaspillage Ramadan bread
  {
    id: 'pain-ramadan-encore-bon',
    bin: 'SAUVER',
    categoryRow: 'ORGANIQUE_ANTI_GASPI',
    nameFr: 'Pain de Ramadan encore bon',
    nameAr: 'خبز رمضان باقي صالح',
    ruleKey: 'SAUVER',
    template: 'ramadan_bread',
    isSave: true,
  },
];

// Exact SVG Map Paths (viewBox "0 0 406 838", units are km; fill-rule="evenodd")
export const REGION_PATHS: Record<RegionId, string> = {
  nord: "M73,131L79,136L91,136L96,139L94,152L90,156L91,160L87,167L90,175L86,181L82,198L82,216L91,222L90,228L100,222L111,226L116,220L114,214L119,210L128,210L150,219L146,222L149,227L164,229L165,235L173,236L179,244L190,243L185,236L187,233L173,219L175,217L185,221L198,214L193,210L196,204L193,196L217,173L222,174L224,180L228,177L230,181L237,180L243,185L244,174L246,177L251,176L250,174L255,168L263,167L262,160L273,159L272,143L281,146L284,142L286,144L284,151L290,141L311,134L325,104L339,87L330,63L325,68L319,68L319,73L303,86L292,87L286,101L271,105L264,98L270,88L257,78L254,70L254,64L257,62L257,58L257,62L250,59L252,56L258,58L263,54L257,54L244,45L229,46L225,38L208,37L178,49L170,51L168,48L160,57L151,60L134,78L118,81L116,91L120,93L120,95L111,100L98,102L103,109L100,117ZM218,51L226,45L222,50L232,51L230,57L225,60L221,59Z",
  centre: "M343,330L360,325L357,319L360,321L358,317L361,317L355,314L353,323L348,321ZM80,305L84,325L107,338L111,338L142,318L147,327L155,332L158,329L170,329L175,335L172,344L181,345L177,352L191,354L196,365L200,367L200,378L214,376L219,383L225,381L232,389L238,384L244,388L252,372L259,367L260,369L266,366L267,361L270,363L273,362L270,362L275,360L283,351L295,347L300,337L308,334L312,323L320,318L325,299L332,294L336,278L339,277L342,270L346,270L334,257L338,238L333,235L335,226L334,225L315,218L315,208L306,211L298,205L281,174L283,150L286,144L284,142L281,146L272,143L273,159L262,160L263,167L255,168L250,174L251,176L246,177L244,174L243,185L237,180L230,181L228,177L224,180L222,174L217,173L193,197L196,204L193,210L197,213L196,216L185,221L174,217L177,224L187,233L185,236L190,243L179,244L173,236L165,235L165,229L159,227L157,230L149,227L146,222L150,219L128,210L119,210L114,214L116,221L111,226L108,223L96,223L90,229L93,244L87,251L86,261L88,266L101,270L90,286L86,302ZM329,333L337,338L344,332L332,331Z",
  sud: "M12,417L14,425L12,429L18,434L16,437L18,446L32,471L33,482L35,482L40,497L67,507L66,513L86,538L89,574L156,619L203,826L233,814L252,794L266,773L274,751L271,735L272,730L257,687L270,665L280,657L294,657L304,642L302,638L303,633L319,628L325,616L389,581L393,576L393,569L381,554L382,525L388,497L366,487L377,496L352,494L346,485L347,482L363,485L348,476L344,477L348,474L344,469L345,456L334,445L334,448L326,449L330,454L328,458L312,465L307,463L305,458L310,451L309,439L283,449L286,446L273,439L249,415L243,386L235,385L232,389L225,381L219,383L214,376L200,378L201,367L196,365L191,354L178,352L181,345L172,344L173,332L163,328L155,332L147,327L142,318L111,338L84,327L79,332L83,335L77,341L78,344L73,344L71,348L51,361L44,362L38,384L31,388L25,385L20,394L14,399L16,405ZM309,433L312,440L319,436L324,447L330,437L332,441L333,440L334,434L340,430L339,425L324,416L328,420L315,417L310,419Z"
};

export const REGION_ANCHORS: Record<RegionId, { x: number; y: number }> = {
  nord: { x: 190, y: 130 },
  centre: { x: 200, y: 290 },
  sud: { x: 190, y: 520 },
};

export interface MissionConfig {
  region: RegionId;
  totalItems: number;
  speedMultiplier: number;
  hasBread: boolean;
  breadCount: number;
}

export interface RegionLevelConfig {
  level: number;
  region: RegionId;
  cityFr: string;
  cityAr: string;
  titleFr: string;
  titleAr: string;
  totalItems: number;
  speedMultiplier: number;
  hasBread: boolean;
  breadCount: number;
  trapCount: number;
  targetScore: number;
  rewardTnd: number;
  greenBoost: number;
}

export const REGION_LEVELS: Record<RegionId, RegionLevelConfig[]> = {
  nord: [
    {
      level: 1,
      region: 'nord',
      cityFr: 'Béja',
      cityAr: 'باجة',
      titleFr: 'Souk Ramadan de Béja',
      titleAr: 'سوق رمضان بباجة',
      totalItems: 16,
      speedMultiplier: 1,
      hasBread: true,
      breadCount: 3,
      trapCount: 1,
      targetScore: 1800,
      rewardTnd: 60,
      greenBoost: 4,
    },
    {
      level: 2,
      region: 'nord',
      cityFr: 'Bizerte',
      cityAr: 'بنزرت',
      titleFr: 'Vieux Port de Bizerte',
      titleAr: 'الميناء القديم ببنزرت',
      totalItems: 20,
      speedMultiplier: 1.5,
      hasBread: true,
      breadCount: 4,
      trapCount: 1,
      targetScore: 2600,
      rewardTnd: 85,
      greenBoost: 5,
    },
    {
      level: 3,
      region: 'nord',
      cityFr: 'Tunis',
      cityAr: 'تونس العاصمة',
      titleFr: 'Rush Médina de Tunis',
      titleAr: 'حركة المدينة العتيقة بتونس',
      totalItems: 24,
      speedMultiplier: 2.2,
      hasBread: true,
      breadCount: 5,
      trapCount: 2,
      targetScore: 3400,
      rewardTnd: 115,
      greenBoost: 6,
    },
    {
      level: 4,
      region: 'nord',
      cityFr: 'Nabeul & Hammamet',
      cityAr: 'نابل و الحمامات',
      titleFr: 'Cap Bon Zéro Gaspillage',
      titleAr: 'الوطن القبلي بلاش تبذير',
      totalItems: 28,
      speedMultiplier: 3.5,
      hasBread: true,
      breadCount: 6,
      trapCount: 2,
      targetScore: 4300,
      rewardTnd: 150,
      greenBoost: 8,
    },
    {
      level: 5,
      region: 'nord',
      cityFr: 'Tabarka & Jendouba',
      cityAr: 'طبرقة و جندوبة',
      titleFr: 'Champion des Forêts du Nord',
      titleAr: 'بطل غابات الشمال',
      totalItems: 32,
      speedMultiplier: 4.05,
      hasBread: true,
      breadCount: 7,
      trapCount: 3,
      targetScore: 5200,
      rewardTnd: 200,
      greenBoost: 10,
    },
  ],
  centre: [
    {
      level: 1,
      region: 'centre',
      cityFr: 'Kairouan',
      cityAr: 'القيروان',
      titleFr: 'Bassins de Kairouan',
      titleAr: 'فسقية الأغالبة بالقيروان',
      totalItems: 16,
      speedMultiplier: 1,
      hasBread: false,
      breadCount: 0,
      trapCount: 1,
      targetScore: 1800,
      rewardTnd: 60,
      greenBoost: 4,
    },
    {
      level: 2,
      region: 'centre',
      cityFr: 'Sousse',
      cityAr: 'سوسة',
      titleFr: 'Perle du Sahel Sousse',
      titleAr: 'جوهرة الساحل سوسة',
      totalItems: 20,
      speedMultiplier: 1.5,
      hasBread: false,
      breadCount: 0,
      trapCount: 2,
      targetScore: 2600,
      rewardTnd: 85,
      greenBoost: 5,
    },
    {
      level: 3,
      region: 'centre',
      cityFr: 'Monastir & Mahdia',
      cityAr: 'المنستير و المهدية',
      titleFr: 'Compost Pur du Littoral',
      titleAr: 'سماد الساحل الصافي',
      totalItems: 24,
      speedMultiplier: 2.1,
      hasBread: true,
      breadCount: 2,
      trapCount: 2,
      targetScore: 3400,
      rewardTnd: 115,
      greenBoost: 6,
    },
    {
      level: 4,
      region: 'centre',
      cityFr: 'Sfax',
      cityAr: 'صفاقس',
      titleFr: 'Cadence Industrielle Sfax',
      titleAr: 'النسق الصناعي بصفاقس',
      totalItems: 28,
      speedMultiplier: 3.4,
      hasBread: true,
      breadCount: 3,
      trapCount: 3,
      targetScore: 4300,
      rewardTnd: 150,
      greenBoost: 8,
    },
    {
      level: 5,
      region: 'centre',
      cityFr: 'Kasserine & Sidi Bouzid',
      cityAr: 'القصرين و سيدي بوزيد',
      titleFr: 'Maître du Compost Central',
      titleAr: 'بطل التسميد بالوسط',
      totalItems: 32,
      speedMultiplier: 3.95,
      hasBread: true,
      breadCount: 4,
      trapCount: 3,
      targetScore: 5200,
      rewardTnd: 200,
      greenBoost: 10,
    },
  ],
  sud: [
    {
      level: 1,
      region: 'sud',
      cityFr: 'Gabès',
      cityAr: 'قابس',
      titleFr: 'Oasis Maritime de Gabès',
      titleAr: 'الواحة البحرية بقابس',
      totalItems: 16,
      speedMultiplier: 1,
      hasBread: false,
      breadCount: 0,
      trapCount: 1,
      targetScore: 1800,
      rewardTnd: 60,
      greenBoost: 4,
    },
    {
      level: 2,
      region: 'sud',
      cityFr: 'Gafsa',
      cityAr: 'قفصة',
      titleFr: 'Palmeraie Historique Gafsa',
      titleAr: 'واحة قفصة التاريخية',
      totalItems: 20,
      speedMultiplier: 1.45,
      hasBread: false,
      breadCount: 0,
      trapCount: 1,
      targetScore: 2600,
      rewardTnd: 85,
      greenBoost: 5,
    },
    {
      level: 3,
      region: 'sud',
      cityFr: 'Tozeur & Nefta',
      cityAr: 'توزر و نفطة',
      titleFr: 'Renaissance du Jérid',
      titleAr: 'إحياء واحات الجريد',
      totalItems: 24,
      speedMultiplier: 2.1,
      hasBread: true,
      breadCount: 2,
      trapCount: 2,
      targetScore: 3400,
      rewardTnd: 115,
      greenBoost: 6,
    },
    {
      level: 4,
      region: 'sud',
      cityFr: 'Djerba & Zarzis',
      cityAr: 'جربة و جرجيس',
      titleFr: 'Île Éco-Responsable Djerba',
      titleAr: 'جزيرة جربة النظيفة',
      totalItems: 28,
      speedMultiplier: 3.3,
      hasBread: true,
      breadCount: 3,
      trapCount: 2,
      targetScore: 4300,
      rewardTnd: 150,
      greenBoost: 8,
    },
    {
      level: 5,
      region: 'sud',
      cityFr: 'Tataouine & Douz',
      cityAr: 'تطاوين و دوز',
      titleFr: 'Légende des Oasis du Sud',
      titleAr: 'أسطورة واحات الجنوب',
      totalItems: 32,
      speedMultiplier: 3.9,
      hasBread: true,
      breadCount: 4,
      trapCount: 3,
      targetScore: 5200,
      rewardTnd: 200,
      greenBoost: 10,
    },
  ],
};

export const REGION_MISSIONS: Record<RegionId, MissionConfig> = {
  nord: {
    region: 'nord',
    totalItems: 20,
    speedMultiplier: 1,
    hasBread: true,
    breadCount: 4,
  },
  centre: {
    region: 'centre',
    totalItems: 18,
    speedMultiplier: 1,
    hasBread: false,
    breadCount: 0,
  },
  sud: {
    region: 'sud',
    totalItems: 16,
    speedMultiplier: 1,
    hasBread: false,
    breadCount: 0,
  },
};

export type CraftedItemId = 'compost' | 'granules' | 'ecopack';

export interface RecipeConfig {
  id: CraftedItemId;
  nameFr: string;
  nameAr: string;
  descFr: string;
  descAr: string;
  cost: Partial<Record<'PLASTIQUE' | 'PAPIER' | 'VERRE' | 'ORGANIQUE', number>>;
}

export const RECIPES: RecipeConfig[] = [
  {
    id: 'compost',
    nameFr: 'Compost Fertile',
    nameAr: 'سماد طبيعي خصب',
    descFr: 'Engrais riche pour restaurer les sols agricoles.',
    descAr: 'سماد غني لإحياء الأراضي الفلاحية.',
    cost: { ORGANIQUE: 5 },
  },
  {
    id: 'granules',
    nameFr: 'Granulés Plastique',
    nameAr: 'حبيبات بلاستيك',
    descFr: 'Billes de polymère prêtes pour la plasturgie.',
    descAr: 'حبيبات جاهزة لإعادة التصنيع.',
    cost: { PLASTIQUE: 5 },
  },
  {
    id: 'ecopack',
    nameFr: 'Éco-Pack Reconditionné',
    nameAr: 'إيكو-باك معاد التدوير',
    descFr: 'Bocaux en verre lavés et cartons recyclés.',
    descAr: 'برطمانات زجاج معقمة مع كرتون مرسكل.',
    cost: { PAPIER: 3, VERRE: 3 },
  },
];

export type OrderTier = 'standard' | 'express' | 'major';

export interface RegionalOrderConfig {
  id: string;
  region: RegionId;
  cityFr: string;
  cityAr: string;
  clientFr: string;
  clientAr: string;
  titleFr: string;
  titleAr: string;
  tier: OrderTier;
  distanceKm: number;
  distanceBonusPct: number;
  craftedId: CraftedItemId;
  quantity: number;
  items: Partial<Record<CraftedItemId, number>>;
  baseTnd: number;
  greenGain: number;
}

export const REGIONAL_ORDERS: RegionalOrderConfig[] = [
  // ==================== NORD (4 CITIES — 15 km to 165 km) ====================
  {
    id: 'nord-beja',
    region: 'nord',
    cityFr: 'Béja',
    cityAr: 'باجة',
    clientFr: 'Coopérative Agricole de Béja',
    clientAr: 'التعاونية الفلاحية بباجة',
    titleFr: 'Lot Céréalier · Béja',
    titleAr: 'دفعة الحبوب · باجة',
    tier: 'standard',
    distanceKm: 15,
    distanceBonusPct: 5,
    craftedId: 'compost',
    quantity: 1,
    items: { compost: 1 },
    baseTnd: 150,
    greenGain: 12,
  },
  {
    id: 'nord-bizerte',
    region: 'nord',
    cityFr: 'Bizerte',
    cityAr: 'بنزرت',
    clientFr: 'Pôle Plasturgie & Port de Bizerte',
    clientAr: 'قطب البلاستيك و ميناء بنزرت',
    titleFr: 'Lot Marina · Bizerte',
    titleAr: 'دفعة الميناء · بنزرت',
    tier: 'express',
    distanceKm: 95,
    distanceBonusPct: 15,
    craftedId: 'granules',
    quantity: 2,
    items: { granules: 2 },
    baseTnd: 300,
    greenGain: 15,
  },
  {
    id: 'nord-tunis',
    region: 'nord',
    cityFr: 'Tunis',
    cityAr: 'تونس العاصمة',
    clientFr: 'Marché Central & Médina de Tunis',
    clientAr: 'السوق المركزية و المدينة العتيقة بتونس',
    titleFr: 'Lot Capitale · Tunis',
    titleAr: 'دفعة العاصمة · تونس',
    tier: 'express',
    distanceKm: 105,
    distanceBonusPct: 18,
    craftedId: 'ecopack',
    quantity: 1,
    items: { ecopack: 1, compost: 1 },
    baseTnd: 330,
    greenGain: 17,
  },
  {
    id: 'nord-nabeul',
    region: 'nord',
    cityFr: 'Nabeul & Hammamet',
    cityAr: 'نابل و الحمامات',
    clientFr: 'Conserveries de Harissa du Cap Bon',
    clientAr: 'مصانع الهريسة بالوطن القبلي',
    titleFr: 'Grand Lot Cap Bon · Nabeul',
    titleAr: 'دفعة الوطن القبلي · نابل',
    tier: 'major',
    distanceKm: 165,
    distanceBonusPct: 25,
    craftedId: 'ecopack',
    quantity: 2,
    items: { ecopack: 2, granules: 1 },
    baseTnd: 460,
    greenGain: 21,
  },

  // ==================== CENTRE (4 CITIES — 185 km to 335 km) ====================
  {
    id: 'centre-kairouan',
    region: 'centre',
    cityFr: 'Kairouan',
    cityAr: 'القيروان',
    clientFr: 'Vergers & Oliveraies de Kairouan',
    clientAr: 'بساتين و زياتين القيروان',
    titleFr: 'Lot Plaines d’Aghlab · Kairouan',
    titleAr: 'دفعة الأغالبة · القيروان',
    tier: 'standard',
    distanceKm: 185,
    distanceBonusPct: 28,
    craftedId: 'compost',
    quantity: 2,
    items: { compost: 2 },
    baseTnd: 290,
    greenGain: 16,
  },
  {
    id: 'centre-sousse',
    region: 'centre',
    cityFr: 'Sousse',
    cityAr: 'سوسة',
    clientFr: 'Ateliers Éco-Plastique du Sahel',
    clientAr: 'ورشات الرسكلة بالساحل سوسة',
    titleFr: 'Lot Perle du Sahel · Sousse',
    titleAr: 'دفعة جوهرة الساحل · سوسة',
    tier: 'express',
    distanceKm: 215,
    distanceBonusPct: 32,
    craftedId: 'granules',
    quantity: 2,
    items: { granules: 2, compost: 1 },
    baseTnd: 420,
    greenGain: 19,
  },
  {
    id: 'centre-monastir',
    region: 'centre',
    cityFr: 'Monastir & Mahdia',
    cityAr: 'المنستير و المهدية',
    clientFr: 'Union Éco-Littorale Monastir-Mahdia',
    clientAr: 'اتحاد الساحل البيئي بالمنستير والمهدية',
    titleFr: 'Lot Littoral · Monastir',
    titleAr: 'دفعة الساحل · المنستير',
    tier: 'express',
    distanceKm: 255,
    distanceBonusPct: 38,
    craftedId: 'granules',
    quantity: 1,
    items: { compost: 1, granules: 1, ecopack: 1 },
    baseTnd: 460,
    greenGain: 21,
  },
  {
    id: 'centre-sfax',
    region: 'centre',
    cityFr: 'Sfax',
    cityAr: 'صفاقس',
    clientFr: 'Conditionnement d’Huile d’Olive Sfax',
    clientAr: 'تعليب زيت الزيتون بصفاقس',
    titleFr: 'Grand Lot Huileries · Sfax',
    titleAr: 'دفعة المعاصر الكبرى · صفاقس',
    tier: 'major',
    distanceKm: 335,
    distanceBonusPct: 50,
    craftedId: 'ecopack',
    quantity: 2,
    items: { ecopack: 2, granules: 1 },
    baseTnd: 480,
    greenGain: 24,
  },

  // ==================== SUD (4 CITIES — 350 km to 580 km) ====================
  {
    id: 'sud-gafsa',
    region: 'sud',
    cityFr: 'Gafsa',
    cityAr: 'قفصة',
    clientFr: 'Palmeraie Historique de Gafsa',
    clientAr: 'الواحة التاريخية بقفصة',
    titleFr: 'Lot Bassin Minier · Gafsa',
    titleAr: 'دفعة الواحة · قفصة',
    tier: 'standard',
    distanceKm: 350,
    distanceBonusPct: 52,
    craftedId: 'compost',
    quantity: 2,
    items: { compost: 2 },
    baseTnd: 320,
    greenGain: 18,
  },
  {
    id: 'sud-tozeur',
    region: 'sud',
    cityFr: 'Tozeur & Nefta',
    cityAr: 'توزر و نفطة',
    clientFr: 'Producteurs de Dattes Deglet Nour',
    clientAr: 'منتجو دقلة النور بالجريد توزر',
    titleFr: 'Lot Oasis du Jérid · Tozeur',
    titleAr: 'دفعة واحات الجريد · توزر',
    tier: 'express',
    distanceKm: 435,
    distanceBonusPct: 65,
    craftedId: 'compost',
    quantity: 2,
    items: { compost: 2, ecopack: 1 },
    baseTnd: 440,
    greenGain: 23,
  },
  {
    id: 'sud-gabes',
    region: 'sud',
    cityFr: 'Gabès',
    cityAr: 'قابس',
    clientFr: 'Association Oasis Maritime Chenini-Gabès',
    clientAr: 'جمعية الواحة البحرية بشنني قابس',
    titleFr: 'Lot Golfe & Oasis · Gabès',
    titleAr: 'دفعة الواحة البحرية · قابس',
    tier: 'express',
    distanceKm: 455,
    distanceBonusPct: 68,
    craftedId: 'ecopack',
    quantity: 2,
    items: { ecopack: 2, compost: 1 },
    baseTnd: 460,
    greenGain: 25,
  },
  {
    id: 'sud-djerba-tataouine',
    region: 'sud',
    cityFr: 'Djerba & Tataouine',
    cityAr: 'جربة و تطاوين',
    clientFr: 'Pôle Éco-Insulaire & Ksour du Grand Sud',
    clientAr: 'القطب البيئي بجربة و قصور تطاوين',
    titleFr: 'Convoi Grand Sud · Djerba & Tataouine',
    titleAr: 'قافلة الجنوب الكبير · جربة و تطاوين',
    tier: 'major',
    distanceKm: 580,
    distanceBonusPct: 85,
    craftedId: 'compost',
    quantity: 2,
    items: { compost: 2, granules: 2, ecopack: 1 },
    baseTnd: 620,
    greenGain: 30,
  },
];

const DYNAMIC_LOT_PRESETS: Array<{
  tier: OrderTier;
  items: Partial<Record<CraftedItemId, number>>;
  primary: CraftedItemId;
  qty: number;
  unitBaseTnd: number;
}> = [
  { tier: 'standard', items: { compost: 1 }, primary: 'compost', qty: 1, unitBaseTnd: 150 },
  { tier: 'standard', items: { granules: 1 }, primary: 'granules', qty: 1, unitBaseTnd: 160 },
  { tier: 'standard', items: { ecopack: 1 }, primary: 'ecopack', qty: 1, unitBaseTnd: 175 },
  { tier: 'express', items: { compost: 2 }, primary: 'compost', qty: 2, unitBaseTnd: 290 },
  { tier: 'express', items: { granules: 2 }, primary: 'granules', qty: 2, unitBaseTnd: 310 },
  { tier: 'express', items: { ecopack: 1, compost: 1 }, primary: 'ecopack', qty: 1, unitBaseTnd: 325 },
  { tier: 'express', items: { granules: 1, ecopack: 1 }, primary: 'granules', qty: 1, unitBaseTnd: 340 },
  { tier: 'major', items: { ecopack: 2, granules: 1 }, primary: 'ecopack', qty: 2, unitBaseTnd: 465 },
  { tier: 'major', items: { compost: 2, ecopack: 1 }, primary: 'compost', qty: 2, unitBaseTnd: 450 },
  { tier: 'major', items: { compost: 1, granules: 1, ecopack: 1 }, primary: 'ecopack', qty: 1, unitBaseTnd: 480 },
  { tier: 'major', items: { compost: 2, granules: 2, ecopack: 1 }, primary: 'compost', qty: 2, unitBaseTnd: 620 },
];

export function buildDynamicCityOrders(
  globalSeed: number = 0,
  perCitySeeds: Record<string, number> = {}
): RegionalOrderConfig[] {
  return REGIONAL_ORDERS.map((baseOrder, idx) => {
    const citySeed = (perCitySeeds[baseOrder.id] || 0) + globalSeed;
    if (citySeed === 0) return baseOrder;
    const totalUnits = (idx + citySeed * 3) % DYNAMIC_LOT_PRESETS.length;
    const distBias = baseOrder.distanceKm >= 330 ? 4 : baseOrder.distanceKm >= 160 ? 2 : 0;
    const presetIdx = (totalUnits + distBias) % DYNAMIC_LOT_PRESETS.length;
    const preset = DYNAMIC_LOT_PRESETS[presetIdx];
    const totalItemCount = Object.values(preset.items).reduce((acc, v) => acc + (v || 0), 0);
    const distanceGreenBonus = Math.round(baseOrder.distanceKm / 45);

    return {
      ...baseOrder,
      tier: preset.tier,
      craftedId: preset.primary,
      quantity: preset.qty,
      items: { ...preset.items },
      baseTnd: preset.unitBaseTnd,
      greenGain: Math.min(32, 10 + totalItemCount * 3 + distanceGreenBonus),
    };
  });
}

export function calculateOrderReward(
  order: RegionalOrderConfig,
  factoryLevel: number
): {
  baseTnd: number;
  distanceBonusTnd: number;
  factoryBonusTnd: number;
  totalTnd: number;
} {
  const distanceBonusTnd = Math.round(order.baseTnd * (order.distanceBonusPct / 100));
  const subtotalWithDistance = order.baseTnd + distanceBonusTnd;
  const factoryBonusTnd = Math.round(subtotalWithDistance * (factoryLevel * 0.1));
  const totalTnd = subtotalWithDistance + factoryBonusTnd;
  return {
    baseTnd: order.baseTnd,
    distanceBonusTnd,
    factoryBonusTnd,
    totalTnd,
  };
}

export interface FactoryConfig {
  id: RegionId;
  region: RegionId;
  nameFr: string;
  nameAr: string;
  producesFr: string;
  producesAr: string;
  locationFr: string;
  locationAr: string;
}

export const FACTORIES: FactoryConfig[] = [
  {
    id: 'nord',
    region: 'nord',
    nameFr: 'Usine Plastique',
    nameAr: 'مصنع البلاستيك',
    producesFr: 'Granulés PET & PEHD haute pureté',
    producesAr: 'حبيبات بلاستيك عالية الجودة',
    locationFr: 'Nord (Béja / Bizerte)',
    locationAr: 'الشمال (باجة / بنزرت)',
  },
  {
    id: 'centre',
    region: 'centre',
    nameFr: 'Fonderie & Reconditionnement Verre',
    nameAr: 'مسبك و تعقيم الزجاج',
    producesFr: 'Bocaux lavés & verre refondu',
    producesAr: 'برطمانات معقمة و زجاج مصهور',
    locationFr: 'Centre-Ouest (Kairouan / Kasserine)',
    locationAr: 'الوسط الغربي (القيروان / القصرين)',
  },
  {
    id: 'sud',
    region: 'sud',
    nameFr: 'Biodigesteur & Dôme Organique',
    nameAr: 'القبة العضوية و السماد',
    producesFr: 'Compost d’oasis & biogaz vert',
    producesAr: 'سماد الواحات و غاز حيوي',
    locationFr: 'Sud / Centre (Gabès / Tozeur)',
    locationAr: 'الجنوب (قابس / توزر)',
  },
];

export interface DemoTeam {
  code: string;
  nameFr: string;
  nameAr: string;
  basePoints: number;
}

export const DEMO_TEAMS: DemoTeam[] = [
  {
    code: 'ISET-BEJA',
    nameFr: 'ISET Béja',
    nameAr: 'المعهد العالي للدراسات التكنولوجية بباجة',
    basePoints: 460,
  },
  {
    code: 'ISLAIB-BEJA',
    nameFr: 'ISLAIB Béja',
    nameAr: 'المعهد العالي للغات التطبيقية والإعلامية بباجة',
    basePoints: 380,
  },
  {
    code: 'LYCEE-BAB-EL-BHAR',
    nameFr: 'Lycée Bab El Bhar',
    nameAr: 'معهد باب بحر',
    basePoints: 310,
  },
];

// Interpolate color from landfill grey #78716c (0%) to emerald #22c55e (100%)
export function interpolateGreenColor(pct: number): string {
  const clamped = Math.max(0, Math.min(100, pct)) / 100;
  // #78716c = rgb(120, 113, 108)
  // #22c55e = rgb(34, 197, 94)
  const r = Math.round(120 + (34 - 120) * clamped);
  const g = Math.round(113 + (197 - 113) * clamped);
  const b = Math.round(108 + (94 - 108) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

export type AchievementId =
  | 'first_sort'
  | 'master_sorter'
  | 'centurion_eco'
  | 'ramadan_savior'
  | 'atelier_artisan'
  | 'logistics_champion'
  | 'industrial_tycoon'
  | 'encyclopedia_sage'
  | 'green_tunisia'
  | 'houma_striker';

export type AchievementCategory = 'tri' | 'atelier' | 'impact';

export interface AchievementConfig {
  id: AchievementId;
  category: AchievementCategory;
  emblem:
    | 'sprout_medal'
    | 'star_ribbon'
    | 'crown_shield'
    | 'golden_bread'
    | 'eco_gear'
    | 'delivery_wings'
    | 'factory_tower'
    | 'book_magnifier'
    | 'tunisia_leaf'
    | 'flame_trophy';
  titleFr: string;
  titleAr: string;
  descFr: string;
  descAr: string;
  target: number;
  rewardTnd: number;
  rewardStars: number;
  rewardXp: number;
}

export const ACHIEVEMENTS: AchievementConfig[] = [
  {
    id: 'first_sort',
    category: 'tri',
    emblem: 'sprout_medal',
    titleFr: 'Premier Geste Vert',
    titleAr: 'أول خطوة خضراء',
    descFr: 'Trier correctement 10 déchets sur le tapis roulant.',
    descAr: 'افرز 10 نفايات بالصحيح على البساط المتحرك.',
    target: 10,
    rewardTnd: 80,
    rewardStars: 1,
    rewardXp: 30,
  },
  {
    id: 'master_sorter',
    category: 'tri',
    emblem: 'star_ribbon',
    titleFr: 'Maître du Tri',
    titleAr: 'معلّم الفرز',
    descFr: 'Atteindre 50 déchets triés sans erreur.',
    descAr: 'أوصل لـ 50 قطعة مفرزة بالصحيح.',
    target: 50,
    rewardTnd: 200,
    rewardStars: 2,
    rewardXp: 60,
  },
  {
    id: 'centurion_eco',
    category: 'tri',
    emblem: 'crown_shield',
    titleFr: 'Héros de la Décharge',
    titleAr: 'بطل الرسكلة',
    descFr: 'Trier 100 déchets au total pour sauver la Tunisie.',
    descAr: 'افرز 100 قطعة في المجموع باش تحمي تونس.',
    target: 100,
    rewardTnd: 400,
    rewardStars: 3,
    rewardXp: 120,
  },
  {
    id: 'ramadan_savior',
    category: 'tri',
    emblem: 'golden_bread',
    titleFr: 'Sauveur du Pain',
    titleAr: 'منقذ خبز رمضان',
    descFr: 'Sauver 5 pains de Ramadan encore bons du gaspillage (Dons).',
    descAr: 'أنقذ 5 خبزات رمضان باقي صالحين من التبذير (تبرع).',
    target: 5,
    rewardTnd: 150,
    rewardStars: 2,
    rewardXp: 50,
  },
  {
    id: 'atelier_artisan',
    category: 'atelier',
    emblem: 'eco_gear',
    titleFr: 'Artisan Recycleur',
    titleAr: 'صانع ماهر',
    descFr: 'Fabriquer 5 produits recyclés (Compost, Granulés ou Éco-Packs).',
    descAr: 'اصنع 5 منتجات مرسكلة في الورشة (سماد، حبيبات أو إيكو-باك).',
    target: 5,
    rewardTnd: 180,
    rewardStars: 2,
    rewardXp: 55,
  },
  {
    id: 'logistics_champion',
    category: 'atelier',
    emblem: 'delivery_wings',
    titleFr: 'Transporteur National',
    titleAr: 'سفير المدن التونسية',
    descFr: 'Livrer 3 lots de commandes aux villes de Tunisie.',
    descAr: 'سلّم 3 طلبيات لمدن تونس من القطب البيئي.',
    target: 3,
    rewardTnd: 250,
    rewardStars: 2,
    rewardXp: 75,
  },
  {
    id: 'industrial_tycoon',
    category: 'atelier',
    emblem: 'factory_tower',
    titleFr: 'Ingénieur Éco-Usines',
    titleAr: 'مهندس المصانع الخضراء',
    descFr: 'Atteindre un niveau cumulé de 6 sur les 3 usines régionales.',
    descAr: 'أوصل لمجموع 6 مستويات في المصانع الجهوية الثلاثة.',
    target: 6,
    rewardTnd: 300,
    rewardStars: 3,
    rewardXp: 90,
  },
  {
    id: 'encyclopedia_sage',
    category: 'impact',
    emblem: 'book_magnifier',
    titleFr: 'Expert du Catalogue',
    titleAr: 'خبير الكتالوغ',
    descFr: 'Débloquer 20 fiches de déchets dans le Stock.',
    descAr: 'حلّ 20 بطاقة نفايات في كتالوغ المخزون.',
    target: 20,
    rewardTnd: 220,
    rewardStars: 2,
    rewardXp: 65,
  },
  {
    id: 'green_tunisia',
    category: 'impact',
    emblem: 'tunisia_leaf',
    titleFr: 'Tunisie Verdoyante',
    titleAr: 'تونس الخضراء',
    descFr: 'Atteindre 25% de Verdissement National moyen sur la carte.',
    descAr: 'أوصل لـ 25% معدل التخضير الوطني على الخريطة.',
    target: 25,
    rewardTnd: 350,
    rewardStars: 3,
    rewardXp: 100,
  },
  {
    id: 'houma_striker',
    category: 'impact',
    emblem: 'flame_trophy',
    titleFr: 'Pilier de la Houma',
    titleAr: 'ركيزة الحومة',
    descFr: 'Apporter 15 points de bonus à ton établissement au Défi Houma.',
    descAr: 'أربح 15 نقطة إضافية لفريقك في تحدي الحومة.',
    target: 15,
    rewardTnd: 200,
    rewardStars: 2,
    rewardXp: 60,
  },
];

