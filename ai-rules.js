/*=========================================
   Pipilika Instant AI Answers (Knowledge Base)
==========================================*/

const aiKnowledgeBase = [
  {
    id: "greetings",
    keywords: ["hello", "hi", "hey", "হ্যালো", "হে"],
    answer: "হ্যালো! আপনি কেমন আছেন? আজকে আপনাকে কী তথ্য দিয়ে সাহায্য করতে পারি?"
  },
  {
    id: "how_are_you",
    keywords: ["কেমন আছো", "কেমন আছেন", "ক্যামন আছেন"],
    answer: "আলহামদুলিল্লাহ, আমি ভালো আছি! আশা করি আপনিও ভালো আছেন। আজকে আপনি কী নিয়ে সার্চ করতে চান?"
  },
  {
    id: "bot_identity",
    keywords: ["আপনার নাম কি", "তোমার নাম কি", "নাম কি", "কে বানিয়েছে"],
    answer: "আমার নাম পিপীলিকা সার্চ অ্যাসিস্ট্যান্ট। আমাকে পিপীলিকা সার্চ ইঞ্জিনের ডেভেলপমেন্ট টিম তৈরি করেছে।"
  },
  {
    id: "bangladesh",
    keywords: ["বাংলাদেশ", "bangladesh", "বিডি"],
    answer: "বাংলাদেশ দক্ষিণ এশিয়ার একটি স্বাধীন রাষ্ট্র। ১৯৭১ সালে মহান মুক্তিযুদ্ধের মাধ্যমে এটি পূর্ব পাকিস্তান থেকে স্বাধীনতা অর্জন করে। এর রাজধানী ঢাকা এবং মাতৃভাষা বাংলা। এর আয়তন ১,৪৭,৫৭০ বর্গ কিলোমিটার।"
  },
  {
    id: "google",
    keywords: ["গুগল", "google", "www.google.com"],
    answer: "গুগল একটি আমেরিকান প্রযুক্তি প্রতিষ্ঠান এবং বিশ্বের সর্ববৃহৎ সার্চ ইঞ্জিন। এর ওয়েবলিংক www.google.com।"
  },
  {
    id: "bing",
    keywords: ["bing", "বিং"],
    answer: "বিং (Bing) হলো আমেরিকান প্রযুক্তি প্রতিষ্ঠান মাইক্রোসফটের তৈরি একটি সার্চ ইঞ্জিন।"
  },
  {
    id: "yahoo",
    keywords: ["yahoo", "ইয়াহু"],
    answer: "ইয়াহু একটি সুপরিচিত ওয়েব পোর্টাল ও সার্চ ইঞ্জিন। এটি ১৯৯৪ সালে তৈরি হয়। বর্তমানে এটি মাইক্রোসফট বিং-এর সহায়তায় সার্চ ফলাফল প্রদর্শন করে।"
  },
  {
    id: "yandex",
    keywords: ["yandex", "ইয়ান্ডেক্স", "yindex"],
    answer: "ইয়ান্ডেক্স (Yandex) রাশিয়ার জনপ্রিয় এবং সর্বাধিক ব্যবহৃত একটি সার্চ ইঞ্জিন।"
  },
  {
    id: "baidu",
    keywords: ["baidu", "বাইডু"],
    answer: "বাইডু (Baidu) চীনের সবচেয়ে জনপ্রিয় এবং ব্যবহৃত সার্চ ইঞ্জিন।"
  },
  {
    id: "web_dev",
    keywords: ["ওয়েব ডেভেলপমেন্ট", "web development", "ওয়েব ডিজাইন"],
    answer: "ওয়েব ডেভেলপমেন্ট হলো ওয়েবসাইট তৈরি ও রক্ষণাবেক্ষণের কাজ। এতে HTML, CSS, JavaScript এবং বিভিন্ন ব্যাকএন্ড টেকনোলজি ব্যবহার করা হয়।"
  }
];

/*=========================================
   Pipilika Instant AI Answers (Dynamic Utilities)
==========================================*/

// তারিখ ও সময় হ্যান্ডেল করার ফাংশন
function getDateTimeAnswer(query) {
  const now = new Date();

  // সময় সম্পর্কিত প্রশ্ন
  if (query.includes("সময়") || query.includes("কয়টা বাজে") || query.includes("time")) {
    const timeString = now.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit', hour12: true });
    return `এখন সময়: ${timeString}`;
  }

  // তারিখ সম্পর্কিত প্রশ্ন
  if (query.includes("তারিখ") || query.includes("আজকে কত তারিখ") || query.includes("date")) {
    const dateString = now.toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    return `আজকের তারিখ: ${dateString}`;
  }

  return null;
}

// গাণিতিক সমীকরণ বা ক্যালকুলেটর হ্যান্ডেল করার ফাংশন
function getMathAnswer(query) {
  // বাংলা সংখ্যাকে ইংরেজিতে রূপান্তর
  const banglaToEnglishDigits = (str) => {
    const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return str.replace(/[০-৯]/g, (w) => bn.indexOf(w));
  };

  // ইংরেজি ফলাফলকে বাংলায় রূপান্তর
  const englishToBanglaDigits = (str) => {
    const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return str.toString().replace(/[0-9]/g, (w) => bn[w]);
  };

  // ইনপুট থেকে বাংলা সংখ্যা রূপান্তর করা
  let normalizedQuery = banglaToEnglishDigits(query);

  // গানিতিক চিহ্নের বাংলা রূপান্তর (যেমন: 'যোগ', 'বিয়োগ', 'গুণ', 'ভাগ')
  normalizedQuery = normalizedQuery
    .replace(/যোগ|\+/g, '+')
    .replace(/বিয়োগ|-/g, '-')
    .replace(/গুণ|\*|×/g, '*')
    .replace(/ভাগ|\//g, '/');

  // কেবল গাণিতিক চিহ্ন ও সংখ্যা রয়েছে কিনা যাচাই (নিরাপত্তার জন্য)
  const mathRegex = /^[\d\s\+\-\*\/\.\(\)]+$/;
  const cleanMathExpr = normalizedQuery.replace(/নিন|কত|হবে|=|সমান/g, '').trim();

  if (mathRegex.test(cleanMathExpr)) {
    try {
      // নিরাপদে গাণিতিক ফলাফল বের করা
      const result = Function(`'use strict'; return (${cleanMathExpr})`)();
      if (!isNaN(result) && isFinite(result)) {
        return `হিসাবের ফলাফল: ${englishToBanglaDigits(result)}`;
      }
    } catch (e) {
      return null;
    }
  }

  return null;
}

/**মূল সার্চ আনসার ফাংশন*/
function getAiInstantAnswer(userQuery) {
  if (!userQuery || typeof userQuery !== "string") return null;

  const cleanQuery = userQuery.trim().toLowerCase();

  // ডাইনামিক সময় ও তারিখ চেক করা
  const dateTimeAnswer = getDateTimeAnswer(cleanQuery);
  if (dateTimeAnswer) return dateTimeAnswer;

  // লাইভ গাণিতিক হিসেব (ক্যালকুলেটর) চেক করা
  const mathAnswer = getMathAnswer(cleanQuery);
  if (mathAnswer) return mathAnswer;

  // নলেজ বেস থেকে উত্তর চেক করা (পূর্বের aiKnowledgeBase লজিক)
}

/** সার্চ কোয়েরি থেকে নিখুঁত উত্তর খুঁজে বের করার ফাংশন */
function getAiInstantAnswer(userQuery) {
  if (!userQuery || typeof userQuery !== "string") return null;

  // ইউজার ইনপুট ক্লিন করা (অপ্রয়োজনীয় স্পেস ও সিম্বল সরানো)
  const cleanQuery = userQuery
    .trim()
    .toLowerCase()
    .replace(/[?.,!]/g, "");

  if (!cleanQuery) return null;

  // ১. সরাসরি বা সঠিক মিল (Exact/Keyword Match) খোঁজা
  for (const item of aiKnowledgeBase) {
    for (const keyword of item.keywords) {
      if (cleanQuery === keyword.toLowerCase()) {
        return item.answer;
      }
    }
  }

  // ইনপুটের ভেতরে কোনো প্রধান কি-ওয়ার্ড আছে কি না তা চেক করা
  for (const item of aiKnowledgeBase) {
    for (const keyword of item.keywords) {
      const normalizedKey = keyword.toLowerCase();
      // শব্দ বড় হলে (কমপক্ষে ৩ অক্ষর) ইনপুটে অন্তর্ভুক্ত আছে কিনা দেখা
      if (normalizedKey.length > 2 && cleanQuery.includes(normalizedKey)) {
        return item.answer;
      }
    }
  }

  return null; // কোনো মিল না পেলে null
}
