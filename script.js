// Full Slang Dictionary
const dictionary = {
  "hello": "sup",
  "hi": "yo",
  "friend": "homie",
  "friends": "gng",
  "goodbye": "laters",
  "tired": "lowkey dead 💀",
  "hungry": "hangry",
  "angry": "pmo",
  "love": "simp ❤",
  "funny": "lol 💀",
  "good": "valid ✅",
  "bad": "flop 💀",
  "amazing": "lit 🔥",
  "great": "slayyy ✨",
  "cool": "chill 😎",
  "money": "cha ching💰",
  "party": "vibezzz 🎉",
  "car": "ride 🚗",
  "home": "crib 🏠",
  "school": "skool 📚",
  "enemy": "op ",
  "student": "learnerz 🎓",
  "work": "grind 💼",
  "sleep": "nap 💤",
  "fun": "lit 🔥",
  "music": "bops 🎶",
   "study":"cram 📖",
   "test": "quiz 📝",
   "girl":"gurlll",
   "bye":"sksksk",
   "money":"cheddar 🧀",
   "byebye":"peace out ✌",
   "sick":"nerfed 🤒",
   "great":"fire 🔥",
   "gossip":"tea ☕",
    "crazy":"extra 😜",
    "wow":"sheesh 😲",
    "lie":"cap ",
    "really?":"fr?",
    "truth":"no cap",
    "yes":"bet",
    "no":"nah",
    "friend":"homie",
    "really tasty":"bussin",
    "food":"snack",
    "outfit":"drip",
    "awesome":"the goat ",
    "jealous":"has beef",
    "confused":"shook",
    "busy":"swamped",
    "nervous":"sweatin",
    "excited":"pumped",
    "lazy":"couch potato 🥔",
    "smart":"nerd 🧠",
    "good job":"yas queen 👑",
    "bad job":"did not understand the assignment.😬",
    "funny":"dead 😂",
    "average":"meh",
    "beautiful":"glow up ✨",
    "handsome":"snacc",
    "cute":"pookie 🎀" ,
    "thats hilarious":"im dead 😂",




    

  "most": "final boss 😭",
  "fire": "lit 🔥",
  "sus": "shady 😏",
  "flex": "show off 💪",
  "savage": "no chill 😈",
  "ghost": "disappear 👻",
  "vibe": "energy ✨",
  "fam": "family 👨‍👩‍👧‍👦",
  "squad": "crew 👥",
  "drip": "style 💧",
  "cap": "lie 🧢",
  "no cap": "truth ✅",
  "bet": "for sure 👍",
  "bussin": "delicious 😋",
  "slaps": "hits hard 👊",
  "lowkey": "secretly 🤫",
  "highkey": "obviously 😤",
  "extra": "dramatic 🎭",
  "basic": "mainstream 📦",
  "shade": "insult 😶‍🌫",
  "stan": "superfan 🤩",
  "snatched": "on point 💅",
  "receipts": "proof 📸",
  "thirsty": "desperate 🥤",
  "slay": "amazing 👑",
  "woke": "aware 👀",
  "cancel": "boycott 🚫",
  "sksksk": "laugh 😂",
  "and i oop": "surprised 😳",
  "yeet": "throw 🏀",
  "finesse": "smooth 😎",
  "gucci": "good 👍",
  "boujee": "fancy 💎",
  "lit": "exciting 🔥",
  "periodt": "end of story 🛑",
  "mood": "relatable 😌",
  "tea": "gossip ☕",
  "receipts": "proof 📸",
  "pookie": "cutie 🎀",
  "bop": "good song 🎵",
  "irl": "in real life 🌎",
  "stan": "superfan 🤩",
  "vibe check": "energy test ✨",
  "main character": "star 🌟",
  "ratio": "outnumbered 📊",
  "hits different": "unique 🦄",
  "deadass": "seriously 😐",
  "shook": "surprised 😱",
  "salty": "jealous 🧂",
  "goat": "greatest 🐐",
  "iconic": "legendary 🏆",
  "stan": "superfan 🤩",
  "valid": "approved ✅",
  "flop": "fail 💀",
  "rager": "wild party 🎉",
  "gurlll": "girl 👧",
  "cheddar": "money 🧀",
  "peace out": "bye ✌",
  "snack": "food 🍫",
  "drip": "outfit 💧",
  "snatched": "cute 💅",
  "goat": "awesome 🐐",
  "swamped": "busy 🏃‍♂",
  "couch potato": "lazy 🥔",
  "brainy": "smart 🧠",
  "beast mode": "strong 💪",
  "softie": "weak 🥺",
  "yas queen": "good job 👑",
  "big oof": "bad job 😬",
  "dead": "funny 😂",
  "meh": "average 😐",
  "glow up": "beautiful ✨",
  "snacc": "handsome 😋",
  "im dead": "thats hilarious 😂",
  "pookie": "cute 🎀"
  // Add more words as needed
};

// Phrase Dictionary
const phrases = {
  "you look great": "slayyy",
  "i'm so tired": "i'm lowkey dead 💀",
  "this food is really good": "this food is bussin",
  "let's hang out with friends": "let's vibe with the gng",
  "that movie was amazing": "that movie was lit 🔥",
  "im telling the truth": "no cap.",
  "im not lying": "istg, no cap.",
  "what is wrong with you": "bro is tweaking."
   "hey there": "yo yo",
  // Add more phrases as needed
};


// Translate Function
function translateText() {
  let input = document.getElementById("inputText").value.toLowerCase();
  // Remove punctuation from input for phrase matching
  let cleanInput = input.replace(/[^a-z0-9 ]/gi, "").trim();

  // Check for phrase matches first
  let output = cleanInput;
  Object.keys(phrases).forEach(phrase => {
    // Replace phrase with translation if found
    const regex = new RegExp(`\\b${phrase}\\b`, "gi");
    output = output.replace(regex, phrases[phrase]);
  });

  // Split output into words and translate remaining words
  const words = output.split(" ");
  const translatedWords = words.map(word => {
    const cleanWord = word.replace(/[^a-z0-9]/gi, "");
    return dictionary[cleanWord] || word;
  });
  document.getElementById("outputText").innerText = translatedWords.join(" ");
}