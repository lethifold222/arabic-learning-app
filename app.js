// Arabic Alphabet Data
const ARABIC_ALPHABET = [
  { letter: 'أ', name: 'ألف', sound: '/alif/', words: 'أب، أم، أنا' },
  { letter: 'ب', name: 'باء', sound: '/baa/', words: 'بيت، بنت، كتاب' },
  { letter: 'ت', name: 'تاء', sound: '/taa/', words: 'تلميذ، تفاح، وقت' },
  { letter: 'ث', name: 'ثاء', sound: '/thaa/', words: 'ثوب، ثمرة، مثلث' },
  { letter: 'ج', name: 'جيم', sound: '/jeem/', words: 'جمل، جبل، جريدة' },
  { letter: 'ح', name: 'حاء', sound: '/haa/', words: 'حليب، حصان، حقيبة' },
  { letter: 'خ', name: 'خاء', sound: '/khaa/', words: 'خبز، خروف، خضار' },
  { letter: 'د', name: 'دال', sound: '/daal/', words: 'دجاج، دلو، دراجة' },
  { letter: 'ذ', name: 'ذال', sound: '/dhaal/', words: 'ذهب، ذرة، ذكي' },
  { letter: 'ر', name: 'راء', sound: '/raa/', words: 'رجل، رأس، ريشة' },
  { letter: 'ز', name: 'زاي', sound: '/zaay/', words: 'زيت، زهرة، زجاج' },
  { letter: 'س', name: 'سين', sound: '/seen/', words: 'سمك، ساعة، سكر' },
  { letter: 'ش', name: 'شين', sound: '/sheen/', words: 'شمس، شجرة، شاي' },
  { letter: 'ص', name: 'صاد', sound: '/saad/', words: 'صلاة، صديق، صغير' },
  { letter: 'ض', name: 'ضاد', sound: '/daad/', words: 'ضرس، ضوء، ضخم' },
  { letter: 'ط', name: 'طاء', sound: '/taa/', words: 'طائر، طاولة، طبيب' },
  { letter: 'ظ', name: 'ظاء', sound: '/zaa/', words: 'ظل، ظهر، ظلم' },
  { letter: 'ع', name: 'عين', sound: '/ayn/', words: 'عسل، عين، عائلة' },
  { letter: 'غ', name: 'غين', sound: '/ghayn/', words: 'غزال، غيمة، غرفة' },
  { letter: 'ف', name: 'فاء', sound: '/faa/', words: 'فيل، فراشة، فواكه' },
  { letter: 'ق', name: 'قاف', sound: '/qaaf/', words: 'قلم، قمر، قطة' },
  { letter: 'ك', name: 'كاف', sound: '/kaaf/', words: 'كتاب، كرسي، كلب' },
  { letter: 'ل', name: 'لام', sound: '/laam/', words: 'ليمون، لسان، لون' },
  { letter: 'م', name: 'ميم', sound: '/meem/', words: 'ماء، مدرسة، موز' },
  { letter: 'ن', name: 'نون', sound: '/noon/', words: 'نار، نهر، نافذة' },
  { letter: 'ه', name: 'هاء', sound: '/haa/', words: 'هاتف، هدية، هلال' },
  { letter: 'و', name: 'واو', sound: '/waaw/', words: 'ولد، وردة، وطن' },
  { letter: 'ي', name: 'ياء', sound: '/yaa/', words: 'يد، ياسمين، يوم' }
];

// Russian translation map
const RUSSIAN_TRANSLATIONS = {
  'Hello': 'Привет',
  'Welcome': 'Добро пожаловать',
  'Good morning': 'Доброе утро',
  'Good evening': 'Добрый вечер',
  'Goodbye': 'До свидания',
  'Thank you': 'Спасибо',
  'You\'re welcome': 'Пожалуйста',
  'Excuse me': 'Извините',
  'Work': 'Работа',
  'Company': 'Компания',
  'Office': 'Офис',
  'Meeting': 'Встреча',
  'Project': 'Проект',
  'Contract': 'Контракт',
  'Price': 'Цена',
  'Invoice': 'Счет',
  'Payment': 'Оплата',
  'Customer': 'Клиент',
  'Service': 'Услуга',
  'Product': 'Продукт',
  'One': 'Один',
  'Two': 'Два',
  'Three': 'Три',
  'Four': 'Четыре',
  'Five': 'Пять',
  'Ten': 'Десять',
  'Twenty': 'Двадцать',
  'Hundred': 'Сто',
  'Time': 'Время',
  'Hour': 'Час',
  'Minute': 'Минута',
  'Day': 'День',
  'Week': 'Неделя',
  'Month': 'Месяц',
  'Year': 'Год'
};

// Business Vocabulary for Lebanon
const BUSINESS_WORDS = [
  // Greetings
  { arabic: 'مرحبا', transliteration: 'marhaban', translation: 'Hello', category: 'greetings' },
  { arabic: 'أهلا وسهلا', transliteration: 'ahlan wa sahlan', translation: 'Welcome', category: 'greetings' },
  { arabic: 'صباح الخير', transliteration: 'sabah al-khayr', translation: 'Good morning', category: 'greetings' },
  { arabic: 'مساء الخير', transliteration: 'masa al-khayr', translation: 'Good evening', category: 'greetings' },
  { arabic: 'مع السلامة', transliteration: 'ma as-salama', translation: 'Goodbye', category: 'greetings' },
  { arabic: 'شكرا', transliteration: 'shukran', translation: 'Thank you', category: 'greetings' },
  { arabic: 'عفوا', transliteration: 'afwan', translation: 'You\'re welcome', category: 'greetings' },
  { arabic: 'عذراً', transliteration: 'udhran', translation: 'Excuse me', category: 'greetings' },
  
  // Business
  { arabic: 'عمل', transliteration: 'amal', translation: 'Work', category: 'business' },
  { arabic: 'شركة', transliteration: 'sharika', translation: 'Company', category: 'business' },
  { arabic: 'مكتب', transliteration: 'maktab', translation: 'Office', category: 'business' },
  { arabic: 'اجتماع', transliteration: 'ijtima', translation: 'Meeting', category: 'business' },
  { arabic: 'مشروع', transliteration: 'mashru', translation: 'Project', category: 'business' },
  { arabic: 'عقد', transliteration: 'aqd', translation: 'Contract', category: 'business' },
  { arabic: 'سعر', transliteration: 'si\'r', translation: 'Price', category: 'business' },
  { arabic: 'فاتورة', transliteration: 'fatura', translation: 'Invoice', category: 'business' },
  { arabic: 'دفع', transliteration: 'daf', translation: 'Payment', category: 'business' },
  { arabic: 'زبون', transliteration: 'zabun', translation: 'Customer', category: 'business' },
  { arabic: 'خدمة', transliteration: 'khidma', translation: 'Service', category: 'business' },
  { arabic: 'منتج', transliteration: 'muntaj', translation: 'Product', category: 'business' },
  
  // Numbers
  { arabic: 'واحد', transliteration: 'wahid', translation: 'One', category: 'numbers' },
  { arabic: 'اثنان', transliteration: 'ithnan', translation: 'Two', category: 'numbers' },
  { arabic: 'ثلاثة', transliteration: 'thalatha', translation: 'Three', category: 'numbers' },
  { arabic: 'أربعة', transliteration: 'arba\'a', translation: 'Four', category: 'numbers' },
  { arabic: 'خمسة', transliteration: 'khamsa', translation: 'Five', category: 'numbers' },
  { arabic: 'عشرة', transliteration: 'ashara', translation: 'Ten', category: 'numbers' },
  { arabic: 'عشرون', transliteration: 'ishrun', translation: 'Twenty', category: 'numbers' },
  { arabic: 'مئة', transliteration: 'mi\'a', translation: 'Hundred', category: 'numbers' },
  
  // Time
  { arabic: 'وقت', transliteration: 'waqt', translation: 'Time', category: 'time' },
  { arabic: 'ساعة', transliteration: 'sa\'a', translation: 'Hour', category: 'time' },
  { arabic: 'دقيقة', transliteration: 'daqeeqa', translation: 'Minute', category: 'time' },
  { arabic: 'يوم', transliteration: 'yawm', translation: 'Day', category: 'time' },
  { arabic: 'أسبوع', transliteration: 'usbu', translation: 'Week', category: 'time' },
  { arabic: 'شهر', transliteration: 'shahr', translation: 'Month', category: 'time' },
  { arabic: 'سنة', transliteration: 'sana', translation: 'Year', category: 'time' }
];

// Russian phrase translations
const RUSSIAN_PHRASE_TRANSLATIONS = {
  'How are you?': 'Как дела?',
  'I\'m fine, thank you': 'У меня все хорошо, спасибо',
  'What is your name?': 'Как вас зовут?',
  'My name is...': 'Меня зовут...',
  'I am from...': 'Я из...',
  'Do you speak English?': 'Вы говорите по-английски?',
  'I understand a little': 'Я понимаю немного',
  'Can you help me?': 'Можете помочь мне?',
  'I need...': 'Мне нужно...',
  'When can we meet?': 'Когда мы можем встретиться?',
  'What is the price?': 'Какая цена?',
  'Is this suitable?': 'Это подходит?'
};

// Russian phrase contexts
const RUSSIAN_PHRASE_CONTEXTS = {
  'Greeting': 'Приветствие',
  'Response': 'Ответ',
  'Introduction': 'Знакомство',
  'Language': 'Язык',
  'Request': 'Просьба',
  'Business': 'Бизнес'
};

// Russian phrase usage
const RUSSIAN_PHRASE_USAGE = {
  'Use this to greet someone politely. Can be used in both formal and informal settings.': 'Используйте для вежливого приветствия. Подходит для формальных и неформальных ситуаций.',
  'Standard response to "How are you?" - polite and professional.': 'Стандартный ответ на "Как дела?" - вежливый и профессиональный.',
  'Use when meeting someone for the first time in a business context.': 'Используйте при первой встрече в деловом контексте.',
  'Follow with your name when introducing yourself.': 'Добавьте свое имя при знакомстве.',
  'Use to tell someone where you are from.': 'Используйте, чтобы сказать, откуда вы.',
  'Ask this if you need to switch to English during conversation.': 'Спросите, если нужно переключиться на английский во время разговора.',
  'Use when your Arabic is limited but you want to continue trying.': 'Используйте, когда ваш арабский ограничен, но вы хотите продолжать.',
  'Polite way to ask for assistance in business situations.': 'Вежливый способ попросить помощи в деловых ситуациях.',
  'Use to express what you need in business meetings.': 'Используйте, чтобы выразить свои потребности на деловых встречах.',
  'Use to schedule meetings with Lebanese clients.': 'Используйте для планирования встреч с ливанскими клиентами.',
  'Essential for business negotiations and pricing discussions.': 'Необходимо для деловых переговоров и обсуждения цен.',
  'Use when asking if something is appropriate or suitable.': 'Используйте, когда спрашиваете, подходит ли что-то.'
};

// Common Phrases
const COMMON_PHRASES = [
  {
    arabic: 'كيف حالك؟',
    transliteration: 'kayf halak?',
    translation: 'How are you?',
    context: 'Greeting',
    usage: 'Use this to greet someone politely. Can be used in both formal and informal settings.'
  },
  {
    arabic: 'أنا بخير، شكراً',
    transliteration: 'ana bikhayr, shukran',
    translation: 'I\'m fine, thank you',
    context: 'Response',
    usage: 'Standard response to "How are you?" - polite and professional.'
  },
  {
    arabic: 'ما اسمك؟',
    transliteration: 'ma ismuk?',
    translation: 'What is your name?',
    context: 'Introduction',
    usage: 'Use when meeting someone for the first time in a business context.'
  },
  {
    arabic: 'اسمي...',
    transliteration: 'ismi...',
    translation: 'My name is...',
    context: 'Introduction',
    usage: 'Follow with your name when introducing yourself.'
  },
  {
    arabic: 'أنا من...',
    transliteration: 'ana min...',
    translation: 'I am from...',
    context: 'Introduction',
    usage: 'Use to tell someone where you are from.'
  },
  {
    arabic: 'هل تتكلم الإنجليزية؟',
    transliteration: 'hal tatakallam al-ingliziyya?',
    translation: 'Do you speak English?',
    context: 'Language',
    usage: 'Ask this if you need to switch to English during conversation.'
  },
  {
    arabic: 'أفهم قليلاً',
    transliteration: 'afham qalilan',
    translation: 'I understand a little',
    context: 'Language',
    usage: 'Use when your Arabic is limited but you want to continue trying.'
  },
  {
    arabic: 'هل يمكنك مساعدتي؟',
    transliteration: 'hal yumkinuka musa\'adati?',
    translation: 'Can you help me?',
    context: 'Request',
    usage: 'Polite way to ask for assistance in business situations.'
  },
  {
    arabic: 'أحتاج إلى...',
    transliteration: 'ahtaj ila...',
    translation: 'I need...',
    context: 'Request',
    usage: 'Use to express what you need in business meetings.'
  },
  {
    arabic: 'متى يمكننا الاجتماع؟',
    transliteration: 'mata yumkinuna al-ijtima?',
    translation: 'When can we meet?',
    context: 'Business',
    usage: 'Use to schedule meetings with Lebanese clients.'
  },
  {
    arabic: 'كم السعر؟',
    transliteration: 'kam as-si\'r?',
    translation: 'What is the price?',
    context: 'Business',
    usage: 'Essential for business negotiations and pricing discussions.'
  },
  {
    arabic: 'هل هذا مناسب؟',
    transliteration: 'hal hadha munasib?',
    translation: 'Is this suitable?',
    context: 'Business',
    usage: 'Use when asking if something is appropriate or suitable.'
  }
];

// UI Elements
const screens = {
  alphabet: document.getElementById('screenAlphabet'),
  words: document.getElementById('screenWords'),
  phrases: document.getElementById('screenPhrases'),
  quiz: document.getElementById('screenQuiz')
};

const modeButtons = {
  alphabet: document.getElementById('btnModeAlphabet'),
  words: document.getElementById('btnModeWords'),
  phrases: document.getElementById('btnModePhrases'),
  quiz: document.getElementById('btnModeQuiz')
};

// Alphabet elements
const arabicLetterEl = document.getElementById('arabicLetter');
const letterNameEl = document.getElementById('letterName');
const letterSoundEl = document.getElementById('letterSound');
const letterWordsEl = document.getElementById('letterWords');

// Word elements
const arabicWordEl = document.getElementById('arabicWord');
const wordTransliterationEl = document.getElementById('wordTransliteration');
const wordTranslationEl = document.getElementById('wordTranslation');
const wordCategoryEl = document.getElementById('wordCategory');

// Phrase elements
const arabicPhraseEl = document.getElementById('arabicPhrase');
const phraseTransliterationEl = document.getElementById('phraseTransliteration');
const phraseTranslationEl = document.getElementById('phraseTranslation');
const phraseContextEl = document.getElementById('phraseContext');
const phraseUsageEl = document.getElementById('phraseUsage');

// Quiz elements
const quizProgressEl = document.getElementById('quizProgress');
const bestScoreEl = document.getElementById('bestScore');
const quizQuestionEl = document.getElementById('quizQuestion');
const quizPromptEl = document.getElementById('quizPrompt');
const quizOptionsEl = document.getElementById('quizOptions');

// State
let currentMode = 'alphabet';
let alphabetIndex = 0;
let wordIndex = 0;
let phraseIndex = 0;
let currentCategory = 'all';
let quizRound = 0;
let quizScore = 0;
let quizAnswer = '';
const QUIZ_TOTAL = 10;

// Filter words by category
function getFilteredWords() {
  if (currentCategory === 'all') return BUSINESS_WORDS;
  return BUSINESS_WORDS.filter(word => word.category === currentCategory);
}

// Speech synthesis
function speak(text, lang = 'ar-SA', rate = 0.8) {
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    
    // Try to find Arabic voice
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(v => v.lang.startsWith('ar')) || voices[0];
    if (arabicVoice) utterance.voice = arabicVoice;
    
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.log('Speech synthesis not available');
  }
}

// Update alphabet display
function updateAlphabetUI() {
  const letter = ARABIC_ALPHABET[alphabetIndex];
  arabicLetterEl.textContent = letter.letter;
  letterNameEl.textContent = letter.name;
  letterSoundEl.textContent = letter.sound;
  letterWordsEl.textContent = letter.words;
}

// Update words display
function updateWordsUI() {
  const filteredWords = getFilteredWords();
  const word = filteredWords[wordIndex];
  arabicWordEl.textContent = word.arabic;
  wordTransliterationEl.textContent = word.transliteration;
  wordTranslationEl.textContent = RUSSIAN_TRANSLATIONS[word.translation] || word.translation;
  wordCategoryEl.textContent = word.category;
}

// Update phrases display
function updatePhrasesUI() {
  const phrase = COMMON_PHRASES[phraseIndex];
  arabicPhraseEl.textContent = phrase.arabic;
  phraseTransliterationEl.textContent = phrase.transliteration;
  phraseTranslationEl.textContent = RUSSIAN_PHRASE_TRANSLATIONS[phrase.translation] || phrase.translation;
  phraseContextEl.textContent = RUSSIAN_PHRASE_CONTEXTS[phrase.context] || phrase.context;
  phraseUsageEl.textContent = RUSSIAN_PHRASE_USAGE[phrase.usage] || phrase.usage;
}

// Switch mode
function switchMode(mode) {
  currentMode = mode;
  
  // Hide all screens
  Object.values(screens).forEach(screen => screen.classList.add('hidden'));
  
  // Show current screen
  screens[mode].classList.remove('hidden');
  
  // Update button states
  Object.values(modeButtons).forEach(btn => btn.classList.remove('active'));
  modeButtons[mode].classList.add('active');
  
  // Reset indices
  wordIndex = 0;
  phraseIndex = 0;
  
  // Update UI
  if (mode === 'alphabet') updateAlphabetUI();
  else if (mode === 'words') updateWordsUI();
  else if (mode === 'phrases') updatePhrasesUI();
  else if (mode === 'quiz') startQuiz();
}

// Quiz functions
function getBestScore() {
  const val = localStorage.getItem('arabicBestScore');
  return val ? Number(val) : 0;
}

function setBestScore(score) {
  const best = getBestScore();
  if (score > best) localStorage.setItem('arabicBestScore', String(score));
}

function startQuiz() {
  quizRound = 0;
  quizScore = 0;
  bestScoreEl.textContent = String(getBestScore());
  nextQuizQuestion();
}

function nextQuizQuestion() {
  quizRound += 1;
  document.getElementById('btnQuizNext').disabled = true;
  quizOptionsEl.innerHTML = '';
  quizQuestionEl.textContent = 'Что означает это слово?';

  // Mix words and phrases for quiz
  const allItems = [...BUSINESS_WORDS, ...COMMON_PHRASES.map(p => ({
    arabic: p.arabic,
    translation: p.translation
  }))];
  
  const choices = [];
  while (choices.length < 4) {
    const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
    if (!choices.find(c => c.arabic === randomItem.arabic)) {
      choices.push(randomItem);
    }
  }
  
  const correct = choices[Math.floor(Math.random() * choices.length)];
  quizAnswer = correct.translation;
  quizPromptEl.textContent = correct.arabic;
  speak(correct.arabic, 'ar-SA', 0.8);

  // Shuffle choices
  choices.sort(() => Math.random() - 0.5);
  
  choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = RUSSIAN_TRANSLATIONS[choice.translation] || choice.translation;
    btn.addEventListener('click', () => handleQuizChoice(btn, choice.translation));
    quizOptionsEl.appendChild(btn);
  });

  quizProgressEl.textContent = `${quizRound}/${QUIZ_TOTAL}`;
}

function handleQuizChoice(btn, answer) {
  const buttons = Array.from(quizOptionsEl.querySelectorAll('.option'));
  buttons.forEach(b => b.disabled = true);
  
  if (answer === quizAnswer) {
    btn.classList.add('correct');
    quizScore += 1;
  } else {
    btn.classList.add('wrong');
    const correctBtn = buttons.find(b => b.textContent === quizAnswer);
    if (correctBtn) correctBtn.classList.add('correct');
  }
  
  document.getElementById('btnQuizNext').disabled = false;
}

function maybeFinishQuiz() {
  if (quizRound >= QUIZ_TOTAL) {
    setBestScore(quizScore);
    bestScoreEl.textContent = String(getBestScore());
    quizQuestionEl.textContent = `Тест завершен! Ваш результат: ${quizScore}/${QUIZ_TOTAL}`;
    quizPromptEl.textContent = 'Отлично!';
    document.getElementById('btnQuizNext').textContent = 'Новый тест';
    document.getElementById('btnQuizNext').onclick = () => {
      document.getElementById('btnQuizNext').textContent = 'Далее';
      startQuiz();
    };
    document.getElementById('btnQuizNext').disabled = false;
    return true;
  }
  return false;
}

// Event listeners
Object.keys(modeButtons).forEach(mode => {
  modeButtons[mode].addEventListener('click', () => switchMode(mode));
});

// Alphabet controls
document.getElementById('btnPrevLetter').addEventListener('click', () => {
  alphabetIndex = Math.max(0, alphabetIndex - 1);
  updateAlphabetUI();
});

document.getElementById('btnNextLetter').addEventListener('click', () => {
  alphabetIndex = Math.min(ARABIC_ALPHABET.length - 1, alphabetIndex + 1);
  updateAlphabetUI();
});

document.getElementById('btnSpeakLetter').addEventListener('click', () => {
  const letter = ARABIC_ALPHABET[alphabetIndex];
  speak(letter.letter, 'ar-SA', 0.8);
});

document.getElementById('btnShuffleLetters').addEventListener('click', () => {
  alphabetIndex = Math.floor(Math.random() * ARABIC_ALPHABET.length);
  updateAlphabetUI();
});

// Words controls
document.getElementById('btnPrevWord').addEventListener('click', () => {
  const filteredWords = getFilteredWords();
  wordIndex = Math.max(0, wordIndex - 1);
  updateWordsUI();
});

document.getElementById('btnNextWord').addEventListener('click', () => {
  const filteredWords = getFilteredWords();
  wordIndex = Math.min(filteredWords.length - 1, wordIndex + 1);
  updateWordsUI();
});

document.getElementById('btnSpeakWord').addEventListener('click', () => {
  const filteredWords = getFilteredWords();
  const word = filteredWords[wordIndex];
  speak(word.arabic, 'ar-SA', 0.8);
});

// Phrases controls
document.getElementById('btnPrevPhrase').addEventListener('click', () => {
  phraseIndex = Math.max(0, phraseIndex - 1);
  updatePhrasesUI();
});

document.getElementById('btnNextPhrase').addEventListener('click', () => {
  phraseIndex = Math.min(COMMON_PHRASES.length - 1, phraseIndex + 1);
  updatePhrasesUI();
});

document.getElementById('btnSpeakPhrase').addEventListener('click', () => {
  const phrase = COMMON_PHRASES[phraseIndex];
  speak(phrase.arabic, 'ar-SA', 0.8);
});

// Quiz controls
document.getElementById('btnQuizSpeak').addEventListener('click', () => {
  speak(quizPromptEl.textContent, 'ar-SA', 0.8);
});

document.getElementById('btnQuizNext').addEventListener('click', () => {
  if (!maybeFinishQuiz()) {
    nextQuizQuestion();
  }
});

// Category filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    wordIndex = 0;
    updateWordsUI();
  });
});

// Initialize
if (typeof speechSynthesis !== 'undefined') {
  speechSynthesis.onvoiceschanged = () => {};
}

updateAlphabetUI();
bestScoreEl.textContent = String(getBestScore());
