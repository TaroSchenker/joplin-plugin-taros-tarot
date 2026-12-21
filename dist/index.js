"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  buildCardPickerDialogHtml: () => buildCardPickerDialogHtml,
  registerTarosTarotPlugin: () => registerTarosTarotPlugin
});
module.exports = __toCommonJS(index_exports);

// src/joplin-api.ts
var SettingItemType = {
  Int: 1,
  String: 2,
  Bool: 3,
  Array: 4,
  Object: 5,
  Button: 6
};
var ToolbarButtonLocation = {
  EditorToolbar: "editorToolbar",
  NoteToolbar: "noteToolbar"
};
var MenuItemLocation = {
  Tools: "tools",
  Edit: "edit"
};
function getJoplinRuntime() {
  return globalThis.joplin;
}

// src/core/cards-data.json
var cards_data_default = {
  version: "1.0.3",
  updated: "2026-12-13",
  source: "https://tarostarot.com/tarot-card-data",
  license: "CC BY 4.0",
  attribution: "Tarot card data by Taro's Tarot (https://tarostarot.com/tarot-card-data), CC BY 4.0",
  imagesNote: "Card images: scans of the 1909 Rider-Waite-Smith deck (Pamela Colman Smith), public domain.",
  cards: [
    {
      slug: "the-fool",
      name: "The Fool",
      number: 0,
      arcana: "major",
      suit: null,
      rank: null,
      element: "air",
      uprightKeywords: [
        "beginnings",
        "innocence",
        "leap of faith",
        "trust"
      ],
      reversedKeywords: [
        "recklessness",
        "naivety",
        "fear",
        "poor judgment"
      ],
      upright: "New beginnings, unlimited potential, and a leap of faith into the unknown.",
      reversed: "Recklessness, poor judgment, or fear of taking necessary risks.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "A yes for the leap itself; the landing is not shown yet"
      },
      astrology: {
        planet: "Uranus",
        sign: "Aquarius",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What new beginning am I being called to embrace?",
      image: "https://cdn.tarostarot.com/cards/00-TheFool.webp",
      url: "https://tarostarot.com/tarot-cards/the-fool"
    },
    {
      slug: "the-magician",
      name: "The Magician",
      number: 1,
      arcana: "major",
      suit: null,
      rank: null,
      element: "air",
      uprightKeywords: [
        "manifestation",
        "willpower",
        "creation",
        "confidence"
      ],
      reversedKeywords: [
        "manipulation",
        "deception",
        "unused talent",
        "lack of focus"
      ],
      upright: "Manifestation, resourcefulness, and the power to create your reality through focused will.",
      reversed: "Manipulation, illusion, or untapped potential waiting to be properly channeled.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: everything you need is already on the table"
      },
      astrology: {
        planet: "Mercury",
        sign: "Gemini/Virgo",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What resources and talents do I have that I'm not fully utilizing?",
      image: "https://cdn.tarostarot.com/cards/01-TheMagician.webp",
      url: "https://tarostarot.com/tarot-cards/the-magician"
    },
    {
      slug: "the-high-priestess",
      name: "The High Priestess",
      number: 2,
      arcana: "major",
      suit: null,
      rank: null,
      element: "water",
      uprightKeywords: [
        "intuition",
        "mystery",
        "inner knowing",
        "patience"
      ],
      reversedKeywords: [
        "blocked intuition",
        "revealed secrets",
        "disconnection",
        "superficiality"
      ],
      upright: "Trust your intuition and look beyond the obvious to find hidden truths and inner wisdom.",
      reversed: "Blocked intuition, revealed secrets, or ignoring your inner voice.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, but the part you cannot see yet decides how"
      },
      astrology: {
        planet: "Moon",
        sign: "Cancer",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What is my intuition trying to tell me that my logical mind is ignoring?",
      image: "https://cdn.tarostarot.com/cards/02-TheHighPriestess.webp",
      url: "https://tarostarot.com/tarot-cards/the-high-priestess"
    },
    {
      slug: "the-empress",
      name: "The Empress",
      number: 3,
      arcana: "major",
      suit: null,
      rank: null,
      element: "earth",
      uprightKeywords: [
        "abundance",
        "fertility",
        "nurturing",
        "natural growth"
      ],
      reversedKeywords: [
        "creative blocks",
        "neglect",
        "codependence",
        "imbalanced nurturing"
      ],
      upright: "Abundance, nurturing, fertility, and the flourishing of all creative endeavors.",
      reversed: "Creative blocks, neglect, codependence, or smothering behavior.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: growth, comfort and things coming to fruit"
      },
      astrology: {
        planet: "Venus",
        sign: "Taurus/Libra",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What in my life needs more nurturing attention?",
      image: "https://cdn.tarostarot.com/cards/03-TheEmpress.webp",
      url: "https://tarostarot.com/tarot-cards/the-empress"
    },
    {
      slug: "the-emperor",
      name: "The Emperor",
      number: 4,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "authority",
        "leadership",
        "structure",
        "stability"
      ],
      reversedKeywords: [
        "tyranny",
        "rigidity",
        "control issues",
        "weak leadership"
      ],
      upright: "Authority, structure, leadership, and the establishment of order from chaos.",
      reversed: "Tyranny, rigidity, domination, or alternatively, weakness and lack of discipline.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, through structure, rules and steady authority"
      },
      astrology: {
        planet: "Mars",
        sign: "Aries",
        decan: null,
        dates: "March 21 - April 19",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life do I need more structure and discipline?",
      image: "https://cdn.tarostarot.com/cards/04-TheEmperor.webp",
      url: "https://tarostarot.com/tarot-cards/the-emperor"
    },
    {
      slug: "the-hierophant",
      name: "The Hierophant",
      number: 5,
      arcana: "major",
      suit: null,
      rank: null,
      element: "earth",
      uprightKeywords: [
        "tradition",
        "spiritual guidance",
        "education",
        "conformity"
      ],
      reversedKeywords: [
        "nonconformity",
        "challenging tradition",
        "free thinking",
        "dogma"
      ],
      upright: "Traditional values, spiritual guidance, education, and conformity to established systems.",
      reversed: "Challenging tradition, unconventional approaches, or rigid dogma blocking growth.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes by the established route, no to shortcuts"
      },
      astrology: {
        planet: "Venus",
        sign: "Taurus",
        decan: null,
        dates: "April 20 - May 20",
        elemental_dignity: null
      },
      reflectionPrompt: "What traditions or beliefs am I ready to question?",
      image: "https://cdn.tarostarot.com/cards/05-TheHierophant.webp",
      url: "https://tarostarot.com/tarot-cards/the-hierophant"
    },
    {
      slug: "the-lovers",
      name: "The Lovers",
      number: 6,
      arcana: "major",
      suit: null,
      rank: null,
      element: "air",
      uprightKeywords: [
        "love",
        "choices",
        "harmony",
        "partnership"
      ],
      reversedKeywords: [
        "disharmony",
        "poor choices",
        "indecision",
        "incompatibility"
      ],
      upright: "Love, harmony, partnerships, and important choices between different paths or values.",
      reversed: "Relationship disharmony, poor choices, or internal conflicts about values.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes when the choice is honest; the card is a choice as much as a match"
      },
      astrology: {
        planet: "Mercury",
        sign: "Gemini",
        decan: null,
        dates: "May 21 - June 20",
        elemental_dignity: null
      },
      reflectionPrompt: "What important choice am I facing, and how do my values guide this decision?",
      image: "https://cdn.tarostarot.com/cards/06-TheLovers.webp",
      url: "https://tarostarot.com/tarot-cards/the-lovers"
    },
    {
      slug: "the-chariot",
      name: "The Chariot",
      number: 7,
      arcana: "major",
      suit: null,
      rank: null,
      element: "water",
      uprightKeywords: [
        "victory",
        "control",
        "determination",
        "willpower"
      ],
      reversedKeywords: [
        "lack of control",
        "scattered energy",
        "misdirection",
        "aggressive behavior"
      ],
      upright: "Victory through willpower, determination, and the ability to control opposing forces.",
      reversed: "Lack of control, scattered energy, or being pulled in conflicting directions.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, won by will and keeping both hands on the reins"
      },
      astrology: {
        planet: "Moon",
        sign: "Cancer",
        decan: null,
        dates: "June 21 - July 22",
        elemental_dignity: null
      },
      reflectionPrompt: "What conflicting forces in my life need to be balanced and controlled?",
      image: "https://cdn.tarostarot.com/cards/07-TheChariot.webp",
      url: "https://tarostarot.com/tarot-cards/the-chariot"
    },
    {
      slug: "strength",
      name: "Strength",
      number: 8,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "inner strength",
        "patience",
        "courage",
        "gentle power"
      ],
      reversedKeywords: [
        "weakness",
        "overwhelm",
        "lack of control",
        "self-doubt"
      ],
      upright: "Inner strength, courage, and the power to overcome challenges through patience and love.",
      reversed: "Lack of inner strength, being overwhelmed, or misuse of power.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "A patient yes: steady nerve wins over force"
      },
      astrology: {
        planet: "Sun",
        sign: "Leo",
        decan: null,
        dates: "July 23 - August 22",
        elemental_dignity: null
      },
      reflectionPrompt: "What aspects of myself do I need to approach with more gentleness and patience?",
      image: "https://cdn.tarostarot.com/cards/08-Strength.webp",
      url: "https://tarostarot.com/tarot-cards/strength"
    },
    {
      slug: "the-hermit",
      name: "The Hermit",
      number: 9,
      arcana: "major",
      suit: null,
      rank: null,
      element: "earth",
      uprightKeywords: [
        "introspection",
        "inner wisdom",
        "solitude",
        "spiritual guidance"
      ],
      reversedKeywords: [
        "unhealthy isolation",
        "avoiding inner work",
        "stubbornness",
        "lost direction"
      ],
      upright: "Soul searching, seeking inner wisdom, and the need for solitude and introspection.",
      reversed: "Isolation, stubbornness, or avoiding necessary inner work.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for now: the lantern is for looking, not leaping"
      },
      astrology: {
        planet: "Mercury",
        sign: "Virgo",
        decan: null,
        dates: "August 23 - September 22",
        elemental_dignity: null
      },
      reflectionPrompt: "What truth am I seeking that requires me to go within?",
      image: "https://cdn.tarostarot.com/cards/09-TheHermit.webp",
      url: "https://tarostarot.com/tarot-cards/the-hermit"
    },
    {
      slug: "wheel-of-fortune",
      name: "Wheel of Fortune",
      number: 10,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "destiny",
        "good fortune",
        "divine timing",
        "life cycles"
      ],
      reversedKeywords: [
        "setbacks",
        "resistance to change",
        "bad luck",
        "stuck cycles"
      ],
      upright: "A turning point in life, good fortune, and alignment with destiny.",
      reversed: "Setbacks, resistance to change, or feeling out of control with life's cycles.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: the turn is in your favour, so move while it is"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Sagittarius/Pisces",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What patterns or cycles do I notice repeating in my life?",
      image: "https://cdn.tarostarot.com/cards/10-WheelOfFortune.webp",
      url: "https://tarostarot.com/tarot-cards/wheel-of-fortune"
    },
    {
      slug: "justice",
      name: "Justice",
      number: 11,
      arcana: "major",
      suit: null,
      rank: null,
      element: "air",
      uprightKeywords: [
        "balance",
        "fairness",
        "truth",
        "accountability"
      ],
      reversedKeywords: [
        "injustice",
        "imbalance",
        "lack of accountability",
        "unfair treatment"
      ],
      upright: "Balance, fairness, accountability, and the law of cause and effect in action.",
      reversed: "Injustice, imbalance, lack of accountability, or avoiding consequences.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes if your case is fair; the scales do not take sides"
      },
      astrology: {
        planet: "Venus",
        sign: "Libra",
        decan: null,
        dates: "September 23 - October 22",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life do I need to restore balance?",
      image: "https://cdn.tarostarot.com/cards/11-Justice.webp",
      url: "https://tarostarot.com/tarot-cards/justice"
    },
    {
      slug: "the-hanged-man",
      name: "The Hanged Man",
      number: 12,
      arcana: "major",
      suit: null,
      rank: null,
      element: "water",
      uprightKeywords: [
        "surrender",
        "new perspective",
        "letting go",
        "spiritual insight"
      ],
      reversedKeywords: [
        "resistance",
        "stagnation",
        "unnecessary sacrifice",
        "control issues"
      ],
      upright: "Surrender, sacrifice, gaining new perspective through letting go and waiting.",
      reversed: "Resistance to surrender, feeling stuck, or unnecessary self-sacrifice.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for action; yes only to waiting and seeing differently"
      },
      astrology: {
        planet: "Neptune",
        sign: "Pisces",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What do I need to surrender or let go of in my life?",
      image: "https://cdn.tarostarot.com/cards/12-TheHangedMan.webp",
      url: "https://tarostarot.com/tarot-cards/the-hanged-man"
    },
    {
      slug: "death",
      name: "Death",
      number: 13,
      arcana: "major",
      suit: null,
      rank: null,
      element: "water",
      uprightKeywords: [
        "transformation",
        "necessary endings",
        "rebirth",
        "renewal"
      ],
      reversedKeywords: [
        "resistance to change",
        "incomplete transformation",
        "fear of endings",
        "stagnation"
      ],
      upright: "Transformation, necessary endings, and rebirth into a new phase of life.",
      reversed: "Resistance to change, fear of transformation, or incomplete endings.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No to keeping things as they are; the change is the answer"
      },
      astrology: {
        planet: "Pluto",
        sign: "Scorpio",
        decan: null,
        dates: "October 23 - November 21",
        elemental_dignity: null
      },
      reflectionPrompt: "What in my life is ready to die or transform?",
      image: "https://cdn.tarostarot.com/cards/13-Death.webp",
      url: "https://tarostarot.com/tarot-cards/death"
    },
    {
      slug: "temperance",
      name: "Temperance",
      number: 14,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "balance",
        "moderation",
        "patience",
        "harmony"
      ],
      reversedKeywords: [
        "imbalance",
        "extremes",
        "impatience",
        "lack of harmony"
      ],
      upright: "Balance, moderation, patience, and the harmonious blending of opposing forces.",
      reversed: "Imbalance, extremes, impatience, or inability to find harmony.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, through patience, blending and the middle path"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Sagittarius",
        decan: null,
        dates: "November 22 - December 21",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life do I need to find better balance?",
      image: "https://cdn.tarostarot.com/cards/14-Temperance.webp",
      url: "https://tarostarot.com/tarot-cards/temperance"
    },
    {
      slug: "the-devil",
      name: "The Devil",
      number: 15,
      arcana: "major",
      suit: null,
      rank: null,
      element: "earth",
      uprightKeywords: [
        "bondage",
        "temptation",
        "illusion",
        "addiction"
      ],
      reversedKeywords: [
        "liberation",
        "freedom",
        "breaking chains",
        "overcoming addiction"
      ],
      upright: "Bondage to material desires, temptation, and the illusion of being trapped.",
      reversed: "Breaking free from bondage, overcoming addiction, or recognizing personal freedom.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: the chains are loose, but you are still wearing them"
      },
      astrology: {
        planet: "Saturn",
        sign: "Capricorn",
        decan: null,
        dates: "December 22 - January 19",
        elemental_dignity: null
      },
      reflectionPrompt: "What patterns or addictions am I ready to break free from?",
      image: "https://cdn.tarostarot.com/cards/15-TheDevil.webp",
      url: "https://tarostarot.com/tarot-cards/the-devil"
    },
    {
      slug: "the-tower",
      name: "The Tower",
      number: 16,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "sudden change",
        "awakening",
        "liberation",
        "breakthrough"
      ],
      reversedKeywords: [
        "change resistance",
        "avoided awakening",
        "gradual transformation",
        "upheaval denial"
      ],
      upright: "Sudden change, spiritual awakening, and liberation through destruction of false foundations.",
      reversed: "Resistance to change, avoiding necessary upheaval, or gradual transformation.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: what is being asked about will not survive the shock"
      },
      astrology: {
        planet: "Mars",
        sign: "Aries/Scorpio",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What false foundations in my life are ready to crumble?",
      image: "https://cdn.tarostarot.com/cards/16-TheTower.webp",
      url: "https://tarostarot.com/tarot-cards/the-tower"
    },
    {
      slug: "the-star",
      name: "The Star",
      number: 17,
      arcana: "major",
      suit: null,
      rank: null,
      element: "air",
      uprightKeywords: [
        "hope",
        "inspiration",
        "spiritual guidance",
        "renewal"
      ],
      reversedKeywords: [
        "lack of faith",
        "broken dreams",
        "spiritual disconnection",
        "lost hope"
      ],
      upright: "Hope, inspiration, spiritual guidance, and renewed faith after difficult times.",
      reversed: "Lack of faith, disconnection from guidance, or dreams deferred.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: hope with a reason behind it"
      },
      astrology: {
        planet: "Uranus",
        sign: "Aquarius",
        decan: null,
        dates: "January 20 - February 18",
        elemental_dignity: null
      },
      reflectionPrompt: "What dreams and wishes am I ready to trust the universe with?",
      image: "https://cdn.tarostarot.com/cards/17-TheStar.webp",
      url: "https://tarostarot.com/tarot-cards/the-star"
    },
    {
      slug: "the-moon",
      name: "The Moon",
      number: 18,
      arcana: "major",
      suit: null,
      rank: null,
      element: "water",
      uprightKeywords: [
        "illusion",
        "intuition",
        "uncertainty",
        "psychic sensitivity"
      ],
      reversedKeywords: [
        "emerging clarity",
        "illusion dispelling",
        "fear overcoming",
        "truth revelation"
      ],
      upright: "Illusion, intuition, unconscious fears, and navigating through uncertainty.",
      reversed: "Clarity emerging from confusion, overcoming illusions, or suppressed intuition.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for now: nothing here is what it looks like"
      },
      astrology: {
        planet: "Neptune",
        sign: "Pisces",
        decan: null,
        dates: "February 19 - March 20",
        elemental_dignity: null
      },
      reflectionPrompt: "What is my intuition telling me about this situation that my mind is ignoring?",
      image: "https://cdn.tarostarot.com/cards/18-TheMoon.webp",
      url: "https://tarostarot.com/tarot-cards/the-moon"
    },
    {
      slug: "the-sun",
      name: "The Sun",
      number: 19,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "joy",
        "success",
        "vitality",
        "achievement"
      ],
      reversedKeywords: [
        "delayed success",
        "temporary pessimism",
        "blocked joy",
        "dimmed confidence"
      ],
      upright: "Joy, success, vitality, and the achievement of happiness and enlightenment.",
      reversed: "Temporary clouds over success, delayed happiness, or difficulty accessing joy.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: the clearest yes in the deck"
      },
      astrology: {
        planet: "Sun",
        sign: "Leo",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What brings me the greatest joy and how can I incorporate more of it into my life?",
      image: "https://cdn.tarostarot.com/cards/19-TheSun.webp",
      url: "https://tarostarot.com/tarot-cards/the-sun"
    },
    {
      slug: "judgement",
      name: "Judgement",
      number: 20,
      arcana: "major",
      suit: null,
      rank: null,
      element: "fire",
      uprightKeywords: [
        "rebirth",
        "awakening",
        "higher calling",
        "spiritual renewal"
      ],
      reversedKeywords: [
        "spiritual resistance",
        "self-judgment",
        "delayed awakening",
        "forgiveness blocks"
      ],
      upright: "Spiritual rebirth, inner calling, awakening to higher purpose, and divine evaluation.",
      reversed: "Resistance to spiritual calling, harsh self-judgment, or delayed awakening.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a call you already know how to answer"
      },
      astrology: {
        planet: "Pluto",
        sign: "Scorpio",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What is my soul calling me to do or become?",
      image: "https://cdn.tarostarot.com/cards/20-Judgement.webp",
      url: "https://tarostarot.com/tarot-cards/judgement"
    },
    {
      slug: "the-world",
      name: "The World",
      number: 21,
      arcana: "major",
      suit: null,
      rank: null,
      element: "earth",
      uprightKeywords: [
        "completion",
        "achievement",
        "wholeness",
        "cosmic consciousness"
      ],
      reversedKeywords: [
        "incomplete goals",
        "external seeking",
        "integration resistance",
        "fear of completion"
      ],
      upright: "Completion, fulfillment, achievement of goals, and cosmic consciousness.",
      reversed: "Incomplete goals, seeking external completion, or resistance to wholeness.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: completion, success and the circle closing"
      },
      astrology: {
        planet: "Saturn",
        sign: "Capricorn/Aquarius",
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What major life cycle am I ready to complete?",
      image: "https://cdn.tarostarot.com/cards/21-TheWorld.webp",
      url: "https://tarostarot.com/tarot-cards/the-world"
    },
    {
      slug: "ace-of-wands",
      name: "Ace of Wands",
      number: 1,
      arcana: "minor",
      suit: "wands",
      rank: "ace",
      element: "fire",
      uprightKeywords: [
        "new beginnings",
        "creative spark",
        "inspiration",
        "potential"
      ],
      reversedKeywords: [
        "creative blocks",
        "false starts",
        "misdirected energy",
        "lack of motivation"
      ],
      upright: "A new creative or spiritual beginning filled with passionate energy and unlimited potential.",
      reversed: "Blocked creativity, false starts, or misdirected energy preventing progress.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a new spark with real growth on it"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What new creative project or idea am I feeling inspired to begin?",
      image: "https://cdn.tarostarot.com/cards/Wands01.webp",
      url: "https://tarostarot.com/tarot-cards/ace-of-wands"
    },
    {
      slug: "two-of-wands",
      name: "Two of Wands",
      number: 2,
      arcana: "minor",
      suit: "wands",
      rank: "two",
      element: "fire",
      uprightKeywords: [
        "planning",
        "personal power",
        "future focus",
        "strategic thinking"
      ],
      reversedKeywords: [
        "indecision",
        "fear of change",
        "poor planning",
        "missed opportunities"
      ],
      upright: "Planning for the future, taking control of your destiny, and preparing for expansion.",
      reversed: "Lack of planning, fear of change, or waiting too long to take action.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, once you stop surveying and choose a direction"
      },
      astrology: {
        planet: "Mars",
        sign: "Aries",
        decan: 1,
        dates: "March 21-30",
        elemental_dignity: null
      },
      reflectionPrompt: "What long-term goals am I ready to commit to and plan for?",
      image: "https://cdn.tarostarot.com/cards/Wands02.webp",
      url: "https://tarostarot.com/tarot-cards/two-of-wands"
    },
    {
      slug: "three-of-wands",
      name: "Three of Wands",
      number: 3,
      arcana: "minor",
      suit: "wands",
      rank: "three",
      element: "fire",
      uprightKeywords: [
        "expansion",
        "progress",
        "overseas opportunities",
        "growth"
      ],
      reversedKeywords: [
        "delays",
        "lack of foresight",
        "missed opportunities",
        "limited thinking"
      ],
      upright: "Expansion of horizons, progress on long-term goals, and opportunities from afar.",
      reversed: "Lack of foresight, delays in progress, or missed opportunities for expansion.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: what you sent out is on its way back"
      },
      astrology: {
        planet: "Sun",
        sign: "Aries",
        decan: 2,
        dates: "March 31 - April 10",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I expand my horizons beyond my current environment?",
      image: "https://cdn.tarostarot.com/cards/Wands03.webp",
      url: "https://tarostarot.com/tarot-cards/three-of-wands"
    },
    {
      slug: "four-of-wands",
      name: "Four of Wands",
      number: 4,
      arcana: "minor",
      suit: "wands",
      rank: "four",
      element: "fire",
      uprightKeywords: [
        "celebration",
        "achievement",
        "harmony",
        "stability"
      ],
      reversedKeywords: [
        "cancelled plans",
        "lack of harmony",
        "delayed recognition",
        "community conflict"
      ],
      upright: "A time of celebration, harmony, and achievement after hard work and dedication.",
      reversed: "Cancelled celebrations, lack of harmony, or delays in achieving stability.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: celebration, stability and a place to come home to"
      },
      astrology: {
        planet: "Venus",
        sign: "Aries",
        decan: 3,
        dates: "April 11-20",
        elemental_dignity: null
      },
      reflectionPrompt: "What achievements in my life deserve celebration?",
      image: "https://cdn.tarostarot.com/cards/Wands04.webp",
      url: "https://tarostarot.com/tarot-cards/four-of-wands"
    },
    {
      slug: "five-of-wands",
      name: "Five of Wands",
      number: 5,
      arcana: "minor",
      suit: "wands",
      rank: "five",
      element: "fire",
      uprightKeywords: [
        "competition",
        "creative tension",
        "growth through challenge",
        "healthy rivalry"
      ],
      reversedKeywords: [
        "conflict avoidance",
        "internal tension",
        "destructive competition",
        "self-doubt"
      ],
      upright: "Competition, creative tension, and challenges that ultimately lead to growth.",
      reversed: "Avoiding conflict, inner tension, or competition turning destructive.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: too many hands on the wand, no agreed direction"
      },
      astrology: {
        planet: "Saturn",
        sign: "Leo",
        decan: 1,
        dates: "July 22 - August 1",
        elemental_dignity: null
      },
      reflectionPrompt: "What conflicts in my life could be viewed as opportunities for growth?",
      image: "https://cdn.tarostarot.com/cards/Wands05.webp",
      url: "https://tarostarot.com/tarot-cards/five-of-wands"
    },
    {
      slug: "six-of-wands",
      name: "Six of Wands",
      number: 6,
      arcana: "minor",
      suit: "wands",
      rank: "six",
      element: "fire",
      uprightKeywords: [
        "victory",
        "recognition",
        "success",
        "achievement"
      ],
      reversedKeywords: [
        "lack of recognition",
        "private victories",
        "unacknowledged success",
        "false modesty"
      ],
      upright: "Victory, public recognition, and well-deserved success after overcoming challenges.",
      reversed: "Lack of recognition, private victories, or success without acknowledgment.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a win, and a win other people can see"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Leo",
        decan: 2,
        dates: "August 2-11",
        elemental_dignity: null
      },
      reflectionPrompt: "What achievements in my life deserve more recognition?",
      image: "https://cdn.tarostarot.com/cards/Wands06.webp",
      url: "https://tarostarot.com/tarot-cards/six-of-wands"
    },
    {
      slug: "seven-of-wands",
      name: "Seven of Wands",
      number: 7,
      arcana: "minor",
      suit: "wands",
      rank: "seven",
      element: "fire",
      uprightKeywords: [
        "defense",
        "perseverance",
        "courage",
        "standing ground"
      ],
      reversedKeywords: [
        "giving up",
        "overwhelmed",
        "lack of confidence",
        "unnecessary battles"
      ],
      upright: "Defending your position, standing your ground, and persevering against challenges.",
      reversed: "Giving up too easily, being overwhelmed by challenges, or lack of confidence in your position.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, if you hold your ground; the high ground is yours"
      },
      astrology: {
        planet: "Mars",
        sign: "Leo",
        decan: 3,
        dates: "August 12-22",
        elemental_dignity: null
      },
      reflectionPrompt: "What principles or positions in my life are worth defending?",
      image: "https://cdn.tarostarot.com/cards/Wands07.webp",
      url: "https://tarostarot.com/tarot-cards/seven-of-wands"
    },
    {
      slug: "eight-of-wands",
      name: "Eight of Wands",
      number: 8,
      arcana: "minor",
      suit: "wands",
      rank: "eight",
      element: "fire",
      uprightKeywords: [
        "swift action",
        "rapid progress",
        "momentum",
        "speed"
      ],
      reversedKeywords: [
        "delays",
        "blocked communication",
        "slow progress",
        "impatience"
      ],
      upright: "Swift action, rapid progress, and momentum building toward your goals.",
      reversed: "Delays, blocked communication, or impatience with slow progress.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, and fast: things are already in motion"
      },
      astrology: {
        planet: "Mercury",
        sign: "Sagittarius",
        decan: 1,
        dates: "November 23 - December 2",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life am I ready for rapid progress and change?",
      image: "https://cdn.tarostarot.com/cards/Wands08.webp",
      url: "https://tarostarot.com/tarot-cards/eight-of-wands"
    },
    {
      slug: "nine-of-wands",
      name: "Nine of Wands",
      number: 9,
      arcana: "minor",
      suit: "wands",
      rank: "nine",
      element: "fire",
      uprightKeywords: [
        "resilience",
        "persistence",
        "battle-tested",
        "final push"
      ],
      reversedKeywords: [
        "giving up early",
        "excessive defensiveness",
        "overwhelmed",
        "rigid boundaries"
      ],
      upright: "Resilience in the face of challenges, persistence despite setbacks, and guarding your achievements.",
      reversed: "Giving up too early, excessive defensiveness, or being overwhelmed by challenges.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, nearly there: one more stand and it holds"
      },
      astrology: {
        planet: "Moon",
        sign: "Sagittarius",
        decan: 2,
        dates: "December 3-12",
        elemental_dignity: null
      },
      reflectionPrompt: "What experiences have made me stronger and more resilient?",
      image: "https://cdn.tarostarot.com/cards/Wands09.webp",
      url: "https://tarostarot.com/tarot-cards/nine-of-wands"
    },
    {
      slug: "ten-of-wands",
      name: "Ten of Wands",
      number: 10,
      arcana: "minor",
      suit: "wands",
      rank: "ten",
      element: "fire",
      uprightKeywords: [
        "heavy burden",
        "approaching completion",
        "hard work",
        "final push"
      ],
      reversedKeywords: [
        "releasing burdens",
        "delegation",
        "avoiding responsibility",
        "lightened load"
      ],
      upright: "Heavy responsibilities, hard work paying off, and approaching the completion of a major goal.",
      reversed: "Releasing burdens, delegating responsibilities, or avoiding necessary commitments.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: the load is too heavy to carry as it is"
      },
      astrology: {
        planet: "Saturn",
        sign: "Sagittarius",
        decan: 3,
        dates: "December 13-21",
        elemental_dignity: null
      },
      reflectionPrompt: "What burdens in my life are necessary, and which could be released or delegated?",
      image: "https://cdn.tarostarot.com/cards/Wands10.webp",
      url: "https://tarostarot.com/tarot-cards/ten-of-wands"
    },
    {
      slug: "page-of-wands",
      name: "Page of Wands",
      number: 11,
      arcana: "minor",
      suit: "wands",
      rank: "page",
      element: "fire",
      uprightKeywords: [
        "enthusiasm",
        "creative inspiration",
        "new opportunities",
        "exploration"
      ],
      reversedKeywords: [
        "lack of direction",
        "impulsiveness",
        "blocked creativity",
        "poor follow-through"
      ],
      upright: "Enthusiastic exploration, creative inspiration, and messages about new opportunities.",
      reversed: "Lack of direction, impulsiveness, or blocked creative messages.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: good news, a new spark, an eager start"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Earth of Fire"
      },
      reflectionPrompt: "What new creative opportunities am I being called to explore?",
      image: "https://cdn.tarostarot.com/cards/Wands11.webp",
      url: "https://tarostarot.com/tarot-cards/page-of-wands"
    },
    {
      slug: "knight-of-wands",
      name: "Knight of Wands",
      number: 12,
      arcana: "minor",
      suit: "wands",
      rank: "knight",
      element: "fire",
      uprightKeywords: [
        "swift action",
        "passionate pursuit",
        "fearless adventure",
        "rapid change"
      ],
      reversedKeywords: [
        "recklessness",
        "misdirected energy",
        "destructive impulsiveness",
        "frustrated action"
      ],
      upright: "Swift action, passionate pursuit of goals, and fearless adventure.",
      reversed: "Recklessness, impulsiveness without direction, or frustrated action.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, at full speed; aim before you charge"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Fire of Fire"
      },
      reflectionPrompt: "Where in my life am I being too impulsive and need more planning?",
      image: "https://cdn.tarostarot.com/cards/Wands12.webp",
      url: "https://tarostarot.com/tarot-cards/knight-of-wands"
    },
    {
      slug: "queen-of-wands",
      name: "Queen of Wands",
      number: 13,
      arcana: "minor",
      suit: "wands",
      rank: "queen",
      element: "fire",
      uprightKeywords: [
        "confident leadership",
        "charismatic personality",
        "inspiring others",
        "personal magnetism"
      ],
      reversedKeywords: [
        "lack of confidence",
        "jealousy",
        "manipulative charm",
        "domineering behavior"
      ],
      upright: "Confident leadership, charismatic personality, and the ability to inspire and attract others.",
      reversed: "Lack of confidence, jealousy, or using charm manipulatively.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: confidence attracts the result"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Water of Fire"
      },
      reflectionPrompt: "How can I better embrace and express my natural confidence?",
      image: "https://cdn.tarostarot.com/cards/Wands13.webp",
      url: "https://tarostarot.com/tarot-cards/queen-of-wands"
    },
    {
      slug: "king-of-wands",
      name: "King of Wands",
      number: 14,
      arcana: "minor",
      suit: "wands",
      rank: "king",
      element: "fire",
      uprightKeywords: [
        "masterful leadership",
        "visionary thinking",
        "inspiring authority",
        "creative mastery"
      ],
      reversedKeywords: [
        "authoritarian behavior",
        "abuse of power",
        "ineffective leadership",
        "dominating authority"
      ],
      upright: "Masterful leadership, visionary thinking, and the ability to inspire others to achieve great things.",
      reversed: "Authoritarian behavior, abuse of power, or inability to lead effectively.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, with leadership and a long view"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Air of Fire"
      },
      reflectionPrompt: "How can I use my leadership abilities to better serve and inspire others?",
      image: "https://cdn.tarostarot.com/cards/Wands14.webp",
      url: "https://tarostarot.com/tarot-cards/king-of-wands"
    },
    {
      slug: "ace-of-cups",
      name: "Ace of Cups",
      number: 1,
      arcana: "minor",
      suit: "cups",
      rank: "ace",
      element: "water",
      uprightKeywords: [
        "new emotional beginnings",
        "spiritual awakening",
        "overflowing love",
        "divine grace"
      ],
      reversedKeywords: [
        "emotional blockages",
        "repressed feelings",
        "spiritual disconnection",
        "closed heart"
      ],
      upright: "New emotional beginnings, spiritual awakening, and overflowing love and compassion.",
      reversed: "Emotional blockages, repressed feelings, or difficulty expressing or receiving love.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a new feeling, offered freely"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "How can I open my heart more fully to love and compassion?",
      image: "https://cdn.tarostarot.com/cards/Cups01.webp",
      url: "https://tarostarot.com/tarot-cards/ace-of-cups"
    },
    {
      slug: "two-of-cups",
      name: "Two of Cups",
      number: 2,
      arcana: "minor",
      suit: "cups",
      rank: "two",
      element: "water",
      uprightKeywords: [
        "harmonious partnership",
        "mutual connection",
        "shared understanding",
        "emotional equality"
      ],
      reversedKeywords: [
        "relationship disharmony",
        "imbalanced partnership",
        "emotional disconnection",
        "one-sided relationships"
      ],
      upright: "Harmonious partnerships, mutual connections, and the joy of shared emotional experiences.",
      reversed: "Relationship disharmony, imbalanced partnerships, or disconnection from others.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: mutual, matched and meant to be shared"
      },
      astrology: {
        planet: "Venus",
        sign: "Cancer",
        decan: 1,
        dates: "June 21 - July 1",
        elemental_dignity: null
      },
      reflectionPrompt: "What relationships in my life bring the greatest harmony and mutual support?",
      image: "https://cdn.tarostarot.com/cards/Cups02.webp",
      url: "https://tarostarot.com/tarot-cards/two-of-cups"
    },
    {
      slug: "three-of-cups",
      name: "Three of Cups",
      number: 3,
      arcana: "minor",
      suit: "cups",
      rank: "three",
      element: "water",
      uprightKeywords: [
        "celebration",
        "friendship",
        "community support",
        "shared joy"
      ],
      reversedKeywords: [
        "social conflicts",
        "isolation",
        "superficial friendships",
        "group drama"
      ],
      upright: "Celebration, friendship, and the joy of community and creative collaboration.",
      reversed: "Social conflicts, isolation from community, or superficial relationships lacking depth.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: celebration, friends and good news shared"
      },
      astrology: {
        planet: "Mercury",
        sign: "Cancer",
        decan: 2,
        dates: "July 2-11",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I better contribute to my community and social circles?",
      image: "https://cdn.tarostarot.com/cards/Cups03.webp",
      url: "https://tarostarot.com/tarot-cards/three-of-cups"
    },
    {
      slug: "four-of-cups",
      name: "Four of Cups",
      number: 4,
      arcana: "minor",
      suit: "cups",
      rank: "four",
      element: "water",
      uprightKeywords: [
        "contemplation",
        "reassessment",
        "emotional introspection",
        "missed opportunities"
      ],
      reversedKeywords: [
        "renewed motivation",
        "accepting opportunities",
        "emerging from stagnation",
        "renewed enthusiasm"
      ],
      upright: "Contemplation, emotional withdrawal, and the need to reassess current situations and opportunities.",
      reversed: "Renewed motivation, accepting opportunities, or emerging from a period of apathy and withdrawal.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for now: the offer is there and you are not looking at it"
      },
      astrology: {
        planet: "Moon",
        sign: "Cancer",
        decan: 3,
        dates: "July 12-21",
        elemental_dignity: null
      },
      reflectionPrompt: "What opportunities in my life might I be overlooking or taking for granted?",
      image: "https://cdn.tarostarot.com/cards/Cups04.webp",
      url: "https://tarostarot.com/tarot-cards/four-of-cups"
    },
    {
      slug: "five-of-cups",
      name: "Five of Cups",
      number: 5,
      arcana: "minor",
      suit: "cups",
      rank: "five",
      element: "water",
      uprightKeywords: [
        "emotional loss",
        "disappointment",
        "learning from failure",
        "hope remains"
      ],
      reversedKeywords: [
        "recovery from loss",
        "acceptance",
        "renewed hope",
        "healing from grief"
      ],
      upright: "Loss, grief, and disappointment, but with hope for recovery and lessons to be learned.",
      reversed: "Recovery from loss, acceptance of past disappointments, or moving forward with renewed hope.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: grief is in charge, with two cups still standing"
      },
      astrology: {
        planet: "Mars",
        sign: "Scorpio",
        decan: 1,
        dates: "October 23 - November 1",
        elemental_dignity: null
      },
      reflectionPrompt: "What losses in my life need to be properly grieved and processed?",
      image: "https://cdn.tarostarot.com/cards/Cups05.webp",
      url: "https://tarostarot.com/tarot-cards/five-of-cups"
    },
    {
      slug: "six-of-cups",
      name: "Six of Cups",
      number: 6,
      arcana: "minor",
      suit: "cups",
      rank: "six",
      element: "water",
      uprightKeywords: [
        "childhood nostalgia",
        "past connections",
        "innocent love",
        "emotional healing"
      ],
      reversedKeywords: [
        "stuck in past",
        "unhealthy nostalgia",
        "inability to move forward",
        "romanticizing memories"
      ],
      upright: "Nostalgia, childhood memories, and finding healing and joy through connections to the past.",
      reversed: "Living in the past, inability to move forward, or romanticizing memories unhealthily.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: kindness, familiarity and something from the past returning"
      },
      astrology: {
        planet: "Sun",
        sign: "Scorpio",
        decan: 2,
        dates: "November 2-12",
        elemental_dignity: null
      },
      reflectionPrompt: "What positive aspects of my childhood can I integrate into my current life?",
      image: "https://cdn.tarostarot.com/cards/Cups06.webp",
      url: "https://tarostarot.com/tarot-cards/six-of-cups"
    },
    {
      slug: "seven-of-cups",
      name: "Seven of Cups",
      number: 7,
      arcana: "minor",
      suit: "cups",
      rank: "seven",
      element: "water",
      uprightKeywords: [
        "overwhelming choices",
        "illusions vs reality",
        "scattered energy",
        "need for focus"
      ],
      reversedKeywords: [
        "gaining clarity",
        "decisive choices",
        "grounding in reality",
        "focused direction"
      ],
      upright: "Multiple options creating confusion, illusions, and the need to distinguish between realistic goals and fantasies.",
      reversed: "Gaining clarity, making decisive choices, or coming down from illusions to face reality.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: too many options and none of them chosen"
      },
      astrology: {
        planet: "Venus",
        sign: "Scorpio",
        decan: 3,
        dates: "November 13-22",
        elemental_dignity: null
      },
      reflectionPrompt: "Which of my current options are based on realistic assessment and which on wishful thinking?",
      image: "https://cdn.tarostarot.com/cards/Cups07.webp",
      url: "https://tarostarot.com/tarot-cards/seven-of-cups"
    },
    {
      slug: "eight-of-cups",
      name: "Eight of Cups",
      number: 8,
      arcana: "minor",
      suit: "cups",
      rank: "eight",
      element: "water",
      uprightKeywords: [
        "spiritual seeking",
        "abandoning the familiar",
        "search for meaning",
        "courageous departure"
      ],
      reversedKeywords: [
        "fear of change",
        "avoiding necessary transitions",
        "clinging to security",
        "completing inner journey"
      ],
      upright: "Spiritual seeking, abandoning what no longer serves, and embarking on a journey for deeper meaning.",
      reversed: "Fear of abandoning security, avoiding necessary change, or returning to what was left behind.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: the honest answer is to walk away"
      },
      astrology: {
        planet: "Saturn",
        sign: "Pisces",
        decan: 1,
        dates: "February 19-28",
        elemental_dignity: null
      },
      reflectionPrompt: "What in my life appears successful but no longer brings me satisfaction?",
      image: "https://cdn.tarostarot.com/cards/Cups08.webp",
      url: "https://tarostarot.com/tarot-cards/eight-of-cups"
    },
    {
      slug: "nine-of-cups",
      name: "Nine of Cups",
      number: 9,
      arcana: "minor",
      suit: "cups",
      rank: "nine",
      element: "water",
      uprightKeywords: [
        "wishes fulfilled",
        "emotional satisfaction",
        "personal contentment",
        "gratitude"
      ],
      reversedKeywords: [
        "inner dissatisfaction",
        "superficial happiness",
        "unrealistic expectations",
        "never satisfied"
      ],
      upright: "Emotional fulfillment, satisfaction, wishes coming true, and deep personal contentment.",
      reversed: "Inner dissatisfaction, unrealistic expectations, or superficial happiness that lacks depth.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: the wish card, and the wish is granted"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Pisces",
        decan: 2,
        dates: "March 1-10",
        elemental_dignity: null
      },
      reflectionPrompt: "What achievements in my life deserve celebration and gratitude?",
      image: "https://cdn.tarostarot.com/cards/Cups09.webp",
      url: "https://tarostarot.com/tarot-cards/nine-of-cups"
    },
    {
      slug: "ten-of-cups",
      name: "Ten of Cups",
      number: 10,
      arcana: "minor",
      suit: "cups",
      rank: "ten",
      element: "water",
      uprightKeywords: [
        "emotional completion",
        "family harmony",
        "lasting happiness",
        "love legacy"
      ],
      reversedKeywords: [
        "family discord",
        "relationship problems",
        "unrealistic expectations",
        "harmony disruption"
      ],
      upright: "Complete emotional fulfillment, family harmony, and the achievement of lasting happiness.",
      reversed: "Family discord, unrealistic relationship expectations, or temporary disruption of harmony.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: lasting happiness, family and a home that holds"
      },
      astrology: {
        planet: "Mars",
        sign: "Pisces",
        decan: 3,
        dates: "March 11-20",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I contribute to greater harmony in my family and community?",
      image: "https://cdn.tarostarot.com/cards/Cups10.webp",
      url: "https://tarostarot.com/tarot-cards/ten-of-cups"
    },
    {
      slug: "page-of-cups",
      name: "Page of Cups",
      number: 11,
      arcana: "minor",
      suit: "cups",
      rank: "page",
      element: "water",
      uprightKeywords: [
        "emotional messages",
        "creative inspiration",
        "intuitive guidance",
        "artistic sensitivity"
      ],
      reversedKeywords: [
        "blocked creativity",
        "emotional immaturity",
        "ignored intuition",
        "spiritual resistance"
      ],
      upright: "Emotional messages, creative inspiration, and openness to intuitive guidance and new emotional experiences.",
      reversed: "Blocked creativity, emotional immaturity, or ignoring intuitive messages and inner guidance.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a gentle surprise, a message, a feeling spoken"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Earth of Water"
      },
      reflectionPrompt: "What creative or emotional messages am I receiving that I haven't fully acknowledged?",
      image: "https://cdn.tarostarot.com/cards/Cups11.webp",
      url: "https://tarostarot.com/tarot-cards/page-of-cups"
    },
    {
      slug: "knight-of-cups",
      name: "Knight of Cups",
      number: 12,
      arcana: "minor",
      suit: "cups",
      rank: "knight",
      element: "water",
      uprightKeywords: [
        "following your heart",
        "pursuing dreams",
        "emotional action",
        "romantic idealism"
      ],
      reversedKeywords: [
        "unrealistic dreams",
        "emotional manipulation",
        "impractical idealism",
        "mood-driven actions"
      ],
      upright: "Following your heart, pursuing dreams with passion, and taking action based on emotional truth.",
      reversed: "Unrealistic dreams, emotional manipulation, or acting on emotion without considering consequences.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: an offer made from the heart, arriving slowly"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Fire of Water"
      },
      reflectionPrompt: "What dreams or ideals am I being called to pursue with greater passion?",
      image: "https://cdn.tarostarot.com/cards/Cups12.webp",
      url: "https://tarostarot.com/tarot-cards/knight-of-cups"
    },
    {
      slug: "queen-of-cups",
      name: "Queen of Cups",
      number: 13,
      arcana: "minor",
      suit: "cups",
      rank: "queen",
      element: "water",
      uprightKeywords: [
        "emotional mastery",
        "intuitive wisdom",
        "compassionate guidance",
        "healing presence"
      ],
      reversedKeywords: [
        "emotional overwhelm",
        "codependency",
        "poor boundaries",
        "emotional martyrdom"
      ],
      upright: "Emotional mastery, intuitive wisdom, and the ability to nurture and heal through compassionate understanding.",
      reversed: "Emotional overwhelm, codependency, or losing boundaries in attempts to help others.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: kindness and intuition lead to the right result"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Water of Water"
      },
      reflectionPrompt: "How can I better trust and use my intuitive abilities in daily life?",
      image: "https://cdn.tarostarot.com/cards/Cups13.webp",
      url: "https://tarostarot.com/tarot-cards/queen-of-cups"
    },
    {
      slug: "king-of-cups",
      name: "King of Cups",
      number: 14,
      arcana: "minor",
      suit: "cups",
      rank: "king",
      element: "water",
      uprightKeywords: [
        "emotional mastery",
        "wise leadership",
        "diplomatic wisdom",
        "calm authority"
      ],
      reversedKeywords: [
        "emotional manipulation",
        "moody leadership",
        "suppressed emotions",
        "controlling behavior"
      ],
      upright: "Emotional mastery, wise leadership, and the ability to remain calm and balanced in turbulent situations.",
      reversed: "Emotional manipulation, moodiness affecting leadership, or suppressed feelings leading to control issues.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, through calm and composure; the sea is rough and the throne is steady"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Air of Water"
      },
      reflectionPrompt: "How can I better balance emotional sensitivity with strong leadership?",
      image: "https://cdn.tarostarot.com/cards/Cups14.webp",
      url: "https://tarostarot.com/tarot-cards/king-of-cups"
    },
    {
      slug: "ace-of-swords",
      name: "Ace of Swords",
      number: 1,
      arcana: "minor",
      suit: "swords",
      rank: "ace",
      element: "air",
      uprightKeywords: [
        "mental clarity",
        "breakthrough insight",
        "truth revealed",
        "intellectual power"
      ],
      reversedKeywords: [
        "mental confusion",
        "blocked insights",
        "clouded judgment",
        "information overload"
      ],
      upright: "Mental clarity, breakthrough insights, and the power of truth to cut through confusion.",
      reversed: "Mental confusion, blocked insights, or misuse of intellectual power.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: clarity cuts through, and the truth favours you"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What situation in my life needs the clarity and truth that clear thinking can provide?",
      image: "https://cdn.tarostarot.com/cards/Swords01.webp",
      url: "https://tarostarot.com/tarot-cards/ace-of-swords"
    },
    {
      slug: "two-of-swords",
      name: "Two of Swords",
      number: 2,
      arcana: "minor",
      suit: "swords",
      rank: "two",
      element: "air",
      uprightKeywords: [
        "mental stalemate",
        "difficult decisions",
        "need for clarity",
        "avoiding choice consequences"
      ],
      reversedKeywords: [
        "breaking through indecision",
        "gaining decision clarity",
        "choosing action over avoidance",
        "mental breakthrough"
      ],
      upright: "Mental stalemate, difficult decisions requiring careful consideration, and the need to remove mental blindfolds.",
      reversed: "Breaking through indecision, gaining clarity, or making necessary but difficult choices.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: a stalemate held in place by a blindfold"
      },
      astrology: {
        planet: "Moon",
        sign: "Libra",
        decan: 1,
        dates: "September 23 - October 2",
        elemental_dignity: null
      },
      reflectionPrompt: "What decision am I avoiding that needs to be made?",
      image: "https://cdn.tarostarot.com/cards/Swords02.webp",
      url: "https://tarostarot.com/tarot-cards/two-of-swords"
    },
    {
      slug: "three-of-swords",
      name: "Three of Swords",
      number: 3,
      arcana: "minor",
      suit: "swords",
      rank: "three",
      element: "air",
      uprightKeywords: [
        "emotional pain",
        "necessary grief",
        "heartbreak healing",
        "painful growth"
      ],
      reversedKeywords: [
        "healing from heartbreak",
        "releasing emotional pain",
        "post-trauma growth",
        "grief recovery"
      ],
      upright: "Heartbreak, emotional pain, and the necessary process of grieving loss or betrayal.",
      reversed: "Healing from heartbreak, releasing pain, or moving forward after emotional trauma.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: heartbreak is the subject, and healing is the sequel"
      },
      astrology: {
        planet: "Saturn",
        sign: "Libra",
        decan: 2,
        dates: "October 3-12",
        elemental_dignity: null
      },
      reflectionPrompt: "What emotional pain do I need to acknowledge and process rather than avoid?",
      image: "https://cdn.tarostarot.com/cards/Swords03.webp",
      url: "https://tarostarot.com/tarot-cards/three-of-swords"
    },
    {
      slug: "four-of-swords",
      name: "Four of Swords",
      number: 4,
      arcana: "minor",
      suit: "swords",
      rank: "four",
      element: "air",
      uprightKeywords: [
        "mental rest",
        "strategic pause",
        "contemplative peace",
        "mind recuperation"
      ],
      reversedKeywords: [
        "restlessness",
        "meditation difficulty",
        "emerging from rest",
        "action readiness"
      ],
      upright: "Mental rest, strategic pause, and the need for contemplation before taking action.",
      reversed: "Restlessness, inability to rest, or emerging from a period of contemplation ready for action.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for now: rest first, then the answer"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Libra",
        decan: 3,
        dates: "October 13-22",
        elemental_dignity: null
      },
      reflectionPrompt: "What areas of my life need a strategic pause for rest and reflection?",
      image: "https://cdn.tarostarot.com/cards/Swords04.webp",
      url: "https://tarostarot.com/tarot-cards/four-of-swords"
    },
    {
      slug: "five-of-swords",
      name: "Five of Swords",
      number: 5,
      arcana: "minor",
      suit: "swords",
      rank: "five",
      element: "air",
      uprightKeywords: [
        "hollow victory",
        "unfair conflict",
        "damaged relationships",
        "pyrrhic win"
      ],
      reversedKeywords: [
        "learning from defeat",
        "releasing competition",
        "seeking reconciliation",
        "conflict healing"
      ],
      upright: "Conflict, defeat, and hollow victories that come at too high a cost.",
      reversed: "Learning from defeat, releasing competitive patterns, or seeking reconciliation.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: a win that costs more than it is worth"
      },
      astrology: {
        planet: "Venus",
        sign: "Aquarius",
        decan: 1,
        dates: "January 20-29",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life am I winning battles but losing the war?",
      image: "https://cdn.tarostarot.com/cards/Swords05.webp",
      url: "https://tarostarot.com/tarot-cards/five-of-swords"
    },
    {
      slug: "six-of-swords",
      name: "Six of Swords",
      number: 6,
      arcana: "minor",
      suit: "swords",
      rank: "six",
      element: "air",
      uprightKeywords: [
        "positive transition",
        "gradual healing",
        "guided journey",
        "moving toward peace"
      ],
      reversedKeywords: [
        "change resistance",
        "transition delays",
        "help rejection",
        "healing setbacks"
      ],
      upright: "Transition from difficulties, gradual healing, and guided journey toward better times.",
      reversed: "Resistance to change, delayed transition, or difficulty accepting help.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a quiet crossing to calmer water"
      },
      astrology: {
        planet: "Mercury",
        sign: "Aquarius",
        decan: 2,
        dates: "January 30 - February 8",
        elemental_dignity: null
      },
      reflectionPrompt: "What difficult situation am I ready to transition away from?",
      image: "https://cdn.tarostarot.com/cards/Swords06.webp",
      url: "https://tarostarot.com/tarot-cards/six-of-swords"
    },
    {
      slug: "seven-of-swords",
      name: "Seven of Swords",
      number: 7,
      arcana: "minor",
      suit: "swords",
      rank: "seven",
      element: "air",
      uprightKeywords: [
        "strategic deception",
        "mental cleverness",
        "getting away with",
        "questionable ethics"
      ],
      reversedKeywords: [
        "deception exposed",
        "honest confession",
        "facing consequences",
        "authenticity choice"
      ],
      upright: "Deception, theft, strategic thinking, or getting away with questionable behavior.",
      reversed: "Getting caught, confession, or choosing honesty over deception.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: something is being taken or hidden"
      },
      astrology: {
        planet: "Moon",
        sign: "Aquarius",
        decan: 3,
        dates: "February 9-18",
        elemental_dignity: null
      },
      reflectionPrompt: "Where in my life am I being deceptive or dishonest with others?",
      image: "https://cdn.tarostarot.com/cards/Swords07.webp",
      url: "https://tarostarot.com/tarot-cards/seven-of-swords"
    },
    {
      slug: "eight-of-swords",
      name: "Eight of Swords",
      number: 8,
      arcana: "minor",
      suit: "swords",
      rank: "eight",
      element: "air",
      uprightKeywords: [
        "mental prison",
        "self-imposed limitations",
        "feeling powerless",
        "restricted perspective"
      ],
      reversedKeywords: [
        "mental liberation",
        "recognizing options",
        "breaking limiting beliefs",
        "taking empowering action"
      ],
      upright: "Mental imprisonment, self-limiting beliefs, and feeling trapped by circumstances or thinking patterns.",
      reversed: "Breaking free from mental imprisonment, recognizing options, or taking steps toward liberation.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No for now: bound at the arms, blindfolded, and free to walk"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Gemini",
        decan: 1,
        dates: "May 21-31",
        elemental_dignity: null
      },
      reflectionPrompt: "What beliefs about my limitations might be self-imposed rather than real?",
      image: "https://cdn.tarostarot.com/cards/Swords08.webp",
      url: "https://tarostarot.com/tarot-cards/eight-of-swords"
    },
    {
      slug: "nine-of-swords",
      name: "Nine of Swords",
      number: 9,
      arcana: "minor",
      suit: "swords",
      rank: "nine",
      element: "air",
      uprightKeywords: [
        "anxiety",
        "mental anguish",
        "worry",
        "sleepless nights"
      ],
      reversedKeywords: [
        "anxiety recovery",
        "worry relief",
        "mental healing",
        "psychological breakthrough"
      ],
      upright: "Anxiety, worry, and mental anguish causing sleepless nights and psychological distress.",
      reversed: "Recovery from anxiety, overcoming worry, or finding relief from mental anguish.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: the fear is real, the thing feared mostly is not"
      },
      astrology: {
        planet: "Mars",
        sign: "Gemini",
        decan: 2,
        dates: "June 1-10",
        elemental_dignity: null
      },
      reflectionPrompt: "What specific worries are keeping me awake at night, and how realistic are they?",
      image: "https://cdn.tarostarot.com/cards/Swords09.webp",
      url: "https://tarostarot.com/tarot-cards/nine-of-swords"
    },
    {
      slug: "ten-of-swords",
      name: "Ten of Swords",
      number: 10,
      arcana: "minor",
      suit: "swords",
      rank: "ten",
      element: "air",
      uprightKeywords: [
        "absolute bottom",
        "painful completion",
        "transformation through suffering",
        "new cycle beginning"
      ],
      reversedKeywords: [
        "rock bottom recovery",
        "defeat avoidance",
        "trauma healing beginning",
        "resilient rebuilding"
      ],
      upright: "Rock bottom, complete defeat, but also the end of a painful cycle and promise of new beginnings.",
      reversed: "Recovery from rock bottom, avoiding complete defeat, or gradual healing from trauma.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: it is over, and the dawn behind it is real"
      },
      astrology: {
        planet: "Sun",
        sign: "Gemini",
        decan: 3,
        dates: "June 11-20",
        elemental_dignity: null
      },
      reflectionPrompt: "What cycle in my life has reached its absolute conclusion and needs to end?",
      image: "https://cdn.tarostarot.com/cards/Swords10.webp",
      url: "https://tarostarot.com/tarot-cards/ten-of-swords"
    },
    {
      slug: "page-of-swords",
      name: "Page of Swords",
      number: 11,
      arcana: "minor",
      suit: "swords",
      rank: "page",
      element: "air",
      uprightKeywords: [
        "intellectual curiosity",
        "mental agility",
        "clear communication",
        "learning enthusiasm"
      ],
      reversedKeywords: [
        "scattered thinking",
        "harmful communication",
        "intellectual manipulation",
        "gossipy behavior"
      ],
      upright: "Mental clarity, intellectual curiosity, and eagerness to learn and communicate new ideas.",
      reversed: "Mental scattered energy, gossip, or using intellect for harmful purposes.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: curiosity, a message and sharp new information"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Earth of Air"
      },
      reflectionPrompt: "How can I use my intellectual curiosity to learn and grow rather than to judge or manipulate?",
      image: "https://cdn.tarostarot.com/cards/Swords11.webp",
      url: "https://tarostarot.com/tarot-cards/page-of-swords"
    },
    {
      slug: "knight-of-swords",
      name: "Knight of Swords",
      number: 12,
      arcana: "minor",
      suit: "swords",
      rank: "knight",
      element: "air",
      uprightKeywords: [
        "quick mental action",
        "intellectual courage",
        "determined thinking",
        "impulsive decisions"
      ],
      reversedKeywords: [
        "reckless action",
        "harsh communication",
        "scattered mental energy",
        "impatient conflict"
      ],
      upright: "Quick action on ideas, charging ahead with determination, but potentially lacking patience for planning.",
      reversed: "Reckless actions, poor communication, or scattered mental energy causing problems.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, fast and blunt; mind what the charge knocks over"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Fire of Air"
      },
      reflectionPrompt: "Where am I acting too hastily without considering the full consequences?",
      image: "https://cdn.tarostarot.com/cards/Swords12.webp",
      url: "https://tarostarot.com/tarot-cards/knight-of-swords"
    },
    {
      slug: "queen-of-swords",
      name: "Queen of Swords",
      number: 13,
      arcana: "minor",
      suit: "swords",
      rank: "queen",
      element: "air",
      uprightKeywords: [
        "intellectual mastery",
        "clear communication",
        "life-tested wisdom",
        "independent thinking"
      ],
      reversedKeywords: [
        "harsh criticism",
        "cold communication",
        "intellectual cruelty",
        "judgmental behavior"
      ],
      upright: "Sharp intellect, clear communication, and wise discernment gained through life experience.",
      reversed: "Harsh criticism, cold communication, or using intellect as a weapon.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, on honest terms: clear eyes, clear words"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Water of Air"
      },
      reflectionPrompt: "How can I balance intellectual honesty with emotional sensitivity?",
      image: "https://cdn.tarostarot.com/cards/Swords13.webp",
      url: "https://tarostarot.com/tarot-cards/queen-of-swords"
    },
    {
      slug: "king-of-swords",
      name: "King of Swords",
      number: 14,
      arcana: "minor",
      suit: "swords",
      rank: "king",
      element: "air",
      uprightKeywords: [
        "intellectual mastery",
        "fair judgment",
        "authoritative leadership",
        "logical decision-making"
      ],
      reversedKeywords: [
        "authoritarian behavior",
        "harsh judgment",
        "intellectual tyranny",
        "cold logic domination"
      ],
      upright: "Mental authority, intellectual leadership, and the ability to make fair decisions through logical analysis.",
      reversed: "Authoritarian behavior, harsh judgment, or misuse of intellectual power.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, by logic and authority: the ruling is sound"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Air of Air"
      },
      reflectionPrompt: "How can I balance intellectual authority with compassion and understanding?",
      image: "https://cdn.tarostarot.com/cards/Swords14.webp",
      url: "https://tarostarot.com/tarot-cards/king-of-swords"
    },
    {
      slug: "ace-of-pentacles",
      name: "Ace of Pentacles",
      number: 1,
      arcana: "minor",
      suit: "pentacles",
      rank: "ace",
      element: "earth",
      uprightKeywords: [
        "new opportunity",
        "material abundance",
        "financial beginnings",
        "prosperity seed"
      ],
      reversedKeywords: [
        "missed opportunities",
        "poor planning",
        "materialism",
        "unrealistic expectations"
      ],
      upright: "A golden opportunity for material abundance and financial prosperity is being offered.",
      reversed: "Missed opportunities, poor financial decisions, or lack of practical planning.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a solid opportunity, offered and real"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: null
      },
      reflectionPrompt: "What new financial or career opportunity am I being presented with?",
      image: "https://cdn.tarostarot.com/cards/Pentacles01.webp",
      url: "https://tarostarot.com/tarot-cards/ace-of-pentacles"
    },
    {
      slug: "two-of-pentacles",
      name: "Two of Pentacles",
      number: 2,
      arcana: "minor",
      suit: "pentacles",
      rank: "two",
      element: "earth",
      uprightKeywords: [
        "balance",
        "adaptability",
        "juggling responsibilities",
        "flexibility"
      ],
      reversedKeywords: [
        "overwhelmed",
        "poor balance",
        "scattered energy",
        "lack of priorities"
      ],
      upright: "Successfully juggling multiple responsibilities while maintaining balance and adaptability.",
      reversed: "Overwhelmed by too many responsibilities, poor time management, or lack of prioritization.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, if you can keep both in the air"
      },
      astrology: {
        planet: "Jupiter",
        sign: "Capricorn",
        decan: 1,
        dates: "December 22-30",
        elemental_dignity: null
      },
      reflectionPrompt: "What areas of my life currently require better balance?",
      image: "https://cdn.tarostarot.com/cards/Pentacles02.webp",
      url: "https://tarostarot.com/tarot-cards/two-of-pentacles"
    },
    {
      slug: "three-of-pentacles",
      name: "Three of Pentacles",
      number: 3,
      arcana: "minor",
      suit: "pentacles",
      rank: "three",
      element: "earth",
      uprightKeywords: [
        "teamwork",
        "collaboration",
        "shared expertise",
        "collective success"
      ],
      reversedKeywords: [
        "poor teamwork",
        "collaboration conflicts",
        "ego issues",
        "lack of cooperation"
      ],
      upright: "Success through teamwork, collaboration, and the sharing of skills and expertise.",
      reversed: "Lack of teamwork, conflicts in collaboration, or working alone when partnership is needed.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, through teamwork and skill recognised"
      },
      astrology: {
        planet: "Mars",
        sign: "Capricorn",
        decan: 2,
        dates: "December 31 - January 9",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I better collaborate with others in my current projects?",
      image: "https://cdn.tarostarot.com/cards/Pentacles03.webp",
      url: "https://tarostarot.com/tarot-cards/three-of-pentacles"
    },
    {
      slug: "four-of-pentacles",
      name: "Four of Pentacles",
      number: 4,
      arcana: "minor",
      suit: "pentacles",
      rank: "four",
      element: "earth",
      uprightKeywords: [
        "security",
        "stability",
        "conservation",
        "material control"
      ],
      reversedKeywords: [
        "materialism",
        "greed",
        "financial recklessness",
        "money obsession"
      ],
      upright: "A focus on security and stability through careful conservation and control of resources.",
      reversed: "Excessive materialism, greed, or the opposite extreme of reckless spending and insecurity.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: holding on too tightly for anything to move"
      },
      astrology: {
        planet: "Sun",
        sign: "Capricorn",
        decan: 3,
        dates: "January 10-19",
        elemental_dignity: null
      },
      reflectionPrompt: "What am I holding onto too tightly that might be limiting my growth?",
      image: "https://cdn.tarostarot.com/cards/Pentacles04.webp",
      url: "https://tarostarot.com/tarot-cards/four-of-pentacles"
    },
    {
      slug: "five-of-pentacles",
      name: "Five of Pentacles",
      number: 5,
      arcana: "minor",
      suit: "pentacles",
      rank: "five",
      element: "earth",
      uprightKeywords: [
        "hardship",
        "temporary difficulty",
        "seeking help",
        "material challenges"
      ],
      reversedKeywords: [
        "recovery",
        "receiving help",
        "overcoming hardship",
        "improvement beginning"
      ],
      upright: "A period of financial hardship or spiritual poverty that requires seeking support and help.",
      reversed: "Recovery from hardship, receiving help, or beginning to overcome difficulties.",
      yesNo: {
        upright: "no",
        reversed: "yes",
        summary: "No: hardship for now, with help nearby and unasked for"
      },
      astrology: {
        planet: "Mercury",
        sign: "Taurus",
        decan: 1,
        dates: "April 21-30",
        elemental_dignity: null
      },
      reflectionPrompt: "What kind of help or support do I need but am hesitant to ask for?",
      image: "https://cdn.tarostarot.com/cards/Pentacles05.webp",
      url: "https://tarostarot.com/tarot-cards/five-of-pentacles"
    },
    {
      slug: "six-of-pentacles",
      name: "Six of Pentacles",
      number: 6,
      arcana: "minor",
      suit: "pentacles",
      rank: "six",
      element: "earth",
      uprightKeywords: [
        "generosity",
        "balanced exchange",
        "sharing abundance",
        "giving and receiving"
      ],
      reversedKeywords: [
        "imbalanced exchange",
        "strings attached",
        "manipulation",
        "unhealthy giving"
      ],
      upright: "A time of balanced giving and receiving, generosity, and sharing abundance with others.",
      reversed: "Imbalanced giving and receiving, strings attached to generosity, or misuse of power.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: generosity flows, and the scales stay fair"
      },
      astrology: {
        planet: "Moon",
        sign: "Taurus",
        decan: 2,
        dates: "May 1-10",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I better balance giving and receiving in my relationships?",
      image: "https://cdn.tarostarot.com/cards/Pentacles06.webp",
      url: "https://tarostarot.com/tarot-cards/six-of-pentacles"
    },
    {
      slug: "seven-of-pentacles",
      name: "Seven of Pentacles",
      number: 7,
      arcana: "minor",
      suit: "pentacles",
      rank: "seven",
      element: "earth",
      uprightKeywords: [
        "progress assessment",
        "long-term investment",
        "patience",
        "perseverance"
      ],
      reversedKeywords: [
        "impatience",
        "giving up early",
        "poor planning",
        "lack of persistence"
      ],
      upright: "A time of assessment and patience as your long-term investments begin to show results.",
      reversed: "Impatience with results, poor long-term planning, or abandoning projects too early.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, in time: the crop is growing and not yet picked"
      },
      astrology: {
        planet: "Saturn",
        sign: "Taurus",
        decan: 3,
        dates: "May 11-20",
        elemental_dignity: null
      },
      reflectionPrompt: "What long-term investments in my life are beginning to show results?",
      image: "https://cdn.tarostarot.com/cards/Pentacles07.webp",
      url: "https://tarostarot.com/tarot-cards/seven-of-pentacles"
    },
    {
      slug: "eight-of-pentacles",
      name: "Eight of Pentacles",
      number: 8,
      arcana: "minor",
      suit: "pentacles",
      rank: "eight",
      element: "earth",
      uprightKeywords: [
        "skill mastery",
        "dedicated effort",
        "quality focus",
        "continuous improvement"
      ],
      reversedKeywords: [
        "perfectionism",
        "lack of focus",
        "poor quality",
        "avoiding effort"
      ],
      upright: "Dedication to mastering your craft through focused effort and attention to detail.",
      reversed: "Perfectionism, lack of focus, or poor work quality undermining success.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, through practice: skill is being built coin by coin"
      },
      astrology: {
        planet: "Sun",
        sign: "Virgo",
        decan: 1,
        dates: "August 23 - September 1",
        elemental_dignity: null
      },
      reflectionPrompt: "What skills am I currently working to master or improve?",
      image: "https://cdn.tarostarot.com/cards/Pentacles08.webp",
      url: "https://tarostarot.com/tarot-cards/eight-of-pentacles"
    },
    {
      slug: "nine-of-pentacles",
      name: "Nine of Pentacles",
      number: 9,
      arcana: "minor",
      suit: "pentacles",
      rank: "nine",
      element: "earth",
      uprightKeywords: [
        "material abundance",
        "self-sufficiency",
        "luxury achievement",
        "independent success"
      ],
      reversedKeywords: [
        "financial dependence",
        "success anxiety",
        "luxury loss",
        "independence threats"
      ],
      upright: "Enjoying the fruits of your labor through abundance, luxury, and self-sufficient independence.",
      reversed: "Financial setbacks, dependence on others, or inability to enjoy earned success.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: independence, comfort and the reward already earned"
      },
      astrology: {
        planet: "Venus",
        sign: "Virgo",
        decan: 2,
        dates: "September 2-11",
        elemental_dignity: null
      },
      reflectionPrompt: "How can I better appreciate and enjoy the success I've achieved?",
      image: "https://cdn.tarostarot.com/cards/Pentacles09.webp",
      url: "https://tarostarot.com/tarot-cards/nine-of-pentacles"
    },
    {
      slug: "ten-of-pentacles",
      name: "Ten of Pentacles",
      number: 10,
      arcana: "minor",
      suit: "pentacles",
      rank: "ten",
      element: "earth",
      uprightKeywords: [
        "generational wealth",
        "lasting legacy",
        "family prosperity",
        "material completion"
      ],
      reversedKeywords: [
        "family money conflicts",
        "legacy loss",
        "inheritance disputes",
        "generational instability"
      ],
      upright: "The completion of material success and the creation of lasting wealth and security for future generations.",
      reversed: "Family conflicts over money, loss of wealth, or failure to create lasting security.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: lasting wealth, family and something that outlives you"
      },
      astrology: {
        planet: "Mercury",
        sign: "Virgo",
        decan: 3,
        dates: "September 12-22",
        elemental_dignity: null
      },
      reflectionPrompt: "What kind of legacy do I want to leave for future generations?",
      image: "https://cdn.tarostarot.com/cards/Pentacles10.webp",
      url: "https://tarostarot.com/tarot-cards/ten-of-pentacles"
    },
    {
      slug: "page-of-pentacles",
      name: "Page of Pentacles",
      number: 11,
      arcana: "minor",
      suit: "pentacles",
      rank: "page",
      element: "earth",
      uprightKeywords: [
        "practical learning",
        "new opportunities",
        "material manifestation",
        "dedicated study"
      ],
      reversedKeywords: [
        "unfocused learning",
        "missed opportunities",
        "impractical approach",
        "lack of preparation"
      ],
      upright: "A student of practical wisdom, learning opportunities, and messages about material manifestation.",
      reversed: "Lack of focus in learning, missed opportunities, or impractical approaches to material matters.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: a practical opportunity worth studying"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Earth of Earth"
      },
      reflectionPrompt: "What practical skills or knowledge do I need to develop further?",
      image: "https://cdn.tarostarot.com/cards/Pentacles11.webp",
      url: "https://tarostarot.com/tarot-cards/page-of-pentacles"
    },
    {
      slug: "knight-of-pentacles",
      name: "Knight of Pentacles",
      number: 12,
      arcana: "minor",
      suit: "pentacles",
      rank: "knight",
      element: "earth",
      uprightKeywords: [
        "methodical progress",
        "persistent effort",
        "steady work",
        "reliable dedication"
      ],
      reversedKeywords: [
        "stagnation",
        "stubbornness",
        "inflexibility",
        "perfectionism paralysis"
      ],
      upright: "Methodical progress through hard work, routine, and persistent dedication to your goals.",
      reversed: "Stagnation, stubbornness, or excessive focus on routine without progress or flexibility.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes, slowly and surely: the field gets ploughed"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Fire of Earth"
      },
      reflectionPrompt: "Where in my life is steady persistence and hard work paying off?",
      image: "https://cdn.tarostarot.com/cards/Pentacles12.webp",
      url: "https://tarostarot.com/tarot-cards/knight-of-pentacles"
    },
    {
      slug: "queen-of-pentacles",
      name: "Queen of Pentacles",
      number: 13,
      arcana: "minor",
      suit: "pentacles",
      rank: "queen",
      element: "earth",
      uprightKeywords: [
        "nurturing abundance",
        "practical wisdom",
        "generous care",
        "material comfort"
      ],
      reversedKeywords: [
        "self-neglect",
        "financial insecurity",
        "controlling care",
        "codependent nurturing"
      ],
      upright: "Nurturing abundance through practical wisdom, generosity, and caring provision for others.",
      reversed: "Neglecting self-care, financial insecurity, or becoming overly controlling in caring for others.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: practical care, comfort and provision"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Water of Earth"
      },
      reflectionPrompt: "How can I better balance caring for others with caring for myself?",
      image: "https://cdn.tarostarot.com/cards/Pentacles13.webp",
      url: "https://tarostarot.com/tarot-cards/queen-of-pentacles"
    },
    {
      slug: "king-of-pentacles",
      name: "King of Pentacles",
      number: 14,
      arcana: "minor",
      suit: "pentacles",
      rank: "king",
      element: "earth",
      uprightKeywords: [
        "material mastery",
        "business success",
        "wealthy leadership",
        "financial wisdom"
      ],
      reversedKeywords: [
        "greed",
        "corruption",
        "power abuse",
        "financial obsession"
      ],
      upright: "Mastery of the material world through successful leadership, business acumen, and generous abundance.",
      reversed: "Greed, corruption, or misuse of wealth and power for selfish or harmful purposes.",
      yesNo: {
        upright: "yes",
        reversed: "no",
        summary: "Yes: success, wealth and a foundation that holds"
      },
      astrology: {
        planet: null,
        sign: null,
        decan: null,
        dates: null,
        elemental_dignity: "Air of Earth"
      },
      reflectionPrompt: "How can I use my material success to benefit others as well as myself?",
      image: "https://cdn.tarostarot.com/cards/Pentacles14.webp",
      url: "https://tarostarot.com/tarot-cards/king-of-pentacles"
    }
  ]
};

// src/core/deck.ts
var TAROT_DATASET = cards_data_default;
var TAROT_DECK = TAROT_DATASET.cards;
var TAROS_TAROT_SITE_URL = "https://tarostarot.com";
function cyrb53(str, seed = 0) {
  let h1 = 3735928559 ^ seed;
  let h2 = 1103547991 ^ seed;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
  h1 ^= Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507);
  h2 ^= Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
function mulberry32(seed) {
  let state = seed;
  return () => {
    state = state + 1831565813 | 0;
    let t = Math.imul(state ^ state >>> 15, state | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function formatUtcDate(date = /* @__PURE__ */ new Date()) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = /* @__PURE__ */ new Date(`${value}T12:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function getDailyIndex(length, dateString, salt = "") {
  if (length <= 0) return 0;
  const seed = cyrb53(dateString + salt);
  const rng = mulberry32(seed);
  return Math.floor(rng() * length);
}
function toDrawnCard(card, position, orientation, date, source = "offline") {
  const isReversed = orientation === "reversed";
  return {
    card,
    position,
    orientation,
    keywords: isReversed ? card.reversedKeywords : card.uprightKeywords,
    meaning: isReversed ? card.reversed : card.upright,
    date,
    source
  };
}
function drawDailyCard(options = {}, deck = TAROT_DECK) {
  if (deck.length === 0) {
    throw new Error("Tarot deck cannot be empty");
  }
  const allowReversed = options.allowReversed !== false;
  const dateString = options.dateString && isValidIsoDate(options.dateString) ? options.dateString : formatUtcDate(/* @__PURE__ */ new Date());
  const index = getDailyIndex(deck.length, dateString, "tarot");
  const card = deck[index];
  const reversed = allowReversed && getDailyIndex(2, dateString, "tarot-reversed") === 1;
  return toDrawnCard(card, "Daily card", reversed ? "reversed" : "upright", dateString, "offline");
}
function drawRandomSpread(positions, options = {}, deck = TAROT_DECK) {
  if (deck.length === 0) {
    throw new Error("Tarot deck cannot be empty");
  }
  const count = Math.min(positions.length, deck.length);
  const allowReversed = options.allowReversed !== false;
  const rng = options.rng ?? Math.random;
  const pool = [...deck];
  const drawn = [];
  for (let i = 0; i < count; i += 1) {
    const idx = Math.min(pool.length - 1, Math.max(0, Math.floor(rng() * pool.length)));
    const [card] = pool.splice(idx, 1);
    const reversed = allowReversed && rng() < 0.5;
    drawn.push(toDrawnCard(card, positions[i], reversed ? "reversed" : "upright", null, "offline"));
  }
  return drawn;
}
function drawRandomCard(options = {}, deck = TAROT_DECK) {
  return drawRandomSpread(["Drawn card"], options, deck)[0];
}
function drawThreeCardSpread(options = {}, deck = TAROT_DECK) {
  return drawRandomSpread(["Past", "Present", "Future"], options, deck);
}
function findCardBySlug(slug, deck = TAROT_DECK) {
  const normalized = slug.trim().toLowerCase();
  return deck.find((c) => c.slug === normalized);
}

// src/core/format.ts
var CARD_URL_PREFIX = `${TAROS_TAROT_SITE_URL}/tarot-cards/`;
var SAFE_CARD_URL_RE = /^https:\/\/tarostarot\.com\/tarot-cards\/[a-z0-9-]+$/;
function sanitizeInline(value, maxLen = 500) {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, maxLen);
}
function safeCardUrl(url, slug) {
  if (typeof url === "string" && SAFE_CARD_URL_RE.test(url)) {
    return url;
  }
  const cleanSlug = slug.replace(/[^a-z0-9-]/gi, "").toLowerCase();
  return `${CARD_URL_PREFIX}${cleanSlug || "the-fool"}`;
}
function formatAstrology(card) {
  const parts = [];
  if (card.astrology.sign) parts.push(card.astrology.sign);
  if (card.astrology.planet) parts.push(card.astrology.planet);
  if (card.astrology.elemental_dignity) parts.push(card.astrology.elemental_dignity);
  return parts.length > 0 ? parts.join(" \xB7 ") : capitalize(card.element);
}
function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}
function formatCardMarkdown(drawn, options = {}) {
  const {
    includeReflectionPrompt = true,
    includeMetadata = true,
    includeAttributionLink = true,
    calloutStyle = "blockquote"
  } = options;
  const orientationLabel = capitalize(drawn.orientation);
  const title = sanitizeInline(`${drawn.card.name} (${orientationLabel})`, 120);
  const headerSuffix = drawn.date ? ` \u2014 ${sanitizeInline(drawn.date, 20)}` : "";
  const keywords = drawn.keywords.map((k) => sanitizeInline(k, 60)).join(", ");
  const meaning = sanitizeInline(drawn.meaning, 600);
  const prompt = sanitizeInline(drawn.card.reflectionPrompt, 300);
  const yesNo = drawn.orientation === "reversed" ? drawn.card.yesNo.reversed : drawn.card.yesNo.upright;
  const link = safeCardUrl(drawn.card.url, drawn.card.slug);
  const lines = [];
  if (calloutStyle === "obsidian") {
    lines.push(`> [!quote] ${sanitizeInline(drawn.position, 60)}: ${title}${headerSuffix}`);
    lines.push(`> **Keywords:** ${keywords}`);
    lines.push(`> **Meaning:** ${meaning}`);
    if (includeMetadata) {
      const suitPart = drawn.card.suit ? ` \xB7 Suit: ${capitalize(drawn.card.suit)}` : "";
      lines.push(
        `> **Element:** ${capitalize(drawn.card.element)}${suitPart} \xB7 **Astrology:** ${sanitizeInline(formatAstrology(drawn.card), 80)} \xB7 **Yes/No:** ${capitalize(yesNo)}`
      );
    }
    if (includeReflectionPrompt && prompt) {
      lines.push(`> **Reflection:** ${prompt}`);
    }
    if (includeAttributionLink) {
      lines.push(`> [Full ${sanitizeInline(drawn.card.name, 80)} guide](${link})`);
    }
    return lines.join("\n") + "\n";
  }
  lines.push(`### ${sanitizeInline(drawn.position, 60)}: ${title}${headerSuffix}`);
  lines.push("");
  lines.push(`- **Keywords:** ${keywords}`);
  lines.push(`- **Meaning:** ${meaning}`);
  if (includeMetadata) {
    const suitPart = drawn.card.suit ? ` | **Suit:** ${capitalize(drawn.card.suit)}` : "";
    lines.push(
      `- **Element:** ${capitalize(drawn.card.element)}${suitPart} | **Astrology:** ${sanitizeInline(formatAstrology(drawn.card), 80)} | **Yes/No:** ${capitalize(yesNo)}`
    );
  }
  if (includeReflectionPrompt && prompt) {
    lines.push(`- **Reflection:** ${prompt}`);
  }
  if (includeAttributionLink) {
    lines.push(`- [Read the full ${sanitizeInline(drawn.card.name, 80)} guide](${link})`);
  }
  return lines.join("\n") + "\n";
}
function formatSpreadMarkdown(cards, spreadTitle = "Three-Card Tarot Spread", options = {}) {
  const dateLabel = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const heading = `## ${sanitizeInline(spreadTitle, 100)} (${dateLabel})`;
  const sections = cards.map((drawn) => formatCardMarkdown(drawn, options).trimEnd());
  return `${heading}

${sections.join("\n\n")}
`;
}
function formatCardReferenceMarkdown(card) {
  const link = safeCardUrl(card.url, card.slug);
  const suitLine = card.suit ? ` \xB7 ${capitalize(card.suit)}` : "";
  return [
    `# ${sanitizeInline(card.name, 100)}`,
    "",
    `**${capitalize(card.arcana)} Arcana${suitLine}** \xB7 Element: ${capitalize(card.element)} \xB7 Astrology: ${sanitizeInline(formatAstrology(card), 80)}`,
    "",
    `### Upright`,
    `- **Keywords:** ${card.uprightKeywords.map((k) => sanitizeInline(k, 60)).join(", ")}`,
    `- ${sanitizeInline(card.upright, 600)}`,
    "",
    `### Reversed`,
    `- **Keywords:** ${card.reversedKeywords.map((k) => sanitizeInline(k, 60)).join(", ")}`,
    `- ${sanitizeInline(card.reversed, 600)}`,
    "",
    `### Yes / No`,
    `- Upright: **${capitalize(card.yesNo.upright)}** \xB7 Reversed: **${capitalize(card.yesNo.reversed)}**`,
    `- ${sanitizeInline(card.yesNo.summary, 300)}`,
    "",
    `### Reflection Prompt`,
    `> ${sanitizeInline(card.reflectionPrompt, 300)}`,
    "",
    `[Read full ${sanitizeInline(card.name, 80)} guide on Taro's Tarot](${link})`
  ].join("\n");
}

// src/core/api.ts
var API_DAILY_CARD_URL = `${TAROS_TAROT_SITE_URL}/api/v1/daily-card`;
var DEFAULT_TIMEOUT_MS = 5e3;
var MAX_RESPONSE_BYTES = 32768;
function isStringArray(val) {
  return Array.isArray(val) && val.every((item) => typeof item === "string" && item.length <= 120);
}
async function readBoundedText(response, maxBytes) {
  const lengthHeader = response.headers.get("content-length");
  if (lengthHeader) {
    const parsedLength = Number(lengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      throw new Error(`Response exceeded ${maxBytes} byte cap`);
    }
  }
  if (response.body && typeof response.body.getReader === "function") {
    const reader = response.body.getReader();
    const chunks = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > maxBytes) {
            await reader.cancel().catch(() => {
            });
            throw new Error(`Response body exceeded ${maxBytes} byte cap`);
          }
          chunks.push(value);
        }
      }
    } finally {
      reader.releaseLock();
    }
    const combined = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      combined.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(combined);
  }
  const buffer = await response.arrayBuffer();
  if (buffer.byteLength > maxBytes) {
    throw new Error(`Response body exceeded ${maxBytes} byte cap`);
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(buffer);
}
function createFetchTransport(fetchFn) {
  return async (url, maxBytes, timeoutMs) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        redirect: "error",
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await readBoundedText(response, maxBytes);
    } finally {
      clearTimeout(timer);
    }
  };
}
function validateLiveDailyPayload(raw, fallbackDate, deck = TAROT_DECK) {
  if (!raw || typeof raw !== "object") return null;
  const payload = raw;
  if (typeof payload.slug !== "string") return null;
  const card = findCardBySlug(payload.slug, deck);
  if (!card) return null;
  const orientation = payload.orientation === "upright" || payload.orientation === "reversed" ? payload.orientation : null;
  if (!orientation) return null;
  const date = typeof payload.date === "string" && isValidIsoDate(payload.date) ? payload.date : fallbackDate;
  const rawKeywords = payload.keywords?.[orientation];
  const keywords = isStringArray(rawKeywords) && rawKeywords.length > 0 ? rawKeywords.slice(0, 6) : orientation === "reversed" ? card.reversedKeywords : card.uprightKeywords;
  const meaning = typeof payload.meaning === "string" && payload.meaning.trim().length > 0 && payload.meaning.length <= 1e3 ? payload.meaning.trim() : orientation === "reversed" ? card.reversed : card.upright;
  return {
    card,
    position: "Daily card",
    orientation,
    keywords,
    meaning,
    date,
    source: "live-api"
  };
}
async function getDailyCardWithTransport(options = {}, deck = TAROT_DECK) {
  const allowReversed = options.allowReversed !== false;
  const dateString = options.dateString && isValidIsoDate(options.dateString) ? options.dateString : formatUtcDate(/* @__PURE__ */ new Date());
  if (!options.useLiveApi || typeof options.transport !== "function") {
    return drawDailyCard({ allowReversed, dateString }, deck);
  }
  const url = new URL(API_DAILY_CARD_URL);
  url.searchParams.set("date", dateString);
  url.searchParams.set("allowReversed", String(allowReversed));
  const timeoutMs = Math.min(Math.max(options.timeoutMs ?? DEFAULT_TIMEOUT_MS, 500), 1e4);
  try {
    const text = await options.transport(url.toString(), MAX_RESPONSE_BYTES, timeoutMs);
    if (new TextEncoder().encode(text).byteLength > MAX_RESPONSE_BYTES) {
      return drawDailyCard({ allowReversed, dateString }, deck);
    }
    const parsed = JSON.parse(text);
    const validated = validateLiveDailyPayload(parsed, dateString, deck);
    return validated ?? drawDailyCard({ allowReversed, dateString }, deck);
  } catch {
    return drawDailyCard({ allowReversed, dateString }, deck);
  }
}
async function getDailyCardWithFallback(options = {}, deck = TAROT_DECK) {
  if (!options.useLiveApi) {
    return drawDailyCard(
      { allowReversed: options.allowReversed, dateString: options.dateString },
      deck
    );
  }
  const transport = options.transport ?? (typeof (options.fetchImpl ?? globalThis.fetch) === "function" ? createFetchTransport(options.fetchImpl ?? globalThis.fetch) : void 0);
  return getDailyCardWithTransport(
    {
      allowReversed: options.allowReversed,
      dateString: options.dateString,
      timeoutMs: options.timeoutMs,
      useLiveApi: true,
      transport
    },
    deck
  );
}

// src/index.ts
var SECTION_ID = "tarosTarotJournal";
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function buildCardPickerDialogHtml(cards = TAROT_DECK) {
  const options = cards.map((card) => {
    const label = card.suit ? `${card.name} (${card.suit})` : `${card.name} (Major Arcana)`;
    return `<option value="${escapeHtml(card.slug)}">${escapeHtml(label)}</option>`;
  }).join("");
  return [
    `<div style="font-family: system-ui, sans-serif; padding: 8px 4px; color: var(--joplin-color, inherit);">`,
    `<h3 style="margin-top: 0;">Look Up Tarot Card Meaning</h3>`,
    `<p style="margin: 0 0 10px; font-size: 13px;">Choose any of the 78 Rider-Waite-Smith cards to insert its upright, reversed, and reflection reference into your note.</p>`,
    `<form name="tarotPicker">`,
    `<label for="cardSlug" style="display:block; font-weight:600; margin-bottom:6px;">Card</label>`,
    `<select id="cardSlug" name="cardSlug" style="width:100%; padding:6px; color: var(--joplin-color, inherit); background: var(--joplin-background-color, inherit); border: 1px solid var(--joplin-divider-color, #888); border-radius: 4px;">${options}</select>`,
    `</form>`,
    `</div>`
  ].join("");
}
async function registerTarosTarotPlugin(api) {
  await api.settings.registerSection(SECTION_ID, {
    label: "Taro's Tarot Journal",
    iconName: "fas fa-star",
    description: "Offline-first daily tarot draws, spreads, and 78-card meanings from Taro's Tarot."
  });
  await api.settings.registerSettings({
    allowReversed: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Allow reversed cards",
      description: "Include reversed orientations in daily draws, random draws, and spreads."
    },
    includeReflectionPrompt: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Include reflection prompt",
      description: "Add a journaling reflection question beneath each inserted card."
    },
    includeMetadata: {
      value: true,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Include element, astrology, and yes/no metadata",
      description: "Show traditional correspondences with every reading."
    },
    useLiveApi: {
      value: false,
      type: SettingItemType.Bool,
      section: SECTION_ID,
      public: true,
      label: "Sync daily card with tarostarot.com API (optional)",
      description: "Disabled by default for 100% offline use. When enabled, daily draws query https://tarostarot.com/api/v1/daily-card with automatic offline fallback."
    }
  });
  const readPrefs = async () => ({
    allowReversed: Boolean(await api.settings.value("allowReversed")),
    includeReflectionPrompt: Boolean(await api.settings.value("includeReflectionPrompt")),
    includeMetadata: Boolean(await api.settings.value("includeMetadata")),
    useLiveApi: Boolean(await api.settings.value("useLiveApi"))
  });
  await api.commands.register({
    name: "tarosTarot.insertDailyCard",
    label: "Insert Daily Tarot Card",
    iconName: "fas fa-star",
    execute: async () => {
      const prefs = await readPrefs();
      const drawn = await getDailyCardWithFallback({
        useLiveApi: prefs.useLiveApi,
        allowReversed: prefs.allowReversed
      });
      const md = formatCardMarkdown(drawn, {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote"
      });
      await api.commands.execute("insertText", md);
    }
  });
  await api.commands.register({
    name: "tarosTarot.insertThreeCardSpread",
    label: "Insert Three-Card Tarot Spread",
    iconName: "fas fa-layer-group",
    execute: async () => {
      const prefs = await readPrefs();
      const spread = drawThreeCardSpread({ allowReversed: prefs.allowReversed });
      const md = formatSpreadMarkdown(spread, "Three-Card Tarot Spread", {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote"
      });
      await api.commands.execute("insertText", md);
    }
  });
  await api.commands.register({
    name: "tarosTarot.insertRandomCard",
    label: "Draw Random Tarot Card",
    iconName: "fas fa-random",
    execute: async () => {
      const prefs = await readPrefs();
      const drawn = drawRandomCard({ allowReversed: prefs.allowReversed });
      const md = formatCardMarkdown(drawn, {
        includeReflectionPrompt: prefs.includeReflectionPrompt,
        includeMetadata: prefs.includeMetadata,
        calloutStyle: "blockquote"
      });
      await api.commands.execute("insertText", md);
    }
  });
  const dialogHandle = await api.views.dialogs.create("tarosTarot.cardLookupDialog");
  await api.views.dialogs.setHtml(dialogHandle, buildCardPickerDialogHtml(TAROT_DECK));
  await api.views.dialogs.setButtons(dialogHandle, [
    { id: "ok", title: "Insert Card Meaning" },
    { id: "cancel", title: "Cancel" }
  ]);
  await api.commands.register({
    name: "tarosTarot.lookupCardMeaning",
    label: "Look Up Tarot Card Meaning (78 Cards)",
    iconName: "fas fa-book-open",
    execute: async () => {
      const result = await api.views.dialogs.open(dialogHandle);
      if (result.id !== "ok") return;
      const slug = result.formData?.tarotPicker?.cardSlug ?? "";
      const card = findCardBySlug(slug);
      if (!card) return;
      await api.commands.execute("insertText", formatCardReferenceMarkdown(card) + "\n");
    }
  });
  await api.views.toolbarButtons.create(
    "tarosTarotDailyBtn",
    "tarosTarot.insertDailyCard",
    ToolbarButtonLocation.EditorToolbar
  );
  await api.views.menus.create(
    "tarosTarotMenu",
    "Taro's Tarot",
    [
      { commandName: "tarosTarot.insertDailyCard" },
      { commandName: "tarosTarot.insertThreeCardSpread" },
      { commandName: "tarosTarot.insertRandomCard" },
      { commandName: "tarosTarot.lookupCardMeaning" }
    ],
    MenuItemLocation.Tools
  );
}
var runtimeJoplin = getJoplinRuntime();
if (runtimeJoplin?.plugins?.register) {
  runtimeJoplin.plugins.register({
    onStart: async () => {
      await registerTarosTarotPlugin(runtimeJoplin);
    }
  });
}
