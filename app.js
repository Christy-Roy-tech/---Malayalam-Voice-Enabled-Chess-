/* ========================================================================
   ചതുരംഗം (Chathurangam) — Malayalam Voice Chess
   Complete Application Logic
   ======================================================================== */

// ============================================================
// 1. CONSTANTS & CONFIGURATION
// ============================================================

const PIECE_UNICODE = {
    wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
    bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
};

const PIECE_NAMES_ML = {
    k: 'രാജാവ്', q: 'മന്ത്രി', r: 'തേര്', b: 'ആന', n: 'കുതിര', p: 'കാലാൾ'
};

const PIECE_NAMES_EN = {
    k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn'
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8'];

// Malayalam piece name mappings (various spoken forms & grammatical declensions)
const ML_PIECE_MAP = {
    // King
    'രാജാവ്': 'k', 'രാജാവിനെ': 'k', 'രാജാവ': 'k', 'രാജാവു': 'k', 'തമ്പുരാൻ': 'k', 'കിങ്': 'k', 'കിംഗ്': 'k', 'കിങ്ങ്': 'k', 'കിങ്ങിനെ': 'k', 'king': 'k',
    // Queen
    'മന്ത്രി': 'q', 'മന്ത്രിയെ': 'q', 'റാണി': 'q', 'റാണിയെ': 'q', 'രാജ്ഞി': 'q', 'രാജ്ഞിയെ': 'q', 'രാജ്ഞീ': 'q', 'രാജ്നി': 'q', 'റാഗ്നി': 'q', 'രാഗിനി': 'q', 'ക്വീൻ': 'q', 'ക്വിൻ': 'q', 'ക്യൂൻ': 'q', 'ക്വീനിനെ': 'q', 'queen': 'q', 'rani': 'q',
    // Rook
    'തേര്': 'r', 'തേര': 'r', 'തേരനെ': 'r', 'തേരിനെ': 'r', 'തേർ': 'r', 'കോട്ട': 'r', 'കോട്ടയെ': 'r', 'റൂക്ക്': 'r', 'റൂക്': 'r', 'റുക്ക്': 'r', 'റൂക്കിനെ': 'r', 'രഥം': 'r', 'രഥത്തെ': 'r', 'rook': 'r',
    // Bishop
    'ആന': 'b', 'ആനയെ': 'b', 'ഗജം': 'b', 'ബിഷപ്പ്': 'b', 'ബിഷപ്': 'b', 'ബിഷോപ്പ്': 'b', 'ബിഷപ്പിനെ': 'b', 'ബിഷപിനെ': 'b', 'bishop': 'b',
    // Knight
    'കുതിര': 'n', 'കുതിരയെ': 'n', 'കുതിരൻ': 'n', 'അശ്വം': 'n', 'നൈറ്റ്': 'n', 'നൈറ്റിനെ': 'n', 'നൈറ്റ': 'n', 'ഹോഴ്സ്': 'n', 'ഹോർസ്': 'n', 'knight': 'n', 'horse': 'n',
    // Pawn
    'കാലാൾ': 'p', 'കാലാള്': 'p', 'കാലാൽ': 'p', 'കാലാല': 'p', 'കാലാള': 'p', 'കാലാ': 'p', 'കലാൾ': 'p', 'കഹാൽ': 'p', 'കാലാളെ': 'p', 'കാലാളിനെ': 'p', 'കാലാളിന്': 'p', 'പടയാളി': 'p', 'പടയാളിയെ': 'p', 'പോൺ': 'p', 'പോണിനെ': 'p', 'പോണ്': 'p', 'പോൻ': 'p', 'പൗൺ': 'p', 'ഭടൻ': 'p', 'ഭടനെ': 'p', 'pawn': 'p'
};

// Malayalam file (column) mappings (comprehensive phonetic coverage for A, B, C, D, E, F, G, H)
const ML_FILE_MAP = {
    // File A (all spoken variations in Malayalam & English)
    'എ': 'a', 'ഏ': 'a', 'ആ': 'a', 'a': 'a', 'A': 'a',
    'എയ്': 'a', 'എയി': 'a', 'ഏയ്': 'a', 'ആഹ്': 'a', 'യേ': 'a', 'aye': 'a', 'ay': 'a', 'eh': 'a',

    // File B
    'ബി': 'b', 'ബീ': 'b', 'ബെ': 'b', 'b': 'b', 'B': 'b', 'bee': 'b', 'be': 'b', 'ബ': 'b',

    // File C
    'സി': 'c', 'സീ': 'c', 'സെ': 'c', 'c': 'c', 'C': 'c', 'see': 'c', 'sea': 'c',

    // File D
    'ഡി': 'd', 'ഡീ': 'd', 'd': 'd', 'D': 'd', 'dee': 'd', 'ദി': 'd', 'ദീ': 'd', 'ഡ': 'd',

    // File E (all spoken variations in Malayalam & English)
    'ഇ': 'e', 'ഈ': 'e', 'e': 'e', 'E': 'e',
    'യി': 'e', 'യീ': 'e', 'ഇയ്': 'e', 'ഈയ്': 'e', 'ഇയ്യ്': 'e',
    'ee': 'e', 'ea': 'e', 'ii': 'e',

    // File F
    'എഫ്': 'f', 'എഫ': 'f', 'എഫു': 'f', 'എഫ്ഫ്': 'f', 'ഇഫ്': 'f', 'എപ്പ്': 'f', 'f': 'f', 'F': 'f', 'ef': 'f', 'eff': 'f',

    // File G
    'ജി': 'g', 'ജീ': 'g', 'ജ': 'g', 'ജേ': 'g', 'ഗി': 'g', 'ഗീ': 'g', 'g': 'g', 'G': 'g', 'jee': 'g',

    // File H (all spoken variations in Malayalam & English)
    'എച്ച്': 'h', 'എച്ച': 'h', 'എച്': 'h', 'എയ്ച്ച്': 'h', 'എയിച്ച്': 'h', 'ഏച്ച്': 'h', 'ഏച്ച': 'h',
    'ഹെച്ച്': 'h', 'ഹെച്ച': 'h', 'അച്ച്': 'h', 'അച്ച': 'h', 'എജ്': 'h', 'ഏജ്': 'h', 'എയ്ജ്': 'h', 'ഹെജ്': 'h',
    'എഡ്ജ്': 'h', 'ഹാ': 'h', 'ഹ്': 'h', 'h': 'h', 'H': 'h',
    'aitch': 'h', 'ach': 'h'
};

// Risky English homophones kept separate so they act as fuzzy candidates (never auto-executing in Instant mode)
const HOMOPHONE_FILE_MAP = { 'age': 'h', 'each': 'h' };
const HOMOPHONE_RANK_MAP = { 'tree': '3', 'free': '3', 'fore': '4', 'fine': '5', 'sex': '6' };

// Malayalam rank (row) number mappings (spoken numerals & words)
// NOTE: English prepositions ('to', 'for', 'on', 'ate') are kept in PREP_RANK_MAP so
// phrases like "knight g to f3" or "bishop on c4" do not create false rank-2/rank-1 squares.
const ML_RANK_MAP = {
    // Rank 1 (all spoken forms in Malayalam & English)
    'ഒന്ന്': '1', 'ഒന്നു': '1', 'ഒന്ന': '1', 'ഒന്നേ': '1', 'ഒന്നെ': '1', 'ഒൻ': '1', 'ഒന്': '1', 'ഒന്ന്‍': '1', 'ഒന്ൻ': '1',
    'വൺ': '1', 'വണ്': '1', 'വന്': '1', 'വാൻ': '1', 'വണ്‍': '1', '1': '1', 'one': '1', 'won': '1',
    '൧': '1', 'first': '1', 'ഫസ്റ്റ്': '1', 'ഫസ്റ്റ': '1', 'ഒന്നാം': '1', 'ഒന്നാമത്തെ': '1', '1st': '1',

    // Rank 2
    'രണ്ട്': '2', 'രണ്ടു': '2', 'രണ്ട': '2', 'രണ്ടേ': '2', 'രണ്ടെ': '2', 'ടു': '2', 'ടൂ': '2', 'റ്റു': '2', 'റ്റൂ': '2', 'ട്ടു': '2', '2': '2', 'two': '2', '൨': '2', 'second': '2', 'രണ്ടാം': '2', 'രണ്ടാമത്തെ': '2', '2nd': '2',

    // Rank 3
    'മൂന്ന്': '3', 'മൂന്നു': '3', 'മൂന്ന': '3', 'മൂന്നേ': '3', 'മൂന്നെ': '3', 'ത്രീ': '3', 'ത്രി': '3', 'തീ': '3', 'ഫ്രീ': '3', 'ട്രീ': '3', '3': '3', 'three': '3', '൩': '3', 'third': '3', 'മൂന്നാം': '3', 'മൂന്നാമത്തെ': '3', '3rd': '3',

    // Rank 4
    'നാല്': '4', 'നാലു': '4', 'നാല': '4', 'നാലേ': '4', 'നാലെ': '4', 'ഫോർ': '4', 'ഫോറ്': '4', 'ഫോറ': '4', 'ഫോറില്': '4', 'ഫോറിൽ': '4', 'ഫോ': '4', '4': '4', 'four': '4', '൪': '4', 'fourth': '4', '4th': '4',

    // Rank 5
    'അഞ്ച്': '5', 'അഞ്ചു': '5', 'അഞ്ച': '5', 'അഞ്ചേ': '5', 'അഞ്ചെ': '5', 'ഫൈവ്': '5', 'ഫൈവ്വ്': '5', 'ഫൈ': '5', '5': '5', 'five': '5', '൫': '5', 'fifth': '5', '5th': '5',

    // Rank 6
    'ആറ്': '6', 'ആറു': '6', 'ആറ': '6', 'ആറേ': '6', 'ആറെ': '6', 'സിക്സ്': '6', 'സിക്‌സ്': '6', 'സിക്സ': '6', 'സെക്സ്': '6', '6': '6', 'six': '6', '൬': '6', 'sixth': '6', '6th': '6',

    // Rank 7
    'ഏഴ്': '7', 'ഏഴു': '7', 'ഏഴ': '7', 'ഏഴേ': '7', 'ഏഴെ': '7', 'സെവൻ': '7', 'സെവെൻ': '7', 'സെവന്': '7', '7': '7', 'seven': '7', '൭': '7', 'seventh': '7', '7th': '7',

    // Rank 8
    'എട്ട്': '8', 'എട്ടു': '8', 'എട്ട': '8', 'എട്ടേ': '8', 'എട്ടെ': '8', 'എയ്റ്റ്': '8', 'എയിറ്റ്': '8', 'എയ്റ്റ': '8', 'എയിറ്റ': '8', 'ഏറ്റ്': '8', 'ഏട്ട്': '8', 'ഏയ്റ്റ്': '8', 'ഐറ്റ്': '8', '8': '8', 'eight': '8', '൮': '8', 'eighth': '8', '8th': '8'
};

// Malayalam command words
const ML_COMMANDS = {
    menu: ['മെനു', 'മെനു തുറക്കൂ', 'മെനു തുറക്കുക', 'മെനു ഞെക്കുക', 'മെനു ഓപ്പൺ', 'ഓപ്പൺ മെനു', 'menu', 'open menu', 'show menu', 'main menu'],
    undo: ['പിൻവലിക്കുക', 'പിന്‍വലിക്കുക', 'അൺഡു', 'undo', 'go back', 'move back', 'take back'],
    resign: ['കീഴടങ്ങുക', 'തോല്‍ക്കുക', 'റിസൈൻ', 'resign', 'give up'],
    hint: ['സൂചന', 'ഹിന്റ്', 'hint', 'സഹായിക്കൂ', 'best move', 'ബെസ്റ്റ്', 'suggest'],
    help: ['സഹായം', 'ഹെൽപ്', 'ഹെൽപ്പ്', 'help', 'guide', 'ഗൈഡ്', 'ഗൈഡ് കാണിക്കുക', 'കമാൻഡ് ഗൈഡ്', 'വോയ്സ് കമാൻഡിന്റെ ഗൈഡ്', 'voice guide', 'എന്താ ചെയ്യേണ്ടത്'],
    newGame: ['പുതിയ കളി', 'ന്യൂ ഗെയിം', 'new game', 'പുതിയഗെയിം', 'restart', 'new match'],
    openNewGame: ['ഗെയിം മെനു', 'ചോയ്സ് ഗെയിം', 'choose game', 'select difficulty', 'custom game', 'new game menu'],
    rematch: ['വീണ്ടും കളിക്കാം', 'വീണ്ടും കളി', 'rematch', 'play again'],
    reviewBoard: ['റിവ്യൂ ബോർഡ്', 'ബോർഡ് കാണുക', 'ബോർഡ് കാണിക്കുക', 'review board', 'view board', 'show board'],
    castle: ['കോട്ട കെട്ടുക', 'കോട്ടകെട്ടുക', 'ക്യാസിൽ', 'ക്യാസ്ൽ', 'കാസിലിംഗ്', 'കാസിലിങ്', 'കാസ്റ്റിലിംഗ്', 'castle', 'castling', '0-0', '0-0-0'],
    castleKing: ['കിങ് സൈഡ്', 'രാജാവിന്റെ ഭാഗം', 'kingside', 'king side', 'short castle', 'ഷോർട്ട്'],
    castleQueen: ['ക്വീൻ സൈഡ്', 'മന്ത്രിയുടെ ഭാഗം', 'queenside', 'queen side', 'long castle', 'ലോങ്'],
    // Voice modal & navigation commands
    close: ['ക്ലോസ്', 'അടയ്ക്കുക', 'അടക്ക്', 'അടയ്ക്കു', 'കളയുക', 'കളയൂ', 'ബാക്ക്', 'മടങ്ങുക', 'എക്സിറ്റ്', 'close', 'exit', 'hide', 'dismiss'],
    cancel: ['വേണ്ട', 'ക്യാൻസൽ', 'cancel', 'no', 'റദ്ദാക്കുക', 'വേണ്ടതില്ല', 'നോ', 'തെറ്റാണ്', 'റോങ്', 'wrong', 'അല്ല'],
    // Difficulty & color
    easy: ['എളുപ്പം', 'ഈസി', 'easy', 'തുടക്കം', 'beginner'],
    medium: ['ഇടത്തരം', 'മീഡിയം', 'medium', 'intermediate', 'നോർമൽ', 'normal'],
    hard: ['കഠിനം', 'ഹാർഡ്', 'hard', 'expert', 'വിദഗ്ധൻ', 'difficult'],
    playWhite: ['വെള്ള കളി', 'വെള്ളയാകണം', 'വെള്ള തിരഞ്ഞെടുക്കൂ', 'play white', 'play as white', 'choose white', 'white side'],
    playBlack: ['കറുപ്പ് കളി', 'കറുപ്പാകണം', 'കറുപ്പ് തിരഞ്ഞെടുക്കൂ', 'play black', 'play as black', 'choose black', 'black side'],
    playRandom: ['റാൻഡം', 'random color', 'play random', 'choose random'],
    startGame: ['ആരംഭിക്കുക', 'സ്റ്റാർട്ട്', 'start', 'തുടങ്ങുക', 'begin', 'start game', 'start match', 'കളി തുടങ്ങൂ', 'കളി ആരംഭിക്കൂ'],
    friendGame: ['സുഹൃത്ത്', 'ഫ്രണ്ട്', 'friend', 'രണ്ടുപേർ', 'two player', 'multiplayer', 'play with friend', 'vs friend'],
    stopListening: ['നിർത്തുക', 'സ്റ്റോപ്പ്', 'stop listening', 'മൈക്ക് ഓഫ്', 'ഉറങ്ങുക', 'sleep', 'mic off'],
    startListening: ['കേൾക്കുക', 'മൈക്ക് ഓൺ', 'listen', 'start listening', 'wake up', 'wake', 'resume', 'ഉണരുക', 'mic on'],
    // Language switching
    switchML: ['മലയാളം', 'മലയാളത്തിൽ', 'malayalam'],
    switchEN: ['ഇംഗ്ലീഷ്', 'ഇംഗ്ലീഷിൽ', 'english'],
    switchAuto: ['ഓട്ടോ', 'auto mode', 'ഓട്ടോ മോഡ്'],
    // Settings, navigation & UI options
    settings: ['സെറ്റിംഗ്സ്', 'ക്രമീകരണങ്ങൾ', 'settings', 'ഓപ്ഷൻ', 'options', 'open settings'],
    history: ['ഹിസ്റ്ററി', 'നീക്കങ്ങൾ', 'history', 'moves list', 'ലിസ്റ്റ്', 'move history'],
    flip: ['തിരിക്കുക', 'ബോർഡ് തിരിക്കുക', 'തിരിക്ക', 'flip', 'flip board', 'rotate', 'ഫ്ലിപ്', 'ഫ്ലിപ്പ്'],
    // Explicit ON/OFF controls (prevents blind-toggle bugs!)
    soundOn: ['സൗണ്ട് ഓൺ', 'ശബ്ദം ഓൺ', 'sound on', 'unmute', 'audio on'],
    soundOff: ['സൗണ്ട് ഓഫ്', 'ശബ്ദം ഓഫ്', 'sound off', 'mute', 'audio off'],
    soundToggle: ['ശബ്ദം', 'സൗണ്ട്', 'sound', 'toggle sound'],
    voiceOn: ['സ്പീച്ച് ഓൺ', 'voice on', 'voice prompts on', 'speech on'],
    voiceOff: ['സ്പീച്ച് ഓഫ്', 'voice off', 'voice prompts off', 'speech off', 'silent mode', 'clicks only'],
    voiceToggle: ['സ്പീച്ച്', 'വോയ്സ് പ്രോംപ്റ്റ്', 'voice prompts', 'speech output'],
    coachOn: ['കോച്ച് ഓൺ', 'coach on', 'coach mode on'],
    coachOff: ['കോച്ച് ഓഫ്', 'coach off', 'coach mode off'],
    coachToggle: ['കോച്ച്', 'കോച്ച് മോഡ്', 'coach', 'coach mode'],
    fastMode: ['വേഗത മോഡ്', 'ഇൻസ്റ്റന്റ്', 'ഇൻസ്റ്റന്റ് മോഡ്', 'fast mode', 'instant mode', 'instant'],
    confirmMode: ['കൺഫേം മോഡ്', 'കൺഫേം', 'confirm mode', 'always confirm'],
    speedToggle: ['speed mode', 'toggle speed'],
    // Hands-free board awareness & modal scrolling
    lastMoveInfo: ['അവസാന നീക്കം', 'എന്താ നീക്കിയത്', 'last move', 'what moved', 'repeat'],
    turnInfo: ['ആരുടെ ഊഴം', 'whose turn'],
    boardStatus: ['ബോർഡ് വായിക്കൂ', 'നിലവിലെ സ്ഥിതി', 'read board', 'board status', 'നീക്കാവുന്നവ', 'legal moves'],
    scrollDown: ['താഴേക്ക്', 'താഴോട്ട്', 'താഴോട്ട് പോവുക', 'താഴേക്ക് പോവുക', 'ഒന്നൂടെ താഴോട്ട്', 'സ്ക്രോൾ ഡൗൺ', 'scroll down', 'next page'],
    scrollUp: ['മുകളിലേക്ക്', 'മുകളിലോട്ട്', 'മുകളിലോട്ട് പോവുക', 'മുകളിലേക്ക് പോവുക', 'സ്ക്രോൾ അപ്പ്', 'scroll up', 'previous page'],
    scrollContinue: ['continue scrolling', 'keep scrolling', 'ഒന്നൂടെ', 'വീണ്ടും സ്ക്രോൾ'],
    resetLearning: ['reset voice learning', 'reset learned voice', 'വോയ്സ് റീസെറ്റ്'],
    // Promotion via voice
    promoteQueen: ['മന്ത്രി', 'ക്വീൻ', 'queen'],
    promoteRook: ['തേര്', 'റൂക്ക്', 'rook'],
    promoteBishop: ['ആന', 'ബിഷപ്പ്', 'bishop'],
    promoteKnight: ['കുതിര', 'നൈറ്റ്', 'knight']
};

// Chess tips in Malayalam
const CHESS_TIPS_ML = [
    'കേന്ദ്രം നിയന്ത്രിക്കുക — Control the center of the board.',
    'കുതിരകളെയും ആനകളെയും ആദ്യം വികസിപ്പിക്കുക — Develop knights and bishops first.',
    'നേരത്തെ കോട്ട കെട്ടുക — Castle early for king safety.',
    'മന്ത്രിയെ വളരെ നേരത്തെ പുറത്തിറക്കരുത് — Don\'t bring queen out too early.',
    'ഓരോ നീക്കത്തിനും ഒരു ലക്ഷ്യം ഉണ്ടായിരിക്കണം — Every move should have a purpose.',
    'എതിരാളിയുടെ ഭീഷണികൾ ശ്രദ്ധിക്കുക — Watch for opponent\'s threats.',
    'കാലാളുകളുടെ ഘടന നല്ലതായി നിലനിർത്തുക — Keep a good pawn structure.',
    'കരുക്കൾ പരസ്പരം സഹായിക്കട്ടെ — Let your pieces protect each other.',
    'തേരുകൾ തുറന്ന നിരകളിൽ വയ്ക്കുക — Place rooks on open files.',
    'എൻഡ്‌ഗെയിമിൽ രാജാവിനെ സജീവമാക്കുക — Activate your king in the endgame.'
];

// Piece-square tables for AI evaluation
const PST = {
    p: [ // Pawn
        [0, 0, 0, 0, 0, 0, 0, 0],
        [50, 50, 50, 50, 50, 50, 50, 50],
        [10, 10, 20, 30, 30, 20, 10, 10],
        [5, 5, 10, 25, 25, 10, 5, 5],
        [0, 0, 0, 20, 20, 0, 0, 0],
        [5, -5, -10, 0, 0, -10, -5, 5],
        [5, 10, 10, -20, -20, 10, 10, 5],
        [0, 0, 0, 0, 0, 0, 0, 0]
    ],
    n: [ // Knight
        [-50, -40, -30, -30, -30, -30, -40, -50],
        [-40, -20, 0, 0, 0, 0, -20, -40],
        [-30, 0, 10, 15, 15, 10, 0, -30],
        [-30, 5, 15, 20, 20, 15, 5, -30],
        [-30, 0, 15, 20, 20, 15, 0, -30],
        [-30, 5, 10, 15, 15, 10, 5, -30],
        [-40, -20, 0, 5, 5, 0, -20, -40],
        [-50, -40, -30, -30, -30, -30, -40, -50]
    ],
    b: [ // Bishop
        [-20, -10, -10, -10, -10, -10, -10, -20],
        [-10, 0, 0, 0, 0, 0, 0, -10],
        [-10, 0, 10, 10, 10, 10, 0, -10],
        [-10, 5, 5, 10, 10, 5, 5, -10],
        [-10, 0, 5, 10, 10, 5, 0, -10],
        [-10, 10, 10, 10, 10, 10, 10, -10],
        [-10, 5, 0, 0, 0, 0, 5, -10],
        [-20, -10, -10, -10, -10, -10, -10, -20]
    ],
    r: [ // Rook
        [0, 0, 0, 0, 0, 0, 0, 0],
        [5, 10, 10, 10, 10, 10, 10, 5],
        [-5, 0, 0, 0, 0, 0, 0, -5],
        [-5, 0, 0, 0, 0, 0, 0, -5],
        [-5, 0, 0, 0, 0, 0, 0, -5],
        [-5, 0, 0, 0, 0, 0, 0, -5],
        [-5, 0, 0, 0, 0, 0, 0, -5],
        [0, 0, 0, 5, 5, 0, 0, 0]
    ],
    q: [ // Queen
        [-20, -10, -10, -5, -5, -10, -10, -20],
        [-10, 0, 0, 0, 0, 0, 0, -10],
        [-10, 0, 5, 5, 5, 5, 0, -10],
        [-5, 0, 5, 5, 5, 5, 0, -5],
        [0, 0, 5, 5, 5, 5, 0, -5],
        [-10, 5, 5, 5, 5, 5, 0, -10],
        [-10, 0, 5, 0, 0, 0, 0, -10],
        [-20, -10, -10, -5, -5, -10, -10, -20]
    ],
    k: [ // King (middlegame)
        [-30, -40, -40, -50, -50, -40, -40, -30],
        [-30, -40, -40, -50, -50, -40, -40, -30],
        [-30, -40, -40, -50, -50, -40, -40, -30],
        [-30, -40, -40, -50, -50, -40, -40, -30],
        [-20, -30, -30, -40, -40, -30, -30, -20],
        [-10, -20, -20, -20, -20, -20, -20, -10],
        [20, 20, 0, 0, 0, 0, 20, 20],
        [20, 30, 10, 0, 0, 10, 30, 20]
    ]
};

const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };


// ============================================================
// 2. GAME STATE
// ============================================================

// Elo ratings & persistence keys
const BOT_ELO = { 2: 800, 3: 1350, 4: 1850 };
const ELO_KEY = 'chess_player_elo_v1';
const DEFAULT_ELO = 1200;

function loadPlayerElo() {
    try {
        const raw = JSON.parse(localStorage.getItem(ELO_KEY));
        if (raw && typeof raw.rating === 'number' && Number.isFinite(raw.rating)) {
            return {
                rating: Math.max(100, Math.round(raw.rating)),
                games: raw.games || 0,
                wins: raw.wins || 0,
                draws: raw.draws || 0,
                losses: raw.losses || 0
            };
        }
    } catch (e) { }
    return { rating: DEFAULT_ELO, games: 0, wins: 0, draws: 0, losses: 0 };
}

function savePlayerElo() {
    try { localStorage.setItem(ELO_KEY, JSON.stringify(App.playerEloData)); } catch (e) { }
}

function getBotElo(depth = App.botDepth) {
    if (depth <= 2) return BOT_ELO[2];
    if (depth <= 3) return BOT_ELO[3];
    return BOT_ELO[4];
}

// Standard Elo calculation (score: 1 = win, 0.5 = draw, 0 = loss)
function computeEloDelta(playerRating, opponentRating, score, gamesPlayed = 0) {
    const k = gamesPlayed < 10 ? 32 : playerRating >= 2000 ? 16 : 24;
    const expected = 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));
    return Math.round(k * (score - expected));
}

function applyEloResult(score, opponentRating = getBotElo()) {
    const d = App.playerEloData || loadPlayerElo();
    const delta = computeEloDelta(d.rating, opponentRating, score, d.games);
    const oldRating = d.rating;
    d.rating = Math.max(100, oldRating + delta);
    d.games = (d.games || 0) + 1;
    if (score === 1) d.wins = (d.wins || 0) + 1;
    else if (score === 0.5) d.draws = (d.draws || 0) + 1;
    else d.losses = (d.losses || 0) + 1;
    App.playerEloData = d;
    App.lastEloDelta = d.rating - oldRating;
    savePlayerElo();
    updatePlayerCardsAndElo();
    return { oldRating, newRating: d.rating, delta: App.lastEloDelta, opponentRating };
}

function resetPlayerElo() {
    App.playerEloData = { rating: DEFAULT_ELO, games: 0, wins: 0, draws: 0, losses: 0 };
    App.lastEloDelta = 0;
    savePlayerElo();
    updatePlayerCardsAndElo();
    showToast('♛ Elo reset to 1200', 'info');
}

function updatePlayerCardsAndElo() {
    const whiteNameEl = document.getElementById('white-name');
    const whiteSubEl = document.getElementById('white-subtitle');
    const blackNameEl = document.getElementById('black-name');
    const blackSubEl = document.getElementById('black-subtitle');
    const whiteRatingEl = document.getElementById('white-rating');
    const blackRatingEl = document.getElementById('black-rating');
    const whiteDeltaEl = document.getElementById('white-rating-delta');
    const blackDeltaEl = document.getElementById('black-rating-delta');
    if (!whiteRatingEl || !blackRatingEl) return;

    const pRating = (App.playerEloData && App.playerEloData.rating) || DEFAULT_ELO;
    const bRating = getBotElo(App.botDepth);
    const delta = App.lastEloDelta || 0;
    const fmtDelta = d => d === 0 ? '' : (d > 0 ? `+${d}` : `${d}`);
    const clsDelta = d => d > 0 ? 'rating-delta up' : d < 0 ? 'rating-delta down' : 'rating-delta';

    if (App.gameMode === 'friend') {
        if (whiteNameEl) whiteNameEl.textContent = 'Player 1';
        if (whiteSubEl) whiteSubEl.textContent = 'White / വെള്ള';
        if (blackNameEl) blackNameEl.textContent = 'Player 2';
        if (blackSubEl) blackSubEl.textContent = 'Black / കറുപ്പ്';
        whiteRatingEl.textContent = String(pRating);
        blackRatingEl.textContent = String(DEFAULT_ELO);
        if (whiteDeltaEl) { whiteDeltaEl.textContent = ''; whiteDeltaEl.className = 'rating-delta'; }
        if (blackDeltaEl) { blackDeltaEl.textContent = ''; blackDeltaEl.className = 'rating-delta'; }
        return;
    }

    const playerSide = App.playerColor === 'b' ? 'black' : 'white';
    const botSide = App.playerColor === 'b' ? 'white' : 'black';

    if (playerSide === 'white') {
        if (whiteNameEl) whiteNameEl.textContent = 'You / നിങ്ങൾ';
        if (whiteSubEl) whiteSubEl.textContent = 'Player';
        if (blackNameEl) blackNameEl.textContent = 'Bot / ബോട്ട്';
        if (blackSubEl) blackSubEl.textContent = getbotTitle();
        whiteRatingEl.textContent = String(pRating);
        blackRatingEl.textContent = String(bRating);
        if (whiteDeltaEl) { whiteDeltaEl.textContent = fmtDelta(delta); whiteDeltaEl.className = clsDelta(delta); }
        if (blackDeltaEl) { blackDeltaEl.textContent = ''; blackDeltaEl.className = 'rating-delta'; }
    } else {
        if (blackNameEl) blackNameEl.textContent = 'You / നിങ്ങൾ';
        if (blackSubEl) blackSubEl.textContent = 'Player';
        if (whiteNameEl) whiteNameEl.textContent = 'Bot / ബോട്ട്';
        if (whiteSubEl) whiteSubEl.textContent = getbotTitle();
        blackRatingEl.textContent = String(pRating);
        whiteRatingEl.textContent = String(bRating);
        if (blackDeltaEl) { blackDeltaEl.textContent = fmtDelta(delta); blackDeltaEl.className = clsDelta(delta); }
        if (whiteDeltaEl) { whiteDeltaEl.textContent = ''; whiteDeltaEl.className = 'rating-delta'; }
    }
}

const App = {
    chess: null,
    gameMode: 'bot', // 'bot' or 'friend'
    playerColor: 'w',
    botDepth: Math.min(4, Math.max(2, parseInt(localStorage.getItem('chess_bot_depth') || '2', 10) || 2)),
    playerEloData: loadPlayerElo(),
    lastEloDelta: 0,
    eloAppliedForGame: false,
    isListening: false,
    isBotThinking: false,
    isBoardFlipped: false,
    coachMode: localStorage.getItem('chess_coach_mode') !== 'off',
    soundEnabled: localStorage.getItem('chess_sound_enabled') !== 'off',
    ttsEnabled: localStorage.getItem('chess_tts_enabled') !== 'off',
    voiceLang: localStorage.getItem('chess_voice_lang') || 'auto',
    confirmMode: localStorage.getItem('chess_confirm_mode') || 'fast',
    recognition: null,
    recognitions: {},
    recognitionRunning: false,
    timer: null,
    botTimer: null,
    bannerResetTimer: null,
    elapsedSeconds: 0,
    capturedPieces: { w: [], b: [] },
    lastMoveFrom: null,
    lastMoveTo: null,
    pendingPromotion: null,
    moveCount: 0,
    currentTipIndex: -1,
    wakeLock: null,
    // Custom introduction state
    isIntroPlaying: false,
    introTimer: null,
    introTextML: localStorage.getItem('chess_intro_ml') || 'ചതുരംഗത്തിലേക്ക് സ്വാഗതം! കളി ആരംഭിക്കുന്നു. നിങ്ങൾ വെള്ള കരുക്കൾ ആണ്. കരുവിന്റെ പേരോ കളങ്ങളോ പറയുക.',
    introTextEN: localStorage.getItem('chess_intro_en') || 'Welcome to Chathurangam! Game is starting. You are White. Speak your move.',
    // Staged move tracking
    stagedMove: {
        piece: null,
        from: null,
        to: null,
        awaitingConfirmation: false,
        moveObj: null
    }
};

// Touch/click fallback (declared up-front to avoid TDZ when initGame runs)
let selectedSquare = null;


// ============================================================
// 3. INITIALIZATION & INTRODUCTION FLOW
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    initGame();
    initUI();
    initVoice();
    initDiagnostics();
    initWakeLock();

    // Hide loading screen quickly so player can start immediately
    setTimeout(() => {
        const loadingEl = document.getElementById('loading-screen');
        if (loadingEl) {
            loadingEl.classList.add('fade-out');
            setTimeout(() => {
                loadingEl.style.display = 'none';
                // *** HANDS-FREE: Start listening & timer immediately, with interruptible intro ***
                autoStartGame();
            }, 300);
        }
    }, 350);
});

function playIntroduction(onFinished) {
    App.isIntroPlaying = true;
    let finished = false;
    const done = () => {
        if (finished) return;
        finished = true;
        clearTimeout(App.introTimer);
        finishIntroduction(onFinished);
    };

    // Start mic and game clock IMMEDIATELY so a disabled player never sits in a deaf boot window!
    startTimer();
    startListening();
    showToast('⚔️ കളി ആരംഭിച്ചു! നിങ്ങളുടെ ഊഴം — Game started!', 'success');
    setCommandText('⚔ Ready — Say your move! (e.g. "e2 e4" or "കുതിര f3")');

    App.introTimer = setTimeout(done, 7000);
    speakML(App.introTextML, App.introTextEN, done);
}

function skipIntroductionIfPlaying() {
    if (!App.isIntroPlaying) return false;
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { }
    TTS.speaking = false;
    TTS.endedAt = Date.now();
    clearTimeout(App.introTimer);
    App.isIntroPlaying = false;
    return true;
}

function finishIntroduction(onFinished) {
    if (!App.isIntroPlaying) return;
    App.isIntroPlaying = false;
    clearTimeout(App.introTimer);
    if (!App.timer) startTimer();
    if (!App.isListening) startListening();
    if (onFinished) onFinished();
}

function autoStartGame() {
    // Set default bot game (current difficulty, white)
    App.playerColor = 'w';
    App.gameMode = 'bot';
    App.isBoardFlipped = false;

    updatePlayerCardsAndElo();

    initGame();
    playGameStartSound();
    playIntroduction();
}

function initGame() {
    clearTimeout(App.botTimer);
    clearTimeout(App.introTimer);
    App.isIntroPlaying = false;
    App.botJobId = (App.botJobId || 0) + 1;
    App.chess = new Chess();
    App.capturedPieces = { w: [], b: [] };
    App.lastMoveFrom = null;
    App.lastMoveTo = null;
    App.moveCount = 0;
    App.elapsedSeconds = 0;
    App.isBotThinking = false;
    App.pendingPromotion = null;
    App.eloAppliedForGame = false;
    App.lastEloDelta = 0;
    selectedSquare = null;
    VOICE.confirm = null;
    VOICE.pendingChoice = null;
    VOICE.lastKey = '';
    VOICE.lastAt = 0;
    showThinking(false);
    resetStagedMove();
    stopTimer();
    renderBoard();
    updatePlayerCardsAndElo();
    updateStatusPanel();
    updateCapturedPieces();
    updateMoveHistory();
    clearHighlights();
}


// ============================================================
// 4. BOARD RENDERING (Incremental — zero listener churn, <1ms updates)
// ============================================================

let _boardEls = null;
let _boardOrientation = null;

function ensureBoardDOM() {
    const boardEl = document.getElementById('chess-board');
    if (!boardEl) return null;
    if (_boardEls && _boardOrientation === App.isBoardFlipped && boardEl.children.length === 64) {
        return _boardEls;
    }
    boardEl.innerHTML = '';
    _boardEls = new Map();
    _boardOrientation = App.isBoardFlipped;

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const boardRow = App.isBoardFlipped ? (7 - row) : row;
            const boardCol = App.isBoardFlipped ? (7 - col) : col;
            const file = FILES[boardCol];
            const rank = RANKS[7 - boardRow];
            const square = file + rank;
            const isLight = (boardRow + boardCol) % 2 === 0;

            const squareEl = document.createElement('div');
            squareEl.className = `square ${isLight ? 'light' : 'dark'}`;
            squareEl.dataset.square = square;
            squareEl.id = `sq-${square}`;
            squareEl.setAttribute('role', 'gridcell');
            squareEl.setAttribute('tabindex', '-1');

            if (row === 7) {
                const fileLabel = document.createElement('span');
                fileLabel.className = 'coord-file';
                fileLabel.setAttribute('aria-hidden', 'true');
                fileLabel.textContent = file;
                squareEl.appendChild(fileLabel);
            }
            if (col === 0) {
                const rankLabel = document.createElement('span');
                rankLabel.className = 'coord-rank';
                rankLabel.setAttribute('aria-hidden', 'true');
                rankLabel.textContent = rank;
                squareEl.appendChild(rankLabel);
            }

            const pieceEl = document.createElement('span');
            pieceEl.className = 'piece';
            pieceEl.style.display = 'none';
            squareEl.appendChild(pieceEl);

            squareEl.addEventListener('click', () => handleSquareClick(square));
            boardEl.appendChild(squareEl);
            _boardEls.set(square, { el: squareEl, pieceEl, key: '' });
        }
    }
    return _boardEls;
}

function renderBoard(movedTo = null) {
    const map = ensureBoardDOM();
    if (!map) return;

    const board = App.chess.board();
    const checkKing = App.chess.in_check() ? findKingSquare(App.chess.turn()) : null;

    for (let boardRow = 0; boardRow < 8; boardRow++) {
        for (let boardCol = 0; boardCol < 8; boardCol++) {
            const square = FILES[boardCol] + RANKS[7 - boardRow];
            const slot = map.get(square);
            if (!slot) continue;

            const piece = board[boardRow][boardCol];
            const nextKey = piece ? ((piece.color === 'w' ? 'w' : 'b') + piece.type.toUpperCase()) : '';

            if (slot.key !== nextKey) {
                slot.key = nextKey;
                if (piece) {
                    slot.pieceEl.textContent = PIECE_UNICODE[nextKey];
                    slot.pieceEl.className = `piece ${piece.color === 'w' ? 'white-piece' : 'black-piece'}`;
                    slot.pieceEl.style.display = '';
                } else {
                    slot.pieceEl.textContent = '';
                    slot.pieceEl.style.display = 'none';
                }
            }

            if (movedTo && square === movedTo && piece) {
                slot.pieceEl.classList.remove('moving');
                void slot.pieceEl.offsetWidth;
                slot.pieceEl.classList.add('moving');
            }

            slot.el.classList.toggle('last-move', square === App.lastMoveFrom || square === App.lastMoveTo);
            slot.el.classList.toggle('check', square === checkKing);

            const colorLabel = piece ? (piece.color === 'w' ? 'white' : 'black') : '';
            const typeLabel = piece ? PIECE_NAMES_EN[piece.type].toLowerCase() : 'empty';
            slot.el.setAttribute('aria-label', piece ? `${square}, ${colorLabel} ${typeLabel}` : `${square}, empty`);
        }
    }
}

function findKingSquare(color) {
    const board = App.chess.board();
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (piece && piece.type === 'k' && piece.color === color) {
                return FILES[col] + RANKS[7 - row];
            }
        }
    }
    return null;
}

function clearHighlights() {
    document.querySelectorAll('.square.selected, .square.legal-move, .square.legal-capture, .square.staged-from, .square.staged-to, .square.candidate-piece').forEach(el => {
        el.classList.remove('selected', 'legal-move', 'legal-capture', 'staged-from', 'staged-to', 'candidate-piece');
    });
    document.getElementById('command-banner')?.classList.remove('confirming');
}

function resetStagedMove() {
    App.stagedMove = {
        piece: null,
        from: null,
        to: null,
        awaitingConfirmation: false,
        moveObj: null
    };
    clearHighlights();
}

function highlightLegalMoves(square) {
    clearHighlights();
    const sqEl = document.getElementById(`sq-${square}`);
    if (sqEl) sqEl.classList.add('selected');

    const moves = App.chess.moves({ square: square, verbose: true });
    moves.forEach(move => {
        const targetEl = document.getElementById(`sq-${move.to}`);
        if (targetEl) {
            if (move.captured) {
                targetEl.classList.add('legal-capture');
            } else {
                targetEl.classList.add('legal-move');
            }
        }
    });
}

// Touch/click handler uses top-level selectedSquare
function handleSquareClick(square) {
    skipIntroductionIfPlaying();
    if (App.isBotThinking || App.pendingPromotion) return;
    if (App.gameMode === 'bot' && App.chess.turn() !== App.playerColor) return;

    VOICE.confirm = null;
    VOICE.pendingChoice = null;

    const piece = App.chess.get(square);

    if (selectedSquare) {
        // Try to move
        const moveResult = tryMove(selectedSquare, square);
        selectedSquare = null;
        if (!moveResult) {
            clearHighlights();
            if (piece && piece.color === App.chess.turn()) {
                // Clicked on own piece — select it instead
                selectedSquare = square;
                highlightLegalMoves(square);
            }
        }
    } else if (piece && piece.color === App.chess.turn()) {
        selectedSquare = square;
        highlightLegalMoves(square);
    }
}


// ============================================================
// 5. MOVE EXECUTION
// ============================================================

function tryMove(from, to, promotionPiece) {
    // Check if this is a promotion move
    const piece = App.chess.get(from);
    if (piece && piece.type === 'p') {
        const promoRank = piece.color === 'w' ? '8' : '1';
        if (to[1] === promoRank && !promotionPiece) {
            // Need to ask for promotion piece
            App.pendingPromotion = { from, to };
            showPromotionModal(piece.color);
            return true;
        }
    }

    const trackBlunder = App.coachMode && App.gameMode === 'bot' && App.chess.turn() === App.playerColor;
    const evalBefore = trackBlunder ? evaluateBoard(App.chess) : null;

    const move = App.chess.move({
        from: from,
        to: to,
        promotion: promotionPiece || 'q'
    });

    if (move) {
        executeMove(move, evalBefore);
        return true;
    }
    return false;
}

function executeMove(move, evalBefore = null) {
    VOICE.confirm = null;
    VOICE.pendingChoice = null;
    selectedSquare = null;
    // Reset staged move upon execution
    resetStagedMove();

    // Track captured pieces
    if (move.captured) {
        const capturedColor = move.color === 'w' ? 'b' : 'w';
        App.capturedPieces[capturedColor].push(move.captured);
    }

    App.lastMoveFrom = move.from;
    App.lastMoveTo = move.to;
    App.moveCount++;

    renderBoard(move.to);
    updateStatusPanel();
    updateCapturedPieces();
    updateMoveHistory();
    clearHighlights();

    // Play move sound
    if (App.soundEnabled) playMoveSound(move);

    // Announce move
    const moveText = describeMoveML(move);
    setCommandText(moveText);

    // Check game end
    if (App.chess.game_over()) {
        setTimeout(() => handleGameOver(), 180);
        return;
    }

    // Coach mode — blunder detection for player's move
    if (App.coachMode && App.gameMode === 'bot' && move.color === App.playerColor) {
        checkForBlunder(move, evalBefore);
    }

    // Speak bot's reply aloud concisely so hands-free / low-vision players know what happened without looking
    if (App.gameMode === 'bot' && move.color !== App.playerColor && App.ttsEnabled && App.soundEnabled) {
        const pieceML = PIECE_NAMES_ML[move.piece] || '';
        const pieceEN = PIECE_NAMES_EN[move.piece] || '';
        const chkML = App.chess.in_check() ? ' ചെക്ക്!' : '';
        const chkEN = App.chess.in_check() ? ' check!' : '';
        speakML(`${pieceML} ${move.to}${chkML}`, `Bot ${pieceEN} ${move.to}${chkEN}`);
    }

    // Bot's turn (minimal 16ms delay just to let browser paint the player's move immediately)
    if (App.gameMode === 'bot' && App.chess.turn() !== App.playerColor) {
        clearTimeout(App.botTimer);
        App.botTimer = setTimeout(() => botMove(), 16);
    }

    // Show a random tip
    if (App.moveCount % 3 === 0) {
        showRandomTip();
    }
}

function describeMoveML(move) {
    const pieceName = PIECE_NAMES_ML[move.piece] || move.piece;
    const fromSq = move.from;
    const toSq = move.to;

    if (move.flags.includes('k')) {
        return 'കോട്ട കെട്ടി (Kingside Castle)';
    }
    if (move.flags.includes('q')) {
        return 'കോട്ട കെട്ടി (Queenside Castle)';
    }

    let text = `${pieceName} ${fromSq} ൽ നിന്ന് ${toSq} ലേക്ക്`;
    if (move.captured) {
        const capturedName = PIECE_NAMES_ML[move.captured] || move.captured;
        text += ` (${capturedName} പിടിച്ചു)`;
    }
    if (move.promotion) {
        const promoName = PIECE_NAMES_ML[move.promotion] || move.promotion;
        text += ` [${promoName} ആയി]`;
    }
    if (App.chess.in_check()) {
        text += ' — ചെക്ക്!';
    }

    return text;
}

function describeMoveEN(move) {
    const pieceName = PIECE_NAMES_EN[move.piece] || move.piece;
    const fromSq = move.from;
    const toSq = move.to;

    if (move.flags.includes('k')) return 'Kingside castle';
    if (move.flags.includes('q')) return 'Queenside castle';

    let text = `${pieceName} ${fromSq} to ${toSq}`;
    if (move.captured) {
        const capturedName = PIECE_NAMES_EN[move.captured] || move.captured;
        text += ` takes ${capturedName}`;
    }
    if (move.promotion) {
        const promoName = PIECE_NAMES_EN[move.promotion] || move.promotion;
        text += ` promoted to ${promoName}`;
    }
    if (App.chess.in_check()) {
        text += ' check!';
    }
    return text;
}


// ============================================================
// 6. CHESS AI (Iterative Deepening Alpha-Beta + Quiescence + Worker)
// ============================================================

let _aiWorker = null;
let _aiWorkerBroken = false;
const _aiPending = new Map();

function getAIWorker() {
    if (_aiWorker) return _aiWorker;
    if (_aiWorkerBroken || typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) {
        return null;
    }
    try {
        const scriptEl = typeof document !== 'undefined' && document.querySelector('script[src*="chess"]');
        const chessSrc = (scriptEl && scriptEl.src) || 'https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js';
        const workerSource = [
            `importScripts(${JSON.stringify(chessSrc)});`,
            `const PST = ${JSON.stringify(PST)};`,
            `const PIECE_VALUES = ${JSON.stringify(PIECE_VALUES)};`,
            shuffleArray.toString(),
            orderMoves.toString(),
            evaluateBoard.toString(),
            quiescence.toString(),
            minimax.toString(),
            findBestMove.toString(),
            `self.onmessage = function(e) {`,
            `  try {`,
            `    const { jobId, fen, maxDepth, timeLimitMs } = e.data;`,
            `    const chess = new Chess(fen);`,
            `    const result = findBestMove(chess, maxDepth, timeLimitMs);`,
            `    self.postMessage({ jobId, result });`,
            `  } catch (err) {`,
            `    self.postMessage({ jobId: e.data && e.data.jobId, error: err.message });`,
            `  }`,
            `};`
        ].join('\n');
        const blob = new Blob([workerSource], { type: 'application/javascript' });
        const blobUrl = URL.createObjectURL(blob);
        _aiWorker = new Worker(blobUrl);
        setTimeout(() => { try { URL.revokeObjectURL(blobUrl); } catch (e) { } }, 1500);
        _aiWorker.onmessage = e => {
            if (!e.data || !_aiPending.has(e.data.jobId)) return;
            const entry = _aiPending.get(e.data.jobId);
            _aiPending.delete(e.data.jobId);
            entry.resolve(e.data);
        };
        _aiWorker.onerror = () => {
            _aiWorkerBroken = true;
            _aiWorker = null;
            for (const entry of _aiPending.values()) entry.fallback();
            _aiPending.clear();
        };
        return _aiWorker;
    } catch (e) {
        _aiWorkerBroken = true;
        return null;
    }
}

function findBestMoveAsync(chess, maxDepth, timeLimitMs, jobId, onDone) {
    const worker = getAIWorker();
    if (!worker) {
        setTimeout(() => onDone(findBestMove(chess, maxDepth, timeLimitMs)), 0);
        return;
    }
    let settled = false;
    const finish = res => {
        if (settled) return;
        settled = true;
        clearTimeout(guard);
        _aiPending.delete(jobId);
        onDone(res);
    };
    const fallback = () => {
        if (settled) return;
        finish(findBestMove(chess, maxDepth, timeLimitMs));
    };
    const guard = setTimeout(() => {
        _aiWorkerBroken = true;
        try { worker.terminate(); } catch (e) { }
        _aiWorker = null;
        if (App.botJobId === jobId || jobId >= 100000) fallback();
        else _aiPending.delete(jobId);
    }, timeLimitMs + 600);

    _aiPending.set(jobId, {
        resolve: data => {
            if (data.error) { _aiWorkerBroken = true; fallback(); }
            else finish(data.result);
        },
        fallback
    });
    worker.postMessage({ jobId, fen: chess.fen(), maxDepth, timeLimitMs });
}

function botMove() {
    if (App.chess.game_over()) return;

    const jobId = (App.botJobId = (App.botJobId || 0) + 1);
    App.isBotThinking = true;
    showThinking(true);
    setCommandText('Bot is thinking... / ബോട്ട് ചിന്തിക്കുന്നു...');

    const targetDepth = App.botDepth <= 2 ? 2 : App.botDepth <= 3 ? 3 : 4;
    const timeLimitMs = App.botDepth <= 2 ? 110 : App.botDepth <= 3 ? 280 : 580;

    findBestMoveAsync(App.chess, targetDepth, timeLimitMs, jobId, result => {
        if (App.botJobId !== jobId || App.chess.game_over()) {
            App.isBotThinking = false;
            showThinking(false);
            return;
        }
        let moved = false;
        try {
            if (result && result.move) {
                const move = App.chess.move(result.move);
                if (move) {
                    moved = true;
                    App.isBotThinking = false;
                    showThinking(false);
                    executeMove(move);
                }
            }
        } catch (err) {
            console.error('Error during bot move:', err);
        } finally {
            App.isBotThinking = false;
            showThinking(false);
            if (!moved) {
                setCommandText('⚔ Ready — Say your move! (e.g. "e2 e4" or "കുതിര f3")');
            }
        }
    });
}

function orderMoves(moves) {
    return moves.sort((a, b) => {
        const sa = (a.captured ? (PIECE_VALUES[a.captured] * 10 - PIECE_VALUES[a.piece]) : 0) + (a.promotion ? 800 : 0) + (a.san.includes('+') ? 50 : 0);
        const sb = (b.captured ? (PIECE_VALUES[b.captured] * 10 - PIECE_VALUES[b.piece]) : 0) + (b.promotion ? 800 : 0) + (b.san.includes('+') ? 50 : 0);
        return sb - sa;
    });
}

function findBestMove(chess, maxDepth, timeLimitMs = 450) {
    const rawMoves = chess.moves({ verbose: true });
    if (rawMoves.length === 0) return null;

    // Slight randomization before move ordering for variety among equal moves
    const baseMoves = orderMoves(shuffleArray([...rawMoves]));
    const maximizing = chess.turn() === 'w';
    const deadline = Date.now() + timeLimitMs;

    let bestMove = baseMoves[0].san;
    let bestScore = maximizing ? -Infinity : Infinity;

    const startDepth = maxDepth >= 3 ? 2 : maxDepth;
    for (let d = startDepth; d <= maxDepth; d++) {
        let iterBestMove = bestMove;
        let iterBestScore = maximizing ? -Infinity : Infinity;
        let timedOut = false;

        // Put previous iteration's best move first
        const ordered = baseMoves.slice().sort((a, b) => (a.san === bestMove ? -1 : b.san === bestMove ? 1 : 0));

        for (const move of ordered) {
            if (d > startDepth && Date.now() > deadline) { timedOut = true; break; }
            chess.move(move);
            const score = minimax(chess, d - 1, -Infinity, Infinity, !maximizing, deadline, d > startDepth);
            chess.undo();

            if (score === null) { timedOut = true; break; }

            if (maximizing) {
                if (score > iterBestScore) { iterBestScore = score; iterBestMove = move.san; }
            } else {
                if (score < iterBestScore) { iterBestScore = score; iterBestMove = move.san; }
            }
        }
        if (!timedOut) {
            bestMove = iterBestMove;
            bestScore = iterBestScore;
        } else {
            break;
        }
    }

    return { move: bestMove, score: bestScore };
}

function quiescence(chess, alpha, beta, maximizing, qDepth, deadline = Infinity, checkTime = false) {
    if (checkTime && Date.now() > deadline) return null;
    if (chess.game_over()) return evaluateBoard(chess, 0);

    const standPat = evaluateBoard(chess, 0);
    if (qDepth <= 0) return standPat;

    const captures = orderMoves(chess.moves({ verbose: true }).filter(m => m.captured || m.promotion));
    if (!captures.length) return standPat;

    if (maximizing) {
        if (standPat >= beta) return beta;
        if (standPat > alpha) alpha = standPat;
        for (const move of captures) {
            chess.move(move);
            const score = quiescence(chess, alpha, beta, false, qDepth - 1, deadline, checkTime);
            chess.undo();
            if (score === null) return null;
            if (score >= beta) return beta;
            if (score > alpha) alpha = score;
        }
        return alpha;
    } else {
        if (standPat <= alpha) return alpha;
        if (standPat < beta) beta = standPat;
        for (const move of captures) {
            chess.move(move);
            const score = quiescence(chess, alpha, beta, true, qDepth - 1, deadline, checkTime);
            chess.undo();
            if (score === null) return null;
            if (score <= alpha) return alpha;
            if (score < beta) beta = score;
        }
        return beta;
    }
}

function minimax(chess, depth, alpha, beta, maximizing, deadline = Infinity, checkTime = false) {
    if (checkTime && Date.now() > deadline) return null;
    if (chess.game_over()) {
        return evaluateBoard(chess, depth);
    }
    if (depth === 0) {
        return quiescence(chess, alpha, beta, maximizing, 4, deadline, checkTime);
    }

    const moves = orderMoves(chess.moves({ verbose: true }));

    if (maximizing) {
        let maxEval = -Infinity;
        for (const move of moves) {
            chess.move(move);
            const evalScore = minimax(chess, depth - 1, alpha, beta, false, deadline, checkTime);
            chess.undo();
            if (evalScore === null) return null;
            if (evalScore > maxEval) maxEval = evalScore;
            if (evalScore > alpha) alpha = evalScore;
            if (beta <= alpha) break;
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (const move of moves) {
            chess.move(move);
            const evalScore = minimax(chess, depth - 1, alpha, beta, true, deadline, checkTime);
            chess.undo();
            if (evalScore === null) return null;
            if (evalScore < minEval) minEval = evalScore;
            if (evalScore < beta) beta = evalScore;
            if (beta <= alpha) break;
        }
        return minEval;
    }
}

function evaluateBoard(chess, depthRemaining = 0) {
    if (chess.in_checkmate()) {
        return chess.turn() === 'w' ? -(99999 + depthRemaining) : (99999 + depthRemaining);
    }
    if (chess.in_draw() || chess.in_stalemate() || chess.in_threefold_repetition()) {
        return 0;
    }

    let score = 0;
    const board = chess.board();

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col];
            if (!piece) continue;

            const value = PIECE_VALUES[piece.type] || 0;
            const pstRow = piece.color === 'w' ? row : (7 - row);
            const pstValue = (PST[piece.type] && PST[piece.type][pstRow]) ?
                PST[piece.type][pstRow][col] : 0;

            if (piece.color === 'w') {
                score += value + pstValue;
            } else {
                score -= value + pstValue;
            }
        }
    }

    return score;
}

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}


// ============================================================
// 7. BLUNDER DETECTION & HINTS
// ============================================================

function checkForBlunder(move, evalBefore = null) {
    const movedPiece = App.chess.get(move.to);
    if (!movedPiece || PIECE_VALUES[movedPiece.type] <= 100) return false;

    const opponentMoves = App.chess.moves({ verbose: true });
    const capturesOnMoved = opponentMoves.filter(m => m.to === move.to && m.captured);
    if (!capturesOnMoved.length) return false;

    // Find lowest-value attacker on the moved piece
    const minAttackerVal = Math.min(...capturesOnMoved.map(m => PIECE_VALUES[m.piece] || 900));
    const movedVal = PIECE_VALUES[movedPiece.type];
    const isDefended = checkDefended(move.to);

    const losesMaterial = !isDefended || minAttackerVal < movedVal;
    if (!losesMaterial) return false;

    if (evalBefore !== null) {
        const evalAfter = evaluateBoard(App.chess);
        const drop = App.playerColor === 'w' ? (evalBefore - evalAfter) : (evalAfter - evalBefore);
        // If move itself won big material, only warn if net hanging risk is real
        if (drop < -50 && isDefended) return false;
    }

    const pieceName = PIECE_NAMES_ML[movedPiece.type];
    const pieceNameEN = PIECE_NAMES_EN[movedPiece.type];
    const warning = `⚠️ ശ്രദ്ധിക്കുക! ${pieceName} (${move.to}) അപകടത്തിലാണ്!`;
    showHint(warning);
    showToast(warning, 'warning');
    if (App.soundEnabled && App.ttsEnabled) {
        speakML(`ശ്രദ്ധിക്കുക, ${pieceName} അപകടത്തിലാണ്.`, `Watch out, ${pieceNameEN} on ${move.to} is hanging.`);
    }
    return true;
}

function checkDefended(square) {
    const tempChess = new Chess(App.chess.fen());
    const opMoves = tempChess.moves({ verbose: true });
    const captures = opMoves.filter(m => m.to === square && m.captured);
    if (!captures.length) return true;
    // Simulate the capture using the lowest-value attacker
    captures.sort((a, b) => (PIECE_VALUES[a.piece] || 0) - (PIECE_VALUES[b.piece] || 0));
    tempChess.move(captures[0]);
    const recaptures = tempChess.moves({ verbose: true });
    return recaptures.some(m => m.to === square);
}

function showHintToUser() {
    if (App.chess.game_over()) return;
    const hintJobId = (App.hintJobId = (App.hintJobId || 0) + 1);
    const startFen = App.chess.fen();
    const hintDepth = Math.min(Math.max(App.botDepth, 3), 4);
    setCommandText('💡 Calculating best move...');

    findBestMoveAsync(App.chess, hintDepth, 260, hintJobId + 100000, result => {
        if (App.hintJobId !== hintJobId || App.chess.fen() !== startFen) return;
        if (result && result.move) {
            const tempChess = new Chess(startFen);
            const move = tempChess.move(result.move);
            if (move) {
                const pieceName = PIECE_NAMES_ML[move.piece];
                const pieceNameEN = PIECE_NAMES_EN[move.piece];
                const hintText = `💡 സൂചന: ${pieceName} ${move.from} → ${move.to}`;
                showHint(hintText);
                setCommandText(hintText);
                if (App.soundEnabled) {
                    speakML(`സൂചന. ${pieceName} ${move.from} ൽ നിന്ന് ${move.to} ലേക്ക് മാറ്റുക`, `Hint: move ${pieceNameEN} from ${move.from} to ${move.to}`);
                }

                clearHighlights();
                const fromEl = document.getElementById(`sq-${move.from}`);
                const toEl = document.getElementById(`sq-${move.to}`);
                if (fromEl) fromEl.classList.add('selected');
                if (toEl) toEl.classList.add('legal-move');

                showToast(hintText, 'info');
            }
        }
    });
}

function showRandomTip() {
    App.currentTipIndex = (App.currentTipIndex + 1) % CHESS_TIPS_ML.length;
    showHint('💡 ' + CHESS_TIPS_ML[App.currentTipIndex]);
}


// ============================================================
// 8. VOICE ENGINE  (Malayalam + English, fast & legality-constrained)
// ------------------------------------------------------------
// Design notes
//  * Only ONE SpeechRecognition session runs at a time so ml-IN and en-IN
//    never fight over the browser microphone or trigger abort loops.
//  * In Auto mode, ml-IN listens first (handling Malayalam + English/Latin
//    coordinates) and automatically switches to en-IN if repeated phrases miss.
//  * Literal, unambiguous legal moves execute IMMEDIATELY (including via a
//    stability-checked interim fast-path) so chess stays fast; only fuzzy
//    sound-alike guesses or close ties ask for confirmation.
// ============================================================

const VOICE = {
    lang: 'ml-IN',          // active recognizer language ('ml-IN' or 'en-IN')
    auto: true,             // auto-switch between ml-IN and en-IN if needed
    sleeping: false,        // hands-free sleep mode (listens only for wake word)
    failStreak: 0,
    mlScriptMissStreak: 0,
    restartTimer: null,
    switchTimer: null,
    watchdogTimer: null,
    restartDelay: 80,
    lastKey: '',
    lastAt: 0,
    lastResultAt: 0,
    lastCommand: '',
    lastCommandAt: 0,
    confirm: null,
    pendingChoice: null,
    lastNetToast: 0,
    stableTimer: null,
    stableKey: '',
    activeSession: null,
    retiringSession: null,
    unsupportedLangs: new Set(),
    unsupportedAll: false
};

// ---------- extra vocabulary (merged into the original dictionaries) ----------
ML_COMMANDS.castle.push('കാസ്ലിംഗ്', 'കാസ്റ്റ്ലിംഗ്', 'കാസ്റ്റിൽ', 'കാസിൽ', 'കോട്ട കെട്ട', 'കാസ്ലിങ്', 'കാസിലിംഗ്');
ML_COMMANDS.undo.push('പിൻവലി', 'പിന്‍വലി', 'അണ്ടു', 'പിന്നിലോട്ട്', 'പിന്നോട്ട്', 'pinnilott', 'pinnilottu', 'take back');
ML_COMMANDS.resign.push('കീഴടങ്ങ', 'give up');
ML_COMMANDS.help.push('ഹെൽപ്പ്', 'സഹായം');
ML_COMMANDS.settings.push('സെറ്റിംഗ്', 'സെറ്റിങ്', 'സെറ്റിങ്സ്', 'ക്രമീകരണ', 'setting');
ML_COMMANDS.flip.push('തിരിക്ക', 'ഫ്ലിപ്പ്');
ML_COMMANDS.newGame.push('പുതിയകളി', 'ന്യൂഗെയിം', 'പുതിയ ഗെയിം', 'new match');
ML_COMMANDS.stopListening.push('mic off', 'മൈക്ക് ഓഫ്');
ML_COMMANDS.startListening.push('mic on');
ML_COMMANDS.hint.push('suggest');

// ---------- 8.1 text normalisation ----------
const CHILLU = { 'ൻ': 'ന്', 'ർ': 'ര്', 'ൽ': 'ല്', 'ൾ': 'ള്', 'ൺ': 'ണ്', 'ൿ': 'ക്' };
const HAS_ML = /[\u0d00-\u0d7f]/;

function normText(s) {
    return String(s || '').toLowerCase()
        .replace(/[\u200c\u200d]/g, '')
        .replace(/[ൻർൽൾൺൿ]/g, ch => CHILLU[ch])
        .replace(/[\u0d66-\u0d6f]/g, ch => String(ch.charCodeAt(0) - 0x0d66));
}

// Dictionary key: normalised, and for Malayalam words the final virama / "u"
// is dropped so ഒന്ന് / ഒന്നു / ഒന്ന all collapse to one key.
function vkey(tok) {
    let t = normText(tok).trim();
    if (HAS_ML.test(t)) t = t.replace(/[്ു]$/, '');
    return t;
}

const V = { file: new Map(), rank: new Map(), piece: new Map() };
function fillMap(map, obj) {
    for (const k in obj) {
        const key = vkey(k);
        if (key && !map.has(key)) map.set(key, obj[k]);
    }
}
function rebuildVoiceMaps() {
    V.file.clear(); V.rank.clear(); V.piece.clear();
    fillMap(V.file, ML_FILE_MAP);
    fillMap(V.rank, ML_RANK_MAP);
    fillMap(V.piece, ML_PIECE_MAP);

    fillMap(V.file, {
        'ay': 'a', 'hey': 'a', 'ഏയ്': 'a',
        'cee': 'c', 'si': 'c', 'സീ': 'c',
        'de': 'd', 'di': 'd', 'ഡെ': 'd',
        'ge': 'g', 'ji': 'g', 'ജെ': 'g', 'gee': 'g',
        'ഹെച്ച്': 'h', 'etch': 'h', 'ഐച്ച്': 'h', 'ഏയ്ച്': 'h'
    });
    fillMap(V.rank, {
        'ടൂ': '2', 'ട്ടു': '2', 'റ്റു': '2', 'റ്റൂ': '2',
        'ത്രി': '3', 'ഫ്രീ': '3',
        'ഫോ': '4', 'ഫൈവ': '5', 'sicks': '6', 'സെവെൻ': '7',
        'എയിറ്റ്': '8', 'ഏറ്റ്': '8', 'ഏട്ട്': '8',
        'വാൺ': '1', 'wan': '1', 'ഒൺ': '1', 'oan': '1'
    });
    fillMap(V.piece, {
        'night': 'n', 'nite': 'n', 'knights': 'n', 'ഹോഴ്സ്': 'n',
        'rock': 'r', 'rok': 'r', 'brook': 'r', 'rooks': 'r', 'രഥം': 'r', 'തേരിനെ': 'r',
        'pon': 'p', 'paun': 'p', 'pone': 'p', 'pawns': 'p', 'ഭടൻ': 'p', 'ഭടനെ': 'p',
        'bishup': 'b', 'bishap': 'b', 'ഒട്ടകം': 'b',
        'kwin': 'q', 'quin': 'q', 'ക്വീൻ': 'q',
        'kin': 'k'
    });
}
rebuildVoiceMaps();

// English prepositions that sound like digits ONLY when immediately following a file letter
// (e.g., "e to e4", "before" = "be+fore") and NEVER act as disambigRank.
const PREP_RANK_MAP = new Map([
    ['to', '2'], ['too', '2'], ['tu', '2'],
    ['for', '4'], ['fore', '4'],
    ['on', '1'], ['ate', '8']
]);

// Suffixes ordered longest-first; normText converts chillu ൽ -> ല് so match both forms.
const SUFFIX_RE = /(യിലേക്കും|യിലേക്ക|യില്നിന്നും|ില്നിന്നും|ല്നിന്നും|യില്നിന്ന|ില്നിന്ന|ല്നിന്ന|ിലേക്കും|ലേക്കും|ിലേക്ക|ലേക്ക|യില|ില|ിന്|ിന|ത്തെക്ക|ത്തേക്ക|യ്ക്ക|ക്ക|യെ|ിനെ|നെ|ത്തെ|ുടെ)$/;

function vlookup(map, tok) {
    const k = vkey(tok);
    if (map.has(k)) return map.get(k);
    const s = k.replace(SUFFIX_RE, '');
    if (s && s !== k) {
        if (map.has(s)) return map.get(s);
        if (map.has(s + 'ി')) return map.get(s + 'ി');
    }
    if (HAS_ML.test(k) && k.endsWith('ല') && k.length >= 2) {
        const s2 = k.slice(0, -1);
        if (s2 && map.has(s2)) return map.get(s2);
    }
    return undefined;
}

function lev(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 1) return 2;
    const d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++)
        for (let j = 1; j <= n; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
}

function pieceCands(tok) {
    const exact = vlookup(V.piece, tok);
    if (exact) return [{ v: exact, w: 1 }];
    const k = vkey(tok);
    if (k.length >= 4) {
        for (const [word, type] of V.piece) {
            if (word.length >= 4 && lev(k, word) <= 1) return [{ v: type, w: 0.6 }];
        }
    }
    return null;
}

// Sound-alike groups (weights are deliberately low: they only win when the
// literal reading is not a legal move).
const FILE_SIB = {
    b: [['d', .45], ['c', .45], ['e', .45], ['g', .45]],
    c: [['b', .45], ['d', .45], ['e', .45], ['g', .45]],
    d: [['b', .45], ['c', .45], ['e', .45], ['g', .45]],
    e: [['b', .45], ['c', .45], ['d', .45], ['g', .45]],
    g: [['b', .45], ['c', .45], ['d', .45], ['e', .45]],
    a: [['h', .4]], h: [['a', .4]]
};
// Extra non-file letters that en-IN / ml-IN often mishear from E-set letters (b, c, d, e, g)
const FILE_EXTRA_FUZZY = {
    t: [['d', .4], ['b', .35], ['c', .35], ['e', .35], ['g', .35]],
    v: [['b', .4], ['d', .35], ['e', .35], ['g', .35]],
    p: [['b', .35], ['d', .35], ['e', .35]],
    'ടി': [['d', .5], ['b', .35], ['e', .35]],
    'ടീ': [['d', .5], ['b', .35], ['e', .35]],
    'ധി': [['d', .5], ['b', .35]],
    'ധീ': [['d', .5], ['b', .35]],
    'ഠി': [['d', .45]],
    'പി': [['b', .45], ['d', .35], ['e', .35]],
    'പീ': [['b', .45], ['d', .35], ['e', .35]],
    'വി': [['b', .5], ['d', .35], ['e', .35]],
    'വീ': [['b', .5], ['d', .35], ['e', .35]],
    'ശി': [['c', .5], ['g', .35]],
    'ശീ': [['c', .5], ['g', .35]]
};
const RANK_SIB = {};   // digits are recognised reliably; never guess a different rank

function fileCands(tok) {
    const k = normText(tok).trim();
    if (FILE_EXTRA_FUZZY[k]) {
        return FILE_EXTRA_FUZZY[k].map(([v, w]) => ({ v, w }));
    }
    if (HOMOPHONE_FILE_MAP[k]) {
        return [{ v: HOMOPHONE_FILE_MAP[k], w: 0.72 }];
    }
    const f = /^[a-h]$/.test(k) ? k : vlookup(V.file, tok);
    if (!f) return null;
    return [{ v: f, w: 1 }].concat((FILE_SIB[f] || []).map(([v, w]) => ({ v, w })));
}
function rankCands(tok, allowPrep = false) {
    const k = normText(tok).trim();
    const r = /^[1-8]$/.test(k) ? k : vlookup(V.rank, tok);
    if (r) return [{ v: r, w: 1 }].concat((RANK_SIB[r] || []).map(([v, w]) => ({ v, w })));
    if (HOMOPHONE_RANK_MAP[k]) {
        return [{ v: HOMOPHONE_RANK_MAP[k], w: 0.72 }];
    }
    if (allowPrep) {
        const pr = PREP_RANK_MAP.get(k);
        if (pr) return [{ v: pr, w: 0.9, prep: true }];
    }
    return null;
}

function isKnownWord(w) {
    const k = normText(w).trim();
    return /^[a-h][1-8]$/.test(k) || vlookup(V.file, w) !== undefined || vlookup(V.rank, w) !== undefined || vlookup(V.piece, w) !== undefined || !!FILE_EXTRA_FUZZY[k] || !!HOMOPHONE_FILE_MAP[k] || !!HOMOPHONE_RANK_MAP[k];
}

function splitTwoSquares(w) {
    for (let p = 2; p < w.length - 1; p++) {
        const left = w.slice(0, p), right = w.slice(p);
        const s1 = splitFileRank(left), s2 = splitFileRank(right);
        if (s1 && s2) return [...s1, ...s2];
    }
    return null;
}

function splitFileRank(w) {
    if (/^[a-h][1-8]$/.test(w)) return [w[0], w[1]];
    for (let p = 1; p < w.length; p++) {
        const l = w.slice(0, p), r = w.slice(p);
        const hasF = vlookup(V.file, l) !== undefined || !!FILE_EXTRA_FUZZY[normText(l).trim()];
        if (hasF && rankCands(r, l === 'be' && r === 'fore')) return [l, r];
    }
    return null;
}

function splitCompound(w) {
    const fr = splitFileRank(w);
    if (fr) return fr;
    // Piece + File, Piece + File + Rank, or Piece + TwoSquares
    for (let p = 2; p < w.length; p++) {
        const head = w.slice(0, p), tail = w.slice(p);
        if (vlookup(V.piece, head) !== undefined) {
            if (vlookup(V.file, tail) !== undefined) return [head, tail];
            const tailFr = splitFileRank(tail);
            if (tailFr) return [head, ...tailFr];
            if (tail.length >= 4) {
                const tailTwo = splitTwoSquares(tail);
                if (tailTwo) return [head, ...tailTwo];
            }
        }
    }
    // Two joined squares (e.g. "ഇരണ്ട്ഇനാല്")
    if (w.length >= 4) {
        const two = splitTwoSquares(w);
        if (two) return two;
    }
    return null;
}

function tokenizeSpeech(text) {
    let t = normText(text).replace(/[,.;:!?()\[\]"'“”‘’_/\\]+/g, ' ');
    t = t.replace(/-/g, ' ');
    t = t.replace(/([^\d\s])(\d)/g, '$1 $2').replace(/(\d)([^\d\s])/g, '$1 $2');
    const out = [];
    for (const w of t.split(/\s+/).filter(Boolean)) {
        if (isKnownWord(w)) { out.push(w); continue; }
        const sp = splitCompound(w);
        if (sp) out.push(...sp); else out.push(w);
    }
    return out;
}

function slotFrom(fc, rc) {
    const out = [];
    for (const f of fc) for (const r of rc) out.push({ sq: f.v + r.v, w: f.w * r.w, prep: !!r.prep, literalFile: f.w === 1 ? f.v : null });
    return out;
}

function extractSlotsAndDisambig(tokens) {
    const slots = [];
    const consumed = new Set();
    let lastSlotTokenIdx = -1;
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (/^[a-h][1-8]$/.test(t)) {
            slots.push(slotFrom(fileCands(t[0]), rankCands(t[1])));
            consumed.add(i);
            lastSlotTokenIdx = i;
            continue;
        }
        const fc = fileCands(t);
        if (fc && i + 1 < tokens.length) {
            const rc = rankCands(tokens[i + 1], true);
            if (rc) {
                slots.push(slotFrom(fc, rc));
                consumed.add(i);
                consumed.add(i + 1);
                lastSlotTokenIdx = i + 1;
                i++;
            }
        }
    }
    // Any unconsumed file/rank token (e.g. "d takes e4", "knight g f3", "rook 1 d4")
    let disambigFile = null;
    let disambigRank = null;
    if (slots.length === 1) {
        for (let i = 0; i < tokens.length; i++) {
            if (consumed.has(i)) continue;
            const tok = tokens[i];
            if (/^[a-h]$/.test(tok) || vlookup(V.file, tok)) {
                const f = /^[a-h]$/.test(tok) ? tok : vlookup(V.file, tok);
                if (f) disambigFile = f;
            } else if (/^[1-8]$/.test(tok) || vlookup(V.rank, tok)) {
                const r = /^[1-8]$/.test(tok) ? tok : vlookup(V.rank, tok);
                if (r) disambigRank = r;
            }
        }
    }
    return { slots, disambigFile, disambigRank, lastSlotTokenIdx };
}

function parseMoveSpeech(text) {
    const tokens = tokenizeSpeech(text);
    const { slots, disambigFile, disambigRank, lastSlotTokenIdx } = extractSlotsAndDisambig(tokens);
    let piece = null;
    let promotion = null;
    for (let i = 0; i < tokens.length; i++) {
        const pc = pieceCands(tokens[i]);
        if (!pc) continue;
        // A piece spoken AFTER the target square ("e8 queen", "a8 കുതിര") is a promotion choice
        if (slots.length >= 1 && i > lastSlotTokenIdx && 'qrbn'.includes(pc[0].v)) {
            promotion = pc[0].v;
            continue;
        }
        if (!piece || pc[0].w > piece[0].w) piece = pc;
    }
    const compact = String(text || '').toLowerCase().replace(/[^a-z0-9=\-+#]/g, '');
    const eqMatch = compact.match(/=([qrbn])/);
    if (eqMatch) promotion = eqMatch[1];
    return {
        tokens,
        slots,
        disambigFile,
        disambigRank,
        piece,
        promotion,
        compact
    };
}


// ---------- 8.0 state "wash-out": nothing stale survives a bad input ----------
const READY_TEXT = '⚔ Ready — Say your move! (e.g. "e2 e4" or "കുതിര f3")';
const YES_WORDS = [
    'ശരി', 'ശെരി', 'ശരിയാണ്', 'ശരി തന്നെ', 'അതെ', 'ഓകെ', 'ഓക്കെ', 'യെസ്', 'സമ്മതം',
    'ചെയ്യ്', 'നീക്കൂ', 'മാറ്റൂ', 'തീർച്ചയായും', 'ശരിയായി',
    'yes', 'ok', 'okay', 'correct', 'confirm', 'right', 'yeah', 'proceed', 'done', 'go'
];

function restoreBanner() {
    const d = document.getElementById('command-display');
    if (!d || !App.chess || App.isIntroPlaying || App.isBotThinking) return;
    const st = App.stagedMove || {};
    if (VOICE.confirm || VOICE.pendingChoice) return;
    if (st.from) d.textContent = `📍 ${PIECE_NAMES_EN[(App.chess.get(st.from) || {}).type] || 'Piece'} (${st.from}) selected. Say target square.`;
    else if (st.piece) d.textContent = `♟️ ${PIECE_NAMES_EN[st.piece]} selected. Say square.`;
    else d.textContent = READY_TEXT;
    d.style.opacity = '1';
}

function clearConfirm() {
    VOICE.confirm = null;
    clearHighlights();
}

function washStale() {
    if (!App.chess) return;
    const now = Date.now();
    const st = App.stagedMove || {};
    const sig = (st.piece || '') + (st.from || '') + (st.to || '');
    if (sig !== VOICE.stagedSig) { VOICE.stagedSig = sig; VOICE.stagedAt = now; }
    else if (sig && now - VOICE.stagedAt > 10000) {          // half-finished selection: forget it
        resetStagedMove(); VOICE.stagedSig = ''; restoreBanner();
    }
    if (VOICE.pendingChoice && now > VOICE.pendingChoice.until) { VOICE.pendingChoice = null; clearHighlights(); restoreBanner(); }
    if (VOICE.confirm && now > VOICE.confirm.until) { clearConfirm(); restoreBanner(); }
    // "🎤 …" interim text that never turned into an action
    const d = document.getElementById('command-display');
    if (d && now - (VOICE.lastResultAt || 0) > 2500 && /^🎤/.test(d.textContent || '')) restoreBanner();
}
setInterval(washStale, 400);

// ---------- 8.0b learning your pronunciation ----------
// When you confirm a move that needed a sound-alike guess, remember which
// spoken word meant which letter/number. Applied after 2 consistent
// observations; stored only in this browser (localStorage).
const LEARN_KEY = 'chess_voice_aliases_v1';
let LEARNED = { file: {}, rank: {} };
try { LEARNED = JSON.parse(localStorage.getItem(LEARN_KEY)) || LEARNED; } catch (e) { }
function applyLearned() {
    for (const kind of ['file', 'rank']) {
        for (const k in (LEARNED[kind] || {})) {
            const e = LEARNED[kind][k];
            if (e && e.n >= 2) V[kind].set(k, e.v);
        }
    }
}
function learnFrom(heard, from, to, stagedFrom) {
    try {
        if (!heard) return;
        const toks = tokenizeSpeech(heard), pairs = [];
        for (let i = 0; i + 1 < toks.length; i++) {
            if (/^[a-h][1-8]$/.test(toks[i])) { pairs.push([null, null, toks[i]]); continue; }
            if (fileCands(toks[i]) && rankCands(toks[i + 1])) { pairs.push([toks[i], toks[i + 1], null]); i++; }
        }
        const targets = pairs.length >= 2 ? [from, to] : pairs.length === 1 ? [stagedFrom ? from : to] : [];
        pairs.slice(0, targets.length).forEach((p, idx) => {
            const sq = targets[idx];
            const lit = [[p[0], 'file', sq[0]], [p[1], 'rank', sq[1]]];
            for (const [tok, kind, want] of lit) {
                if (!tok || tok.length < (kind === 'file' ? 2 : 1) || /^[a-z]$/i.test(tok) || /^\d$/.test(tok)) continue;
                const key = vkey(tok);
                if (vlookup(V[kind], tok) === want) continue;       // already understood correctly
                const e = LEARNED[kind][key];
                if (e && e.v === want) e.n++; else LEARNED[kind][key] = { v: want, n: 1 };
            }
        });
        localStorage.setItem(LEARN_KEY, JSON.stringify(LEARNED));
        applyLearned();
    } catch (e) { }
}
function resetVoiceLearning() {
    LEARNED = { file: {}, rank: {} };
    try { localStorage.removeItem(LEARN_KEY); } catch (e) { }
    rebuildVoiceMaps();
    showToast('🧠 Voice learning cleared (game preserved)', 'info');
}

// ---------- 8.2 matching speech against legal moves ----------
function altWeight(a, idx) {
    const c = a.conf > 0 ? 0.7 + 0.3 * a.conf : 0.9;
    return Math.max(0.5, 1 - 0.08 * idx) * c;
}

function genCandidates(p, legal, staged) {
    const moves = [], selects = [];
    let pieceOnly = null;
    const sl = p.slots;
    const pieceMatchW = type => (!p.piece ? 1 : (p.piece.find(x => x.v === type) || { w: 0 }).w);
    const turn = App.chess.turn();
    const promo = p.promotion || undefined;
    const disambigBoost = (m, df = p.disambigFile, dr = p.disambigRank) => {
        let boost = 1;
        if (df && m.from[0] !== df) boost *= 0.25;
        if (dr && m.from[1] !== dr) boost *= 0.25;
        return boost;
    };

    if (sl.length >= 2) {
        for (const a of sl[0]) for (const b of sl[1]) {
            const m = legal.find(x => x.from === a.sq && x.to === b.sq);
            if (!m) continue;
            // Never suggest a completely different piece when user explicitly spoke a piece name (e.g. "rook" != "king")
            if (p.piece && pieceMatchW(m.piece) === 0) continue;
            const pw = p.piece ? pieceMatchW(m.piece) : 1;
            const bothLiteral = !b.prep && (a.w === 1 || a.prep) && b.w === 1;
            moves.push({ m, score: a.w * b.w * pw, fuzzy: !bothLiteral, promotion: promo });
        }
        // Fallback if slot 0 used a preposition like "knight g to f3" where "g2->f3" is illegal
        if (!moves.length && sl[0].some(a => a.prep && a.literalFile)) {
            const df = sl[0].find(a => a.prep && a.literalFile).literalFile;
            const wantPiece = p.piece || (staged.piece ? [{ v: staged.piece, w: 1 }] : null);
            for (const b of sl[1]) {
                const fz = b.w < 1;
                if (wantPiece) {
                    for (const pc of wantPiece) {
                        legal.filter(x => x.piece === pc.v && x.to === b.sq)
                            .forEach(m => moves.push({ m, score: b.w * pc.w * disambigBoost(m, df, null), fuzzy: fz || pc.w < 1, promotion: promo }));
                    }
                } else {
                    legal.filter(x => x.to === b.sq && x.from[0] === df)
                        .forEach(m => moves.push({ m, score: b.w * 0.9, fuzzy: fz, promotion: promo }));
                }
            }
        }
    } else if (sl.length === 1) {
        for (const a of sl[0]) {
            const fz = a.w < 1;
            const spokenPiece = !!p.piece;
            const wantPiece = p.piece || (staged.piece ? [{ v: staged.piece, w: 1 }] : null);
            if (staged.from) {
                legal.filter(x => x.from === staged.from && x.to === a.sq)
                    .forEach(m => moves.push({ m, score: a.w * 1.15, fuzzy: fz, promotion: promo }));
                // Only match another piece if the user explicitly spoke a piece name (or switched selection below)
                if (spokenPiece) {
                    for (const pc of p.piece) {
                        legal.filter(x => x.piece === pc.v && x.to === a.sq)
                            .forEach(m => moves.push({ m, score: a.w * pc.w * disambigBoost(m), fuzzy: fz || pc.w < 1, promotion: promo }));
                    }
                }
            } else if (wantPiece) {
                for (const pc of wantPiece) {
                    legal.filter(x => x.piece === pc.v && x.to === a.sq)
                        .forEach(m => moves.push({ m, score: a.w * pc.w * disambigBoost(m), fuzzy: fz || pc.w < 1, promotion: promo }));
                }
            } else {
                const pawn = legal.filter(x => x.piece === 'p' && x.to === a.sq);
                if (pawn.length) {
                    pawn.forEach(m => moves.push({ m, score: a.w * disambigBoost(m), fuzzy: fz, promotion: promo }));
                } else {
                    const toSqMoves = legal.filter(x => x.to === a.sq);
                    // Unambiguous non-E-set single target (e.g. "f3" when only g1->f3 can reach f3) executes immediately in fast mode
                    const clearSingleTarget = !fz && toSqMoves.length === 1 && !['b', 'c', 'd', 'e', 'g'].includes(a.sq[0]);
                    toSqMoves.forEach(m => moves.push({
                        m,
                        score: a.w * (clearSingleTarget ? 0.92 : 0.85) * disambigBoost(m),
                        fuzzy: !clearSingleTarget,
                        promotion: promo
                    }));
                }
            }
            // selecting one of our own pieces by its square
            const pc = App.chess.get(a.sq);
            if (pc && pc.color === turn && legal.some(x => x.from === a.sq)) {
                const okPiece = !p.piece || p.piece.some(x => x.v === pc.type);
                if (okPiece) selects.push({ sq: a.sq, piece: pc.type, score: a.w, fuzzy: fz });
            }
        }
    } else if (p.piece) {
        pieceOnly = p.piece[0];
    }

    // Direct SAN fallback: "nf3", "bc4", "o-o", "0-0", "exd5" (skip if single-square failed staged piece)
    const blockedByStaged = !p.piece && (staged.from || staged.piece) && sl.length === 1;
    if (!blockedByStaged && !moves.length && !selects.length && p.compact.length >= 2 &&
        /^([a-h]?[nbrqk]?x?[a-h][1-8](=[qrbn])?|[o0]-[o0](-[o0])?)$/.test(p.compact)) {
        const normSan = p.compact.replace(/0/g, 'o');
        const variants = [
            normSan.replace(/^([nbrqk])(?=[a-h]|x)/, m => m.toUpperCase()),
            normSan.replace(/^o-o(-o)?$/, s => s.toUpperCase()),
            normSan
        ];
        for (const v of variants) {
            try {
                const r = new Chess(App.chess.fen()).move(v, { sloppy: true });
                const m = r && legal.find(x => x.from === r.from && x.to === r.to);
                if (m) { moves.push({ m, score: 0.95, fuzzy: false, promotion: promo }); break; }
            } catch (e) { }
        }
    }
    return { moves, selects, pieceOnly };
}

function detectCommand(text) {
    if (VOICE.sleeping) {
        return matchCommand(text, ML_COMMANDS.startListening) ? 'startListening' : null;
    }
    // Promotion prompt must never be intercepted by modal close/cancel commands
    if (App.pendingPromotion) return null;

    const activeModal = document.querySelector('.modal-overlay.active');
    const modalId = activeModal ? activeModal.id : null;

    // Prioritize specific modal actions BEFORE generic close/startGame so "play black",
    // "easy", "review board", or "close" always route accurately.
    const order = [
        'reviewBoard', 'openNewGame', 'rematch', 'newGame', 'friendGame',
        'playWhite', 'playBlack', 'playRandom',
        'easy', 'medium', 'hard',
        'soundOn', 'soundOff', 'soundToggle',
        'voiceOn', 'voiceOff', 'voiceToggle',
        'coachOn', 'coachOff', 'coachToggle',
        'fastMode', 'confirmMode', 'speedToggle',
        'resetLearning',
        'menu', 'settings', 'history', 'help', 'flip',
        'castleKing', 'castleQueen', 'castle',
        'undo', 'resign', 'hint',
        'switchML', 'switchEN', 'switchAuto',
        'stopListening', 'startListening',
        'lastMoveInfo', 'turnInfo', 'boardStatus',
        'scrollDown', 'scrollUp', 'scrollContinue',
        'close', 'cancel', 'startGame'
    ];
    for (const n of order) {
        if (!matchCommand(text, ML_COMMANDS[n])) continue;
        // "startGame" only fires when a modal that can launch a game is active
        if (n === 'startGame' && !['modal-new-game', 'modal-friend-game', 'modal-menu', 'modal-game-over'].includes(modalId)) continue;
        // "castle d1" means Rook to d1, not castling, unless kingside/queenside is said
        if (n === 'castle' && !matchCommand(text, ML_COMMANDS.castleKing) && !matchCommand(text, ML_COMMANDS.castleQueen)) {
            const p = parseMoveSpeech(text);
            if (p.slots.length > 0) continue;
        }
        // "queen back to d1" contains coordinates -> execute the move instead of undo
        if (n === 'undo' && !matchCommand(text, ['പിൻവലിക്കുക', 'പിന്‍വലിക്കുക', 'പിൻവലി', 'പിന്‍വലി', 'അൺഡു', 'അണ്ടു', 'undo', 'take back'])) {
            const p = parseMoveSpeech(text);
            if (p.slots.length > 0) continue;
        }
        // Inside an open modal, "back" / "വേണ്ട" closes the modal cleanly
        if (modalId && n === 'cancel' && matchCommand(text, ['വേണ്ട', 'ബാക്ക്', 'back'])) return 'close';
        if (n === 'castleKing' || n === 'castleQueen') return 'castle';
        return n;
    }
    if (modalId && matchCommand(text, ['back', 'ബാക്ക്'])) return 'close';
    return null;
}

// Normalise Malayalam verb/noun endings so "തിരിക്കൂ" matches "തിരിക്കുക", "കേൾക്കൂ" matches "കേൾക്കുക",
// and "സെറ്റിംഗ്സിലേക്ക്" matches "സെറ്റിംഗ്സ്"
function normCmdToken(tok) {
    let t = normText(tok).trim();
    if (!HAS_ML.test(t)) return t;
    t = t.replace(SUFFIX_RE, '');
    t = t.replace(/(ക്കുക|ക്കൂ|ക്കു|ുക|ൂ|ു|്)$/, '');
    t = t.replace(/്$/, '');
    return t;
}

function matchCommand(text, commands) {
    if (!commands || !commands.length) return false;
    const rawTokens = normText(text).replace(/[,.;:!?()\[\]"'“”‘’_/\\]+/g, ' ').split(/\s+/).filter(Boolean);
    const t = ' ' + rawTokens.join(' ') + ' ';
    const normTokens = rawTokens.map(normCmdToken);
    const normT = ' ' + normTokens.join(' ') + ' ';
    const squeezed = rawTokens.join('');
    return commands.some(cmd => {
        const c = normText(cmd).trim();
        if (!c) return false;
        if (/^[a-z0-9\- ]+$/.test(c)) return t.includes(' ' + c + ' ');
        // Short Malayalam words (including 5-char 'വേണ്ട') must match whole words so
        // 'ഒന്നോ', 'അല്ലെങ്കിൽ', 'വേണ്ടത്' never false-trigger.
        if (!c.includes(' ') && c.length <= 5) {
            const nc = normCmdToken(c);
            return t.includes(' ' + c + ' ') || (nc.length >= 3 && normT.includes(' ' + nc + ' '));
        }
        if (c.includes(' ')) {
            const ncPhrase = c.split(/\s+/).map(normCmdToken).join(' ');
            return t.includes(c) || normT.includes(ncPhrase) || squeezed.includes(c.replace(/ /g, ''));
        }
        const nc = normCmdToken(c);
        return t.includes(c) || (nc.length >= 3 && normT.includes(' ' + nc + ' ')) || (nc.length >= 4 && normT.includes(nc)) || squeezed.includes(c);
    });
}

// Pure function: no side effects, safe to call on every interim result.
function interpretUtterance(alts) {
    if (!alts.length) return { kind: 'none' };

    if (VOICE.sleeping) {
        for (const a of alts) {
            if (matchCommand(a.text, ML_COMMANDS.startListening)) {
                return { kind: 'command', name: 'startListening', text: a.text };
            }
        }
        return { kind: 'sleep-ignore' };
    }

    // Promotion prompt: only a piece name makes sense
    if (App.pendingPromotion) {
        for (const a of alts) {
            for (const t of tokenizeSpeech(a.text)) {
                const pc = pieceCands(t);
                if (pc && 'qrbn'.includes(pc[0].v)) return { kind: 'promotion', piece: pc[0].v };
            }
        }
        return { kind: 'promotion', piece: null };
    }

    // Confirmation pending ("e2 → e4 ?  say ശരി / വേണ്ട")
    const cf = VOICE.confirm;
    if (cf && Date.now() < cf.until) {
        for (const a of alts) {
            if (matchCommand(a.text, YES_WORDS)) return { kind: 'confirm-yes' };
        }
        for (const a of alts) {
            if (matchCommand(a.text, ML_COMMANDS.cancel) || matchCommand(a.text, ['തെറ്റ്', 'തെറ്റാണ്', 'wrong'])) return { kind: 'confirm-no' };
        }
    }

    // Choice pending ("1 or 2?")
    const pc = VOICE.pendingChoice;
    if (pc && Date.now() < pc.until) {
        for (const a of alts) {
            const toks = tokenizeSpeech(a.text);
            const ranks = toks.map(t => rankCands(t)).filter(Boolean);
            const hasOther = toks.some(t => fileCands(t) || pieceCands(t));
            if (ranks.length && !hasOther) {
                const idx = parseInt(ranks[0][0].v, 10) - 1;
                if (pc.options[idx]) return { kind: 'move', ...pc.options[idx], certain: true, fromChoice: true, heard: pc.heard };
            }
        }
    }

    const staged = App.stagedMove || {};
    const legal = App.chess.moves({ verbose: true });

    const c0 = detectCommand(alts[0].text);
    if (c0) return { kind: 'command', name: c0, text: alts[0].text };

    const parses = alts.map((a, i) => ({
        w: altWeight(a, i),
        p: parseMoveSpeech(a.text),
        primary: i === 0,
        confidence: a.conf
    }));
    const agg = new Map(), sel = new Map();
    let pieceOnly = null;

    for (const { w, p, primary, confidence } of parses) {
        const g = genCandidates(p, legal, staged);
        for (const c of g.moves) {
            const key = c.m.from + c.m.to;
            let s = c.score * w;
            if (pc && Date.now() < pc.until && pc.options.some(o => o.from + o.to === key)) s *= 1.3;
            const e = agg.get(key);
            if (!e) agg.set(key, {
                from: c.m.from, to: c.m.to, piece: c.m.piece, promotion: c.promotion,
                score: s, support: 1,
                fuzzy: c.fuzzy, primary, primaryFuzzy: primary ? c.fuzzy : true,
                confidence: primary ? confidence : 0
            });
            else {
                e.score = Math.max(e.score, s);
                e.support++;
                e.fuzzy = e.fuzzy && c.fuzzy;
                if (c.promotion && !e.promotion) e.promotion = c.promotion;
                if (primary) {
                    e.primary = true;
                    e.primaryFuzzy = c.fuzzy;
                    e.confidence = confidence;
                }
            }
        }
        for (const s of g.selects) {
            const e = sel.get(s.sq);
            const sc = s.score * w;
            if (!e || sc > e.score) sel.set(s.sq, { sq: s.sq, piece: s.piece, score: sc, primary: e ? e.primary || primary : primary });
        }
        if (g.pieceOnly && (!pieceOnly || g.pieceOnly.w > pieceOnly.w)) pieceOnly = g.pieceOnly;
    }

    const list = [...agg.values()]
        .map(e => ({ ...e, score: e.score + 0.08 * (e.support - 1) }))
        .sort((a, b) => b.score - a.score);
    const bestSel = [...sel.values()].sort((a, b) => b.score - a.score)[0];

    // A literal "select my piece on this square" beats a non-primary guess or weak fuzzy move
    if (bestSel && bestSel.score >= 0.9 && (!list.length || list[0].score < 0.7 || (bestSel.primary && !list[0].primary && list[0].score < 0.85))) {
        return { kind: 'select', sq: bestSel.sq, piece: bestSel.piece };
    }

    if (list.length && list[0].score >= 0.22) {
        const best = list[0], second = list[1];
        // Two literal readings: trust the recogniser's own ranking/confidence.
        // Anything involving a sound-alike guess needs a clearer lead.
        const need = (best.fuzzy || (second && second.fuzzy)) ? 1.35 : 1.05;
        if (!second || best.score >= second.score * need) {
            // Note: ml-IN frequently returns confidence === 0 for valid utterances;
            // only treat an explicit low positive confidence (< 0.45) as uncertain.
            const confOk = best.confidence === 0 || best.confidence >= 0.45;
            return {
                kind: 'move',
                ...best,
                certain: !best.fuzzy && confOk && best.score >= 0.65,
                single: parses[0].p.slots.length === 1 && !parses[0].p.piece,
                hasPiece: !!parses[0].p.piece
            };
        }
        return { kind: 'choose', options: list.filter(e => e.score >= best.score * 0.5).slice(0, 3) };
    }
    if (bestSel) return { kind: 'select', sq: bestSel.sq, piece: bestSel.piece };
    if (pieceOnly) return { kind: 'piece', piece: pieceOnly.v };

    // Commands heard in lower-ranked alternatives
    for (let i = 1; i < alts.length; i++) {
        const c = detectCommand(alts[i].text);
        if (c) return { kind: 'command', name: c, text: alts[i].text };
    }

    // Clear-but-illegal move (reported explicitly, not as "not understood")
    const p0 = parses[0].p;
    if (p0.slots.length >= 2) return { kind: 'illegal', from: p0.slots[0][0].sq, to: p0.slots[1][0].sq };
    if (p0.slots.length === 1) return {
        kind: 'illegal',
        from: staged.from || undefined,
        to: p0.slots[0][0].sq,
        piece: staged.piece || (p0.piece ? p0.piece[0].v : null)
    };
    return { kind: 'none' };
}

// ---------- 8.3 acting on a decision ----------
function playerCanMove(silent = false) {
    if (App.isBotThinking) {
        if (!silent) showToast('ദയവായി കാത്തിരിക്കുക — Please wait', 'info');
        return false;
    }
    if (App.gameMode === 'bot' && App.chess.turn() !== App.playerColor) {
        if (!silent) showToast('ബോട്ടിന്റെ ഊഴം — Bot\'s turn', 'info');
        return false;
    }
    return true;
}

function describeOption(o) {
    return `${PIECE_NAMES_EN[o.piece] || ''} ${o.from}→${o.to}`.trim();
}

function showChoice(options, heard = '') {
    VOICE.confirm = null;
    VOICE.pendingChoice = { options, heard, until: Date.now() + 9000 };
    clearHighlights();
    options.forEach(o => {
        const f = document.getElementById('sq-' + o.from), t = document.getElementById('sq-' + o.to);
        if (f) f.classList.add('candidate-piece');
        if (t) t.classList.add('legal-move');
    });
    const txt = options.map((o, i) => `${i + 1}) ${describeOption(o)}`).join('   ');
    setCommandText(`🔀 ഏത്? Which one? ${txt} — "ഒന്ന് / രണ്ട്" (1 / 2)`);
    playSelectionSound();
}

function isRecentTTSEcho(heard, out) {
    const recent = TTS.speaking || (TTS.endedAt && Date.now() - TTS.endedAt < 220);
    if (!recent) return false;
    if (out.kind === 'none' || out.kind === 'illegal') return true;
    if (out.kind !== 'move' && TTS.lastNorm) {
        const nh = normText(heard).trim();
        if (nh && TTS.lastNorm.includes(nh)) return true;
    }
    return false;
}

function applyOutcome(out, alts, isFinal) {
    if (!isFinal) return;
    if (out.kind === 'sleep-ignore') return;
    const heard = alts[0].text;

    if (isRecentTTSEcho(heard, out)) return;

    // Valid commands & moves cleanly barge in over active intro or prompt speech
    skipIntroductionIfPlaying();
    if (TTS.speaking) {
        try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { }
        TTS.speaking = false;
        TTS.endedAt = Date.now();
    }

    switch (out.kind) {
        case 'command':
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            if (VOICE.lastCommand === out.name && Date.now() - VOICE.lastCommandAt < 450) return;
            VOICE.lastCommand = out.name;
            VOICE.lastCommandAt = Date.now();
            markDone(heard);
            dispatchCommand(out.name, out.text);
            return;

        case 'promotion': {
            if (!out.piece) {
                speakML('ഏത് കരുവാക്കണം? മന്ത്രി, തേര്, ആന, അല്ലെങ്കിൽ കുതിര?', 'Choose Queen, Rook, Bishop, or Knight');
                setCommandText('♛ Promote to: Queen / Rook / Bishop / Knight — മന്ത്രി / തേര് / ആന / കുതിര');
                return;
            }
            const pp = App.pendingPromotion;
            closeModal('modal-promotion');
            App.pendingPromotion = null;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            markDone(heard);
            tryMove(pp.from, pp.to, out.piece);
            return;
        }

        case 'move': {
            if (!playerCanMove()) return;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            // Reject very weak fuzzy guesses (e.g. "a1 c1" misread as "rook h1 -> g1") instead of
            // popping up annoying confirmation dialogs that slow down play or cause blundered games.
            if (out.fuzzy && out.score < 0.45 && !out.fromChoice) {
                resetStagedMove(); VOICE.confirm = null; VOICE.pendingChoice = null;
                if (App.soundEnabled) playErrorSound();
                setCommandText(`❌ തെറ്റായ നീക്കം / Illegal: “${heard}” — വീണ്ടും പറയൂ`);
                return;
            }
            const mustConfirm = App.confirmMode === 'always' || !out.certain;
            if (mustConfirm && !out.fromChoice) {
                VOICE.pendingChoice = null;
                VOICE.confirm = { from: out.from, to: out.to, piece: out.piece, promotion: out.promotion, heard, until: Date.now() + 7000 };
                clearHighlights();
                const f = document.getElementById('sq-' + out.from), t = document.getElementById('sq-' + out.to);
                if (f) f.classList.add('staged-from');
                if (t) t.classList.add('staged-to');
                document.getElementById('command-banner')?.classList.add('confirming');
                setCommandText(`🤔 ${describeOption(out)} ? — "ശരി" (yes) / "വേണ്ട" (no)`);
                speakML(`${PIECE_NAMES_ML[out.piece]} ${out.to}?`,
                    `${PIECE_NAMES_EN[out.piece]} ${out.to}? Yes or no.`);
                playSelectionSound();
                return;
            }
            VOICE.pendingChoice = null;
            VOICE.confirm = null;
            markDone(heard);
            if (out.fromChoice) learnFrom(out.heard, out.from, out.to, false);
            tryMove(out.from, out.to, out.promotion);
            return;
        }

        case 'confirm-yes': {
            const c = VOICE.confirm;
            VOICE.confirm = null;
            if (!c) return;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            markDone(heard);
            learnFrom(c.heard, c.from, c.to, false);
            tryMove(c.from, c.to, c.promotion);
            return;
        }

        case 'confirm-no':
            clearConfirm();
            resetStagedMove();
            setCommandText('❌ റദ്ദാക്കി — Cancelled. Say your move again.');
            return;

        case 'choose':
            if (!playerCanMove()) return;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            showChoice(out.options, heard);
            speakML('ഏതാണ്? ഒന്നോ രണ്ടോ പറയൂ', 'Which one? Say one or two.');
            return;

        case 'select': {
            if (!playerCanMove()) return;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            highlightLegalMoves(out.sq);
            App.stagedMove = { piece: out.piece, from: out.sq, to: null, awaitingConfirmation: false, moveObj: null };
            setCommandText(`📍 ${PIECE_NAMES_EN[out.piece]} (${out.sq}) selected. Say target square.`);
            speakML(`${out.sq}. എവിടേക്ക്?`, `${out.sq}. Target?`);
            playSelectionSound();
            return;
        }

        case 'piece': {
            if (!playerCanMove()) return;
            VOICE.failStreak = 0;
            VOICE.mlScriptMissStreak = 0;
            const legal = App.chess.moves({ verbose: true }).filter(m => m.piece === out.piece);
            const froms = [...new Set(legal.map(m => m.from))];
            const nameEN = PIECE_NAMES_EN[out.piece];
            if (!froms.length) {
                setCommandText(`❌ No legal moves for ${nameEN}`);
                return;
            }
            if (froms.length === 1) {
                highlightLegalMoves(froms[0]);
                App.stagedMove = { piece: out.piece, from: froms[0], to: null, awaitingConfirmation: false, moveObj: null };
                setCommandText(`📍 ${nameEN} (${froms[0]}) selected. Say target square.`);
                speakML(`${PIECE_NAMES_ML[out.piece]} ${froms[0]}. ലക്ഷ്യ കളം പറയൂ.`, `${nameEN} at ${froms[0]}. Target square.`);
            } else {
                clearHighlights();
                froms.forEach(sq => { const el = document.getElementById('sq-' + sq); if (el) el.classList.add('candidate-piece'); });
                App.stagedMove = { piece: out.piece, from: null, to: null, awaitingConfirmation: false, moveObj: null };
                setCommandText(`♟️ ${nameEN} selected. Say source (${froms.join(', ')}) or destination square.`);
                speakML(`ഏത് ${PIECE_NAMES_ML[out.piece]}? കളം പറയൂ.`, `Which ${nameEN.toLowerCase()}? Say square.`);
            }
            playSelectionSound();
            return;
        }

        case 'illegal':
            if (!isFinal || !playerCanMove()) return;
            resetStagedMove(); VOICE.confirm = null; VOICE.pendingChoice = null;
            if (App.soundEnabled) playErrorSound();
            setCommandText(out.from
                ? `❌ തെറ്റായ നീക്കം: ${out.from} → ${out.to} സാധ്യമല്ല (Illegal Move)`
                : `❌ ${out.to} ലേക്ക് നീക്കം സാധ്യമല്ല (Illegal)`);
            return;

        default:
            if (!isFinal) return;
            noteMiss(heard);
    }
}

function markDone(text) {
    VOICE.lastKey = normText(text);
    VOICE.lastAt = Date.now();
}

function noteMiss(heard) {
    setCommandText(`❓ കേട്ടത്: “${heard}” — വീണ്ടും പറയൂ. Try: "e2 e4" / "കുതിര f3"`);
    if (!VOICE.auto) return;

    // Protect Malayalam speakers from switching away on occasional Malayalam misses,
    // while still allowing switch if ml-IN fails 4 times consecutively (e.g. English speech garbled into ML script).
    if (VOICE.lang === 'ml-IN' && HAS_ML.test(heard)) {
        VOICE.failStreak = 0;
        VOICE.mlScriptMissStreak = (VOICE.mlScriptMissStreak || 0) + 1;
        if (VOICE.mlScriptMissStreak < 4) return;
    } else {
        VOICE.mlScriptMissStreak = 0;
        VOICE.failStreak++;
    }

    const threshold = VOICE.lang === 'ml-IN' ? 3 : 2;
    if (VOICE.failStreak >= threshold || VOICE.mlScriptMissStreak >= 4) {
        VOICE.failStreak = 0;
        VOICE.mlScriptMissStreak = 0;
        const nextLang = VOICE.lang === 'ml-IN' ? 'en-IN' : 'ml-IN';
        if (!VOICE.unsupportedLangs.has(nextLang)) {
            VOICE.lang = nextLang;
            if (App.isListening) scheduleRecognizerRestart(150);
            updateMicUI(App.isListening);
            showToast(nextLang === 'en-IN' ? '🌐 Switched to English (en-IN)' : '🌐 മലയാളത്തിലേക്ക് മാറി (ml-IN)', 'info');
        }
    }
}

// ---------- optional unified bilingual ML+EN backend hook (zero language switching) ----------
// When a local unified ASR server (voice_model/server.py) is reachable, it streams
// Malayalam + English + code-switched transcripts directly into interpretUtterance().
const UNIFIED_ASR = {
    ws: null,
    connected: false,
    url: (typeof window !== 'undefined' && window.UNIFIED_ASR_URL) ||
         localStorage.getItem('chess_unified_asr_url') || '',
    connect(customUrl) {
        const target = customUrl || this.url;
        if (!target || typeof WebSocket === 'undefined') return false;
        this.disconnect();
        this.url = target;
        try { localStorage.setItem('chess_unified_asr_url', target); } catch (e) { }
        try {
            const ws = new WebSocket(target);
            this.ws = ws;
            ws.onopen = () => {
                this.connected = true;
                stopRecognitionSessions(); // single unified engine replaces Web Speech API switching
                App.isListening = true;
                App.recognitionRunning = true;
                this.startMicCapture();
                updateMicUI(true);
                showToast('🧠 Unified ML+EN Voice Active (No Switching)', 'success');
            };
            ws.onmessage = ev => {
                try {
                    const msg = JSON.parse(ev.data);
                    const text = (msg.text || '').trim();
                    if (!text) return;
                    const alts = Array.isArray(msg.alts) && msg.alts.length
                        ? msg.alts.map(a => ({ text: String(a.text || '').trim(), conf: a.conf || 0.9 })).filter(a => a.text)
                        : [{ text, conf: msg.conf || 0.92 }];
                    const isFinal = msg.isFinal !== false;
                    const out = interpretUtterance(alts);
                    if (out.kind === 'sleep-ignore') return;
                    if (!isFinal) {
                        if (!VOICE.sleeping) setCommandText('🎤 ' + alts[0].text, true);
                        return;
                    }
                    VOICE.lastResultAt = Date.now();
                    setCommandText('🎤 "' + alts[0].text + '"');
                    diagLog(alts, out, true, 'unified');
                    applyOutcome(out, alts, true);
                } catch (e) { }
            };
            ws.onclose = () => {
                const wasConnected = this.connected;
                this.connected = false;
                this.ws = null;
                this.stopMicCapture();
                if (wasConnected && App.isListening) startRecognitionSessions();
                updateMicUI(App.isListening);
            };
            ws.onerror = () => { this.connected = false; };
            return true;
        } catch (e) {
            return false;
        }
    },
    _micStream: null,
    _audioCtx: null,
    _proc: null,
    async startMicCapture() {
        if (this._micStream || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
            });
            this._micStream = stream;
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            this._audioCtx = ctx;
            const src = ctx.createMediaStreamSource(stream);
            const proc = ctx.createScriptProcessor(2048, 1, 1);
            this._proc = proc;

            const targetRate = 16000;
            const ratio = ctx.sampleRate / targetRate;
            const preRollMax = Math.round(targetRate * 0.18); // keep 180ms before speech starts
            const silenceLimitMs = 340;                        // fast end-of-command flush for speed chess
            const minSpeechSamples = Math.round(targetRate * 0.16);
            const maxUttSamples = Math.round(targetRate * 4.5);

            let preRoll = [];
            let buffer = [];
            let speaking = false;
            let silenceMs = 0;
            let noiseFloor = 0.006;

            const flush = () => {
                if (!this.ws || this.ws.readyState !== 1 || buffer.length < minSpeechSamples) {
                    buffer = [];
                    return;
                }
                const pcm = new Int16Array(buffer.length);
                for (let i = 0; i < buffer.length; i++) {
                    const s = Math.max(-1, Math.min(1, buffer[i]));
                    pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
                }
                try { this.ws.send(pcm.buffer); } catch (e) { }
                buffer = [];
            };

            proc.onaudioprocess = ev => {
                if (!this.connected || !App.isListening || TTS.speaking) return;
                const input = ev.inputBuffer.getChannelData(0);
                // Downsample to 16 kHz mono
                const outLen = Math.floor(input.length / ratio);
                const chunk = new Float32Array(outLen);
                let energy = 0;
                for (let i = 0; i < outLen; i++) {
                    const v = input[Math.floor(i * ratio)] || 0;
                    chunk[i] = v;
                    energy += v * v;
                }
                const rms = Math.sqrt(energy / Math.max(1, outLen));
                const chunkMs = (outLen / targetRate) * 1000;

                if (!speaking) {
                    noiseFloor = noiseFloor * 0.96 + rms * 0.04;
                    const thresh = Math.max(0.015, noiseFloor * 3.0);
                    preRoll.push(...chunk);
                    if (preRoll.length > preRollMax) preRoll = preRoll.slice(preRoll.length - preRollMax);
                    if (rms > thresh) {
                        speaking = true;
                        silenceMs = 0;
                        buffer = preRoll.slice();
                        preRoll = [];
                    }
                } else {
                    for (let i = 0; i < chunk.length; i++) buffer.push(chunk[i]);
                    const thresh = Math.max(0.012, noiseFloor * 2.3);
                    if (rms < thresh) silenceMs += chunkMs;
                    else silenceMs = 0;
                    if (silenceMs >= silenceLimitMs || buffer.length >= maxUttSamples) {
                        speaking = false;
                        silenceMs = 0;
                        flush();
                    }
                }
            };

            src.connect(proc);
            proc.connect(ctx.destination);
        } catch (e) {
            showToast('Microphone permission needed for Unified Voice.', 'warning');
        }
    },
    stopMicCapture() {
        try { if (this._proc) { this._proc.disconnect(); this._proc.onaudioprocess = null; } } catch (e) { }
        try { if (this._audioCtx) this._audioCtx.close(); } catch (e) { }
        try { if (this._micStream) this._micStream.getTracks().forEach(t => t.stop()); } catch (e) { }
        this._proc = null;
        this._audioCtx = null;
        this._micStream = null;
    },
    disconnect() {
        this.stopMicCapture();
        if (this.ws) {
            try { this.ws.close(); } catch (e) { }
            this.ws = null;
        }
        this.connected = false;
    }
};
if (typeof window !== 'undefined') window.UNIFIED_ASR = UNIFIED_ASR;

function defaultUnifiedWsUrl() {
    if (typeof location !== 'undefined' && /^https?:$/.test(location.protocol) && location.port === '8765') {
        return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws';
    }
    return 'ws://localhost:8765/ws';
}

function setRecognitionMode(lang) {
    if (lang === 'unified') {
        App.voiceLang = 'unified';
        try { localStorage.setItem('chess_voice_lang', 'unified'); } catch (e) { }
        document.querySelectorAll('#lang-selector .diff-option').forEach(b => {
            b.classList.toggle('selected', b.dataset.lang === 'unified');
        });
        const ok = UNIFIED_ASR.connect(UNIFIED_ASR.url || defaultUnifiedWsUrl());
        if (!ok) showToast('Start voice_model/server.py first for Unified mode', 'warning');
        updateMicUI(App.isListening);
        return;
    }
    if (UNIFIED_ASR.connected) UNIFIED_ASR.disconnect();
    if (lang === 'auto') {
        VOICE.auto = true;
        if (!VOICE.lang) VOICE.lang = 'ml-IN';
    } else {
        VOICE.auto = false;
        VOICE.lang = lang;
    }
    App.voiceLang = lang;
    try { localStorage.setItem('chess_voice_lang', lang); } catch (e) { }
    VOICE.failStreak = 0;
    VOICE.mlScriptMissStreak = 0;
    document.querySelectorAll('#lang-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', b.dataset.lang === lang);
    });
    if (App.isListening) scheduleRecognizerRestart(150);
    updateMicUI(App.isListening);
}

// ---------- 8.4 command dispatcher ----------
function startNewBotMatch(colorChoice = null) {
    let color = colorChoice;
    if (!color) {
        const colorBtn = document.querySelector('#color-selector .color-option.selected');
        color = colorBtn ? colorBtn.dataset.color : 'w';
    }
    if (color === 'random') color = Math.random() < 0.5 ? 'w' : 'b';

    App.playerColor = color;
    App.gameMode = 'bot';
    App.isBoardFlipped = (color === 'b');

    closeAllModals();
    initGame();
    updatePlayerCardsAndElo();
    startTimer();
    startListening();

    if (App.playerColor === 'b') {
        App.botTimer = setTimeout(() => botMove(), 60);
    }
    showToast(`⚔ New game vs Bot (${getBotElo()})! / കളി ആരംഭിച്ചു`, 'success');
    if (App.soundEnabled) {
        speakML(App.playerColor === 'w' ? 'പുതിയ കളി ആരംഭിച്ചു. നിങ്ങളുടെ ഊഴം.' : 'പുതിയ കളി ആരംഭിച്ചു. ബോട്ട് തുടങ്ങുന്നു.',
            App.playerColor === 'w' ? 'New game started. Your turn.' : 'New game started. Bot plays first.');
    }
}

function selectColorOption(color) {
    document.querySelectorAll('#color-selector .color-option').forEach(b => {
        b.classList.toggle('selected', b.dataset.color === color);
    });
    const ng = document.getElementById('modal-new-game');
    if (!ng || !ng.classList.contains('active')) {
        startNewBotMatch(color);
    } else {
        const label = color === 'w' ? 'White / വെള്ള' : color === 'b' ? 'Black / കറുപ്പ്' : 'Random';
        showToast(`Color: ${label}`, 'info');
        speakML(color === 'w' ? 'വെള്ള തിരഞ്ഞെടുത്തു' : color === 'b' ? 'കറുപ്പ് തിരഞ്ഞെടുത്തു' : 'റാൻഡം തിരഞ്ഞെടുത്തു', `Selected ${label}`);
    }
}

function announceBoardStatus(type) {
    if (type === 'lastMoveInfo') {
        const hist = App.chess.history({ verbose: true });
        if (!hist.length) {
            speakML('ഇതുവരെ നീക്കങ്ങൾ ഒന്നും നടന്നിട്ടില്ല.', 'No moves played yet.');
            setCommandText('ℹ️ ഇതുവരെ നീക്കങ്ങൾ ഇല്ല — No moves yet');
            return;
        }
        const last = hist[hist.length - 1];
        const msgML = describeMoveML(last);
        const msgEN = describeMoveEN(last);
        setCommandText(`ℹ️ അവസാന നീക്കം: ${msgML}`);
        speakML(`അവസാന നീക്കം: ${msgML}`, `Last move: ${msgEN}`);
        return;
    }
    if (type === 'turnInfo') {
        const isW = App.chess.turn() === 'w';
        const turnML = isW ? 'വെള്ളയുടെ ഊഴം' : 'കറുപ്പിന്റെ ഊഴം';
        const turnEN = isW ? "White's turn" : "Black's turn";
        setCommandText(`⚐ ${turnML} — ${turnEN}`);
        speakML(turnML, turnEN);
        return;
    }
    const legal = App.chess.moves();
    const isCheck = App.chess.in_check();
    const turnEN = App.chess.turn() === 'w' ? 'White' : 'Black';
    const sample = legal.slice(0, 6).join(', ');
    setCommandText(`📋 ${turnEN} turn${isCheck ? ' (CHECK!)' : ''} | ${legal.length} moves: ${sample}`);
    speakML(`${legal.length} നീക്കങ്ങൾ സാധ്യമാണ്.`, `${turnEN} to move. ${isCheck ? 'You are in check. ' : ''}${legal.length} legal moves available.`);
}

function scrollActiveModal(deltaY) {
    const activeOverlay = document.querySelector('.modal-overlay.active');
    const target = activeOverlay ? (activeOverlay.querySelector('.move-history') || activeOverlay.querySelector('.modal')) : null;
    if (target && typeof target.scrollBy === 'function') {
        target.scrollBy({ top: deltaY, behavior: 'smooth' });
    } else if (activeOverlay) {
        const modal = activeOverlay.querySelector('.modal');
        if (modal) modal.scrollTop += deltaY;
    }
}

function setSoundState(on) {
    App.soundEnabled = !!on;
    try { localStorage.setItem('chess_sound_enabled', App.soundEnabled ? 'on' : 'off'); } catch (e) { }
    document.querySelectorAll('#sound-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', (b.dataset.sound === 'on') === App.soundEnabled);
    });
    showToast(App.soundEnabled ? '🔊 Sound enabled / ശബ്ദം ഓൺ' : '🔇 Sound muted / ശബ്ദം ഓഫ്', 'info');
    if (App.soundEnabled) speakML('ശബ്ദം ഓൺ ചെയ്തു', 'Sound turned on');
}

function setVoicePromptsState(on) {
    App.ttsEnabled = !!on;
    try { localStorage.setItem('chess_tts_enabled', App.ttsEnabled ? 'on' : 'off'); } catch (e) { }
    document.querySelectorAll('#tts-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', (b.dataset.tts === 'on') === App.ttsEnabled);
    });
    if (!App.ttsEnabled) {
        try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { }
        TTS.speaking = false;
    }
    showToast(App.ttsEnabled ? '🗣️ Voice prompts ON' : '🤫 Voice prompts OFF (Sound FX kept)', 'info');
    if (App.ttsEnabled) speakML('വോയ്സ് പ്രോംപ്റ്റ് ഓൺ ചെയ്തു', 'Voice prompts enabled');
}

function setCoachState(on) {
    App.coachMode = !!on;
    try { localStorage.setItem('chess_coach_mode', App.coachMode ? 'on' : 'off'); } catch (e) { }
    document.querySelectorAll('#coach-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', (b.dataset.coach === 'on') === App.coachMode);
    });
    showToast(App.coachMode ? '🎓 Coach Mode ON' : '⚡ Coach Mode OFF', 'info');
    speakML(App.coachMode ? 'കോച്ച് മോഡ് ഓൺ' : 'കോച്ച് മോഡ് ഓഫ്', App.coachMode ? 'Coach mode on' : 'Coach mode off');
}

function setConfirmModeState(mode) {
    App.confirmMode = mode === 'always' ? 'always' : 'fast';
    try { localStorage.setItem('chess_confirm_mode', App.confirmMode); } catch (e) { }
    document.querySelectorAll('#confirm-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', b.dataset.confirm === App.confirmMode);
    });
    showToast(App.confirmMode === 'fast' ? '⚡ Instant Voice Moves ON' : '🛡️ Always Confirm Moves ON', 'info');
    speakML(App.confirmMode === 'fast' ? 'വേഗത മോഡ്' : 'കൺഫേം മോഡ്', App.confirmMode === 'fast' ? 'Instant move mode' : 'Confirmation mode');
}

function setBotDifficulty(depth) {
    App.botDepth = depth;
    try { localStorage.setItem('chess_bot_depth', String(depth)); } catch (e) { }
    syncDifficultyUI(depth);
    updatePlayerCardsAndElo();
    const elo = getBotElo(depth);
    const label = depth <= 2 ? `🟢 Easy (${elo})` : depth <= 3 ? `🟡 Medium (${elo})` : `🔴 Hard (${elo})`;
    showToast(label, 'info');
    speakML(depth <= 2 ? 'എളുപ്പം മോഡ്' : depth <= 3 ? 'ഇടത്തരം മോഡ്' : 'കഠിനം മോഡ്',
        `${depth <= 2 ? 'Easy' : depth <= 3 ? 'Medium' : 'Hard'} mode, Elo ${elo}.`);
}

function dispatchCommand(name, text = '') {
    if (text) setCommandText('🎤 "' + text + '"');
    switch (name) {
        case 'menu':
            closeAllModals(); openModal('modal-menu');
            showToast('☰ Menu opened / മെനു', 'info');
            speakML('മെനു തുറന്നു', 'Menu opened');
            return;
        case 'close':
            if (App.pendingPromotion) return;
            closeAllModals();
            speakML('അടച്ചു. കളി തുടരാം.', 'Closed.');
            setCommandText(READY_TEXT);
            return;
        case 'reviewBoard':
            closeModal('modal-game-over');
            setCommandText('📋 Reviewing board. Say "new game" to play again.');
            return;
        case 'openNewGame':
            closeAllModals(); openModal('modal-new-game');
            speakML('പുതിയ കളി. ബുദ്ധിമുട്ടും നിറവും തിരഞ്ഞെടുക്കൂ.', 'New game setup. Choose difficulty and color.');
            return;
        case 'cancel':
            resetStagedMove();
            selectedSquare = null;
            VOICE.pendingChoice = null;
            VOICE.confirm = null;
            setCommandText('❌ Selection cleared. Say piece or square.');
            showToast('Cleared / റദ്ദാക്കി', 'info');
            return;
        case 'help': handleHelp(); return;
        case 'undo': handleUndo(); return;
        case 'resign': handleResign(); return;
        case 'hint': showHintToUser(); return;
        case 'settings':
            closeAllModals(); openModal('modal-settings');
            showToast('⚙ Settings opened / സെറ്റിംഗ്സ്', 'info'); return;
        case 'history':
            closeAllModals(); openModal('modal-history');
            showToast('📜 Move history / നീക്കങ്ങൾ', 'info'); return;
        case 'flip':
            App.isBoardFlipped = !App.isBoardFlipped;
            renderBoard();
            if (selectedSquare) highlightLegalMoves(selectedSquare);
            showToast('🔄 Board flipped / ബോർഡ് തിരിച്ചു', 'info'); return;
        case 'castle': handleCastle(text); return;
        case 'switchML':
            setRecognitionMode('ml-IN');
            showToast('🇮🇳 Malayalam Voice Active (ml-IN)', 'info');
            speakML('മലയാളം തിരഞ്ഞെടുത്തു', 'Malayalam selected');
            return;
        case 'switchEN':
            setRecognitionMode('en-IN');
            showToast('🇬🇧 English Voice Active (en-IN)', 'info');
            speakML('ഇംഗ്ലീഷ് തിരഞ്ഞെടുത്തു', 'English selected');
            return;
        case 'switchAuto':
            setRecognitionMode('auto');
            showToast('🌐 Auto Voice Mode Active', 'info');
            speakML('ഓട്ടോ മോഡ് തിരഞ്ഞെടുത്തു', 'Auto mode selected');
            return;
        case 'rematch':
            startNewBotMatch(App.playerColor);
            return;
        case 'newGame':
            startNewBotMatch('w');
            return;
        case 'playWhite': selectColorOption('w'); return;
        case 'playBlack': selectColorOption('b'); return;
        case 'playRandom': selectColorOption('random'); return;
        case 'friendGame':
            App.gameMode = 'friend'; App.playerColor = 'w'; App.isBoardFlipped = false;
            closeAllModals(); initGame(); updatePlayerCardsAndElo(); startTimer(); startListening();
            showToast('👥 Friend game started!', 'success');
            speakML('സുഹൃത്തിനോടൊപ്പമുള്ള കളി ആരംഭിച്ചു. വെള്ളയുടെ ഊഴം.', 'Friend game started. White turn.');
            return;
        case 'easy': setBotDifficulty(2); return;
        case 'medium': setBotDifficulty(3); return;
        case 'hard': setBotDifficulty(4); return;
        case 'stopListening':
            VOICE.sleeping = true;
            updateMicUI(App.isListening);
            showToast('😴 Mic sleeping — Say "കേൾക്കുക" or "Listen" to wake up', 'info');
            setCommandText('😴 Mic paused — Say "കേൾക്കുക" or "Listen" to resume');
            speakML('മൈക്ക് വിശ്രമിക്കുന്നു. തുടരാൻ കേൾക്കുക എന്ന് പറയൂ.', 'Voice paused. Say listen to resume.');
            return;
        case 'startListening':
            VOICE.sleeping = false;
            if (!App.isListening) startListening();
            else updateMicUI(true);
            setCommandText(READY_TEXT);
            speakML('കേൾക്കുന്നു', 'Listening active');
            showToast('🎤 Microphone active / മൈക്ക് ഓൺ', 'info'); return;
        case 'soundOn': setSoundState(true); return;
        case 'soundOff': setSoundState(false); return;
        case 'soundToggle': setSoundState(!App.soundEnabled); return;
        case 'voiceOn': setVoicePromptsState(true); return;
        case 'voiceOff': setVoicePromptsState(false); return;
        case 'voiceToggle': setVoicePromptsState(!App.ttsEnabled); return;
        case 'coachOn': setCoachState(true); return;
        case 'coachOff': setCoachState(false); return;
        case 'coachToggle': setCoachState(!App.coachMode); return;
        case 'fastMode': setConfirmModeState('fast'); return;
        case 'confirmMode': setConfirmModeState('always'); return;
        case 'speedToggle': setConfirmModeState(App.confirmMode === 'fast' ? 'always' : 'fast'); return;
        case 'resetLearning': resetVoiceLearning(); return;
        case 'lastMoveInfo':
        case 'turnInfo':
        case 'boardStatus':
            announceBoardStatus(name);
            return;
        case 'scrollDown':
            VOICE.lastScrollDir = 1;
            scrollActiveModal(220);
            return;
        case 'scrollUp':
            VOICE.lastScrollDir = -1;
            scrollActiveModal(-220);
            return;
        case 'scrollContinue':
            scrollActiveModal((VOICE.lastScrollDir || 1) * 220);
            return;
        case 'startGame': {
            const ng = document.getElementById('modal-new-game'),
                  fg = document.getElementById('modal-friend-game'),
                  mm = document.getElementById('modal-menu'),
                  go = document.getElementById('modal-game-over');
            if (ng && ng.classList.contains('active')) document.getElementById('start-bot-game').click();
            else if (fg && fg.classList.contains('active')) document.getElementById('start-friend-game').click();
            else if (mm && mm.classList.contains('active')) { closeModal('modal-menu'); openModal('modal-new-game'); }
            else if (go && go.classList.contains('active')) { startNewBotMatch(App.playerColor); }
            return;
        }
    }
}

function syncDifficultyUI(depth) {
    document.querySelectorAll('#difficulty-selector .diff-option').forEach(b => {
        b.classList.toggle('selected', parseInt(b.dataset.depth, 10) === depth);
    });
}

function handleCastle(text) {
    const wantQ = matchCommand(text, ML_COMMANDS.castleQueen);
    const wantK = matchCommand(text, ML_COMMANDS.castleKing);
    if (!playerCanMove()) return;
    const legal = App.chess.moves({ verbose: true });
    const k = legal.find(m => m.flags.includes('k'));
    const q = legal.find(m => m.flags.includes('q'));
    let pick = wantQ ? q : wantK ? k : null;
    if (!pick && !wantQ && !wantK) {
        if (k && q) { showChoice([k, q], text); return; }
        pick = k || q;
    }
    if (pick) { tryMove(pick.from, pick.to); return; }
    showToast('കോട്ട കെട്ടാൻ സാധ്യമല്ല — Cannot castle', 'warning');
    setCommandText('❌ കോട്ട കെട്ടാൻ സാധ്യമല്ല (Cannot castle)');
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
}

// ---------- 8.5 recogniser lifecycle (single active session + interim fast-path) ----------
function collectAlts(res) {
    const out = [];
    for (let j = 0; j < res.length; j++) {
        const t = (res[j].transcript || '').trim();
        if (t && !out.some(o => o.text === t)) out.push({ text: t, conf: res[j].confidence || 0 });
    }
    return out;
}

// Android Chrome (continuous mode) occasionally re-sends earlier final text as a prefix.
// Only strip when previous final was a multi-word/long phrase said recently, so "e4" never breaks "e4 e5".
function stripAccumulated(alts, previousFinal = '', lastFinalAt = 0) {
    const prev = previousFinal;
    if (!prev || prev.length < 4 || Date.now() - lastFinalAt > 6000) return alts;
    return alts.map(a => {
        const low = a.text.toLowerCase();
        if (low.length > prev.length + 1 && low.startsWith(prev + ' ')) {
            const rest = a.text.slice(prev.length).trim();
            if (rest) return { text: rest, conf: a.conf, raw: a.text };
        }
        return { text: a.text, conf: a.conf, raw: a.text };
    });
}

function stripExecutedPrefix(alts, prefixNorm) {
    if (!prefixNorm) return alts;
    return alts.map(a => {
        const n = normText(a.text).trim();
        if (n === prefixNorm) return { text: '', conf: a.conf, raw: a.text, stripped: true };
        if (n.startsWith(prefixNorm + ' ')) {
            const rest = n.slice(prefixNorm.length).trim();
            return { text: rest, conf: a.conf, raw: a.text, stripped: true };
        }
        return { ...a, stripped: false };
    }).filter(a => a.text);
}

function restartRecognition() {
    VOICE.restartTimer = null;
    if (!App.isListening || VOICE.unsupportedAll) return;
    startRecognitionSessions();
}

function retireActiveSession() {
    const old = VOICE.activeSession;
    if (!old) return;
    old.retired = true;
    old.running = false;
    old.starting = false;
    clearTimeout(old.restartTimer);
    VOICE.retiringSession = old;
    VOICE.activeSession = null;
    App.recognitionRunning = false;
    try { old.recognition.onresult = null; } catch (e) { }
    try {
        if (typeof old.recognition.abort === 'function') old.recognition.abort();
        else old.recognition.stop();
    } catch (e) {
        if (VOICE.retiringSession === old) VOICE.retiringSession = null;
    }
}

function scheduleRecognizerRestart(delayMs = 150) {
    clearTimeout(VOICE.restartTimer);
    clearTimeout(VOICE.switchTimer);
    retireActiveSession();
    const waitStarted = Date.now();
    const attemptStart = () => {
        VOICE.switchTimer = null;
        if (!App.isListening || VOICE.unsupportedAll) return;
        // Wait briefly for the retired session's onend to release the mic (up to 320ms max)
        if (VOICE.retiringSession && Date.now() - waitStarted < 320) {
            VOICE.switchTimer = setTimeout(attemptStart, 40);
            return;
        }
        VOICE.retiringSession = null;
        startRecognitionSessions();
    };
    VOICE.switchTimer = setTimeout(attemptStart, delayMs);
}

const FAST_COMMANDS = new Set([
    'menu', 'settings', 'history', 'help', 'flip', 'undo', 'cancel', 'close',
    'hint', 'castle', 'startListening', 'stopListening', 'reviewBoard', 'openNewGame',
    'scrollDown', 'scrollUp', 'scrollContinue', 'soundOn', 'soundOff', 'fastMode', 'confirmMode',
    'easy', 'medium', 'hard', 'playWhite', 'playBlack'
]);

function scheduleInterimFastPath(session, idx, alts, language) {
    if (VOICE.sleeping) return;
    const out = interpretUtterance(alts);
    const staged = App.stagedMove || {};
    let delay = 0;

    if (out.kind === 'confirm-yes' || out.kind === 'confirm-no' || (out.kind === 'promotion' && out.piece)) {
        delay = 75;
    } else if (out.kind === 'command' && FAST_COMMANDS.has(out.name)) {
        delay = 95;
    } else if (out.kind === 'move' && out.certain && App.confirmMode === 'fast') {
        if (!playerCanMove(true)) return;
        if (!out.single || staged.from) {
            delay = staged.from ? 95 : 85;
        } else if (App.chess && !App.chess.get(out.to)) {
            delay = 160;
        }
    }

    if (!delay) {
        clearTimeout(VOICE.stableTimer);
        VOICE.stableKey = '';
        return;
    }

    const key = idx + ':' + normText(alts[0].text);
    if (VOICE.stableKey === key) return;
    clearTimeout(VOICE.stableTimer);
    VOICE.stableKey = key;

    VOICE.stableTimer = setTimeout(() => {
        VOICE.stableKey = '';
        if (session.retired || session.handled.has(idx) || session.interimDone.has(idx)) return;
        const fresh = interpretUtterance(alts);
        const stillValid =
            fresh.kind === 'confirm-yes' || fresh.kind === 'confirm-no' ||
            (fresh.kind === 'promotion' && fresh.piece) ||
            (fresh.kind === 'command' && FAST_COMMANDS.has(fresh.name)) ||
            (fresh.kind === 'move' && fresh.certain && App.confirmMode === 'fast' && playerCanMove(true));
        if (!stillValid) return;

        const normHeard = normText(alts[0].text).trim();
        const moveKey = fresh.kind === 'move' ? (fresh.from + fresh.to) : fresh.kind === 'command' ? fresh.name : '';
        session.interimDone.set(idx, { norm: normHeard, moveKey, kind: fresh.kind, wordCount: normHeard.split(/\s+/).filter(Boolean).length });
        console.debug('[voice:' + language + '] interim-fast', alts, fresh);
        diagLog(alts, fresh, false, language);
        applyOutcome(fresh, alts, true);
    }, delay);
}

function handleRecognitionResult(session, event) {
    if (session.retired) return;
    const language = session.language;
    if (language !== VOICE.lang) return;
    VOICE.restartDelay = 80;
    VOICE.lastResultAt = Date.now();

    for (let i = event.resultIndex; i < event.results.length; i++) {
        if (session.handled.has(i)) continue;
        const res = event.results[i];
        let alts = stripAccumulated(collectAlts(res), session.prevFinal, session.lastFinalAt);
        if (!alts.length) continue;
        DIAG.counts.result++;

        if (res.isFinal) {
            clearTimeout(VOICE.stableTimer);
            VOICE.stableKey = '';
            session.handled.add(i);
            session.prevFinal = (alts[0].raw || alts[0].text).toLowerCase();

            // If interim fast-path already executed this index, suppress re-scored repeats
            // while executing any genuinely appended trailing command/move.
            const doneInfo = session.interimDone.get(i);
            if (doneInfo) {
                const rawWords = normText(alts[0].text).trim().split(/\s+/).filter(Boolean).length;
                const stripped = stripExecutedPrefix(alts, doneInfo.norm);
                if (!stripped.length) continue;
                const didStrip = stripped.some(a => a.stripped);
                alts = stripped;
                if (!didStrip) {
                    // Re-scored text (e.g. "ഇ 2 ഇ 4" -> "ഇ രണ്ട് ഇ നാല്"): ignore unless clearly extended
                    if (rawWords <= doneInfo.wordCount + 1) continue;
                    const reOut = interpretUtterance(alts);
                    const sameMove = (reOut.kind === 'move' || reOut.kind === 'illegal') &&
                        doneInfo.moveKey && (reOut.from + reOut.to === doneInfo.moveKey || !reOut.from);
                    if (sameMove || reOut.kind === 'none') continue;
                }
            }

            const finalKey = normText(alts[0].text).trim();
            if (finalKey === VOICE.lastKey && Date.now() - VOICE.lastAt < 400) { restoreBanner(); continue; }
            if (session.lastFinalKey === finalKey && Date.now() - session.lastFinalAt < 400) continue;
            session.lastFinalKey = finalKey;
            session.lastFinalAt = Date.now();

            const out = interpretUtterance(alts);
            if (out.kind === 'sleep-ignore') continue;
            setCommandText('🎤 "' + alts[0].text + '"');
            console.debug('[voice:' + language + '] final', alts, out);
            diagLog(alts, out, true, language);
            applyOutcome(out, alts, true);
        } else {
            const doneInfo = session.interimDone.get(i);
            const previewAlts = doneInfo ? stripExecutedPrefix(alts, doneInfo.norm) : alts;
            if (!previewAlts.length) continue;
            if (!VOICE.sleeping) setCommandText('🎤 ' + previewAlts[0].text, true);
            if (!doneInfo && i === event.results.length - 1) scheduleInterimFastPath(session, i, previewAlts, language);
        }
    }
}

function buildFreshSession(language) {
    const SpeechRecognition = VOICE.SpeechRecognitionCtor || window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    const session = {
        recognition, language,
        handled: new Set(),
        interimDone: new Map(),
        prevFinal: '',
        starting: false,
        startedAt: 0,
        running: false,
        failed: false,
        retired: false,
        unsupported: false,
        lastFinalKey: '',
        lastFinalAt: 0,
        restartTimer: null
    };
    recognition.lang = language;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 5;
    recognition.onaudiostart = () => { DIAG.counts.audio++; };
    recognition.onsoundstart = () => { DIAG.counts.sound++; };
    recognition.onspeechstart = () => { DIAG.counts.speech++; };
    recognition.onnomatch = () => { DIAG.counts.nomatch++; };
    recognition.onstart = () => {
        if (session.retired) {
            try { recognition.stop(); } catch (e) { }
            return;
        }
        DIAG.counts.start++;
        session.prevFinal = '';
        session.handled.clear();
        session.interimDone.clear();
        session.starting = false;
        session.running = true;
        session.failed = false;
        App.recognitionRunning = true;
        updateMicUI(true);
    };
    recognition.onend = () => {
        DIAG.counts.end++;
        session.starting = false;
        session.running = false;
        clearTimeout(VOICE.stableTimer);
        VOICE.stableKey = '';
        if (VOICE.retiringSession === session) {
            VOICE.retiringSession = null;
        }
        if (VOICE.activeSession === session) {
            VOICE.activeSession = null;
            App.recognitionRunning = false;
        }
        if (session.retired) return;
        if (!App.isListening) { updateMicUI(false); return; }
        if (VOICE.unsupportedAll) { App.isListening = false; updateMicUI(false); return; }
        recoverRecognitionIfNeeded();
        clearTimeout(VOICE.restartTimer);
        VOICE.restartTimer = setTimeout(restartRecognition, VOICE.restartDelay);
    };
    recognition.onerror = event => {
        if (session.retired) return;
        console.warn('Speech error (' + language + '):', event.error);
        if (event.error !== 'no-speech' && event.error !== 'aborted') {
            DIAG.err = language + ': ' + event.error + ' @ ' + new Date().toLocaleTimeString();
            if (event.error !== 'language-not-supported') showToast('🎙 Speech error: ' + event.error, 'warning');
        }
        if (event.error === 'language-not-supported') {
            session.unsupported = true;
            session.failed = true;
            VOICE.unsupportedLangs.add(language);
            const altLang = language === 'ml-IN' ? 'en-IN' : 'ml-IN';
            if (VOICE.unsupportedLangs.has(altLang)) {
                VOICE.unsupportedAll = true;
                showToast('Neither Malayalam nor English speech recognition is supported by this browser.', 'error');
                App.isListening = false;
                updateMicUI(false);
            } else if (VOICE.auto) {
                VOICE.lang = altLang;
                showToast('Switched voice recognition to ' + altLang, 'info');
            }
        } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            session.failed = true;
            session.starting = false;
            session.running = false;
            App.recognitionRunning = false;
            showToast('Microphone permission needed — tap the microphone icon once to allow.', 'error');
            setCommandText('🎙️ Tap the mic icon once to enable voice control');
            App.isListening = false;
            updateMicUI(false);
        } else if (event.error === 'network' || event.error === 'audio-capture' || event.error === 'aborted') {
            session.failed = true;
            VOICE.restartDelay = event.error === 'aborted' ? 200 : 1200;
            if (event.error !== 'aborted' && Date.now() - VOICE.lastNetToast > 10000) {
                VOICE.lastNetToast = Date.now();
                showToast(event.error === 'network' ? 'Speech service needs internet — reconnecting…' : 'Microphone busy — reconnecting…', 'warning');
            }
        }
    };
    recognition.onresult = event => handleRecognitionResult(session, event);
    App.recognitions[language] = session;
    return session;
}

function initVoice() {
    applyLearned();
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        showToast('Speech recognition not supported. Use Chrome.', 'error');
        document.getElementById('mic-status').textContent = 'Not supported';
        return;
    }
    VOICE.SpeechRecognitionCtor = SpeechRecognition;
    VOICE.unsupportedLangs = new Set();
    VOICE.unsupportedAll = false;

    const savedLang = App.voiceLang || 'auto';
    if (savedLang === 'auto') {
        VOICE.auto = true;
        VOICE.lang = 'ml-IN';
    } else {
        VOICE.auto = false;
        VOICE.lang = savedLang;
    }
    App.recognitions = {};
    App.recognition = null;
    App.recognitionRunning = false;
    VOICE.activeSession = null;
    VOICE.retiringSession = null;

    // Liveness watchdog: guarantees mic never silently dies after browser timeouts or errors
    clearInterval(VOICE.watchdogTimer);
    VOICE.watchdogTimer = setInterval(() => {
        if (!App.isListening || VOICE.unsupportedAll) return;
        const s = VOICE.activeSession;
        if (!s || (!s.running && !s.starting && !VOICE.restartTimer && !VOICE.switchTimer)) {
            startRecognitionSessions();
        } else if (s && s.starting && Date.now() - s.startedAt > 4000) {
            scheduleRecognizerRestart(150);
        }
    }, 1500);

    if (typeof window.addEventListener === 'function') {
        window.addEventListener('online', () => {
            if (App.isListening && !VOICE.unsupportedAll) {
                VOICE.restartDelay = 80;
                showToast('🌐 Internet back — reconnecting voice…', 'info');
                scheduleRecognizerRestart(100);
            }
        });
    }

    document.getElementById('mic-button').addEventListener('click', () => {
        if (skipIntroductionIfPlaying()) return;
        if (VOICE.sleeping) {
            VOICE.sleeping = false;
            updateMicUI(App.isListening);
            setCommandText(READY_TEXT);
            return;
        }
        toggleListening();
    });

    const langChip = document.getElementById('mic-lang-chip');
    if (langChip) {
        langChip.addEventListener('click', () => {
            const next = App.voiceLang === 'auto' ? 'ml-IN' : App.voiceLang === 'ml-IN' ? 'en-IN' : 'auto';
            setRecognitionMode(next);
            showToast(
                next === 'auto' ? '🌐 Voice: Auto (ML + EN)' :
                next === 'ml-IN' ? '🇮🇳 Voice: Malayalam Only' : '🇬🇧 Voice: English Only',
                'info'
            );
        });
    }
    // Auto-connect to unified local GPU ASR server when served on port 8765 or configured
    if (App.voiceLang === 'unified' || (typeof location !== 'undefined' && location.port === '8765')) {
        UNIFIED_ASR.connect(UNIFIED_ASR.url || defaultUnifiedWsUrl());
    } else if (UNIFIED_ASR.url) {
        UNIFIED_ASR.connect(UNIFIED_ASR.url);
    }
    updateMicUI(false);
}

function startRecognitionSessions() {
    if (UNIFIED_ASR.connected) return;
    if (VOICE.unsupportedAll) return;
    if (VOICE.retiringSession) {
        scheduleRecognizerRestart(120);
        return;
    }
    let activeLang = VOICE.lang || 'ml-IN';
    if (VOICE.unsupportedLangs.has(activeLang) && VOICE.auto) {
        const alt = activeLang === 'ml-IN' ? 'en-IN' : 'ml-IN';
        if (!VOICE.unsupportedLangs.has(alt)) {
            activeLang = alt;
            VOICE.lang = alt;
        }
    }
    if (VOICE.unsupportedLangs.has(activeLang)) return;

    const current = VOICE.activeSession;
    if (current && !current.retired && current.language === activeLang && (current.running || current.starting)) {
        return;
    }
    if (current) {
        scheduleRecognizerRestart(150);
        return;
    }

    const session = buildFreshSession(activeLang);
    VOICE.activeSession = session;
    App.recognition = session.recognition;
    session.starting = true;
    session.startedAt = Date.now();
    try {
        session.recognition.start();
    } catch (e) {
        session.starting = false;
        session.running = false;
        VOICE.activeSession = null;
        App.recognitionRunning = false;
        clearTimeout(VOICE.restartTimer);
        VOICE.restartTimer = setTimeout(restartRecognition, 300);
    }
}

function recoverRecognitionIfNeeded() {
    const session = VOICE.activeSession;
    if (!App.isListening || !session || session.running) return;
    if (session.failed) {
        session.failed = false;
        VOICE.restartDelay = Math.max(VOICE.restartDelay, 500);
    }
}

function stopRecognitionSessions() {
    clearTimeout(VOICE.restartTimer);
    VOICE.restartTimer = null;
    clearTimeout(VOICE.switchTimer);
    VOICE.switchTimer = null;
    clearTimeout(VOICE.stableTimer);
    VOICE.stableKey = '';
    retireActiveSession();
}

// ---------- 8.6 live diagnostics (tap the 🐞 button, bottom-left) ----------
const DIAG = { rows: [], err: '-', counts: { audio: 0, sound: 0, speech: 0, result: 0, nomatch: 0, start: 0, end: 0 }, panel: null, box: null };

function diagLog(alts, out, isFinal, language = VOICE.lang) {
    const d = out ? (out.kind === 'move' ? `MOVE ${out.from}${out.to}` : out.kind === 'command' ? `CMD ${out.name}` :
        out.kind === 'select' ? `SELECT ${out.sq}` : out.kind === 'piece' ? `PIECE ${out.piece}` :
        out.kind === 'choose' ? 'ASK ' + out.options.map(o => o.from + o.to).join('/') : out.kind.toUpperCase()) : '-';
    DIAG.rows.unshift(`${isFinal ? 'FINAL' : 'FAST '} [${language}] → ${d}\n   ` +
        alts.map(a => `"${a.text}" (${a.conf.toFixed(2)})`).join(' | '));
    DIAG.rows.length = Math.min(DIAG.rows.length, 25);
    diagRender();
}

function diagRender() {
    if (!DIAG.box) return;
    const c = DIAG.counts;
    DIAG.box.textContent =
        `page: ${location.protocol}//${location.host || '(file)'}\n` +
        `lang: ${VOICE.auto ? 'Auto (' + VOICE.lang + ')' : VOICE.lang}  speed: ${App.confirmMode}  listening: ${App.isListening}  running: ${App.recognitionRunning}  sleep: ${VOICE.sleeping}\n` +
        `mic events → start:${c.start} audio:${c.audio} sound:${c.sound} speech:${c.speech} result:${c.result} nomatch:${c.nomatch} end:${c.end}\n` +
        `last error: ${DIAG.err}\n` +
        `------------------------------\n` + (DIAG.rows.join('\n') || 'Speak a move… nothing heard yet');
}

function initDiagnostics() {
    const btn = document.createElement('button');
    btn.id = 'diag-toggle-btn';
    btn.type = 'button';
    btn.textContent = '🐞';
    btn.title = 'Voice diagnostics';
    btn.setAttribute('aria-label', 'Toggle voice diagnostics');
    const panel = document.createElement('div');
    panel.id = 'diag-panel';
    const box = document.createElement('div');
    const copy = document.createElement('button');
    copy.textContent = 'Copy log';
    copy.style.cssText = 'margin-bottom:6px;padding:3px 10px;cursor:pointer';
    copy.onclick = () => { try { navigator.clipboard.writeText(box.textContent); copy.textContent = 'Copied ✔'; } catch (e) { } };
    const rl = document.createElement('button');
    rl.textContent = 'Reset learning';
    rl.style.cssText = 'margin:0 0 6px 6px;padding:3px 10px;cursor:pointer';
    rl.onclick = () => { resetVoiceLearning(); };
    panel.appendChild(copy); panel.appendChild(rl); panel.appendChild(box);
    document.body.appendChild(btn); document.body.appendChild(panel);
    DIAG.panel = panel; DIAG.box = box;
    btn.onclick = () => { panel.style.display = panel.style.display === 'none' ? 'block' : 'none'; diagRender(); };
    setInterval(() => { if (panel.style.display !== 'none') diagRender(); }, 1000);

    if (location.protocol === 'file:') {
        showToast('⚠ Page opened as a file. Run "python -m http.server 8000" and open http://localhost:8000 — voice is unreliable from file://', 'error');
        DIAG.err = 'file:// page – Chrome re-asks / blocks the microphone. Use http://localhost';
    }
}

function toggleListening() {
    if (App.isListening) stopListening(); else startListening();
}

function startListening() {
    if (UNIFIED_ASR.connected) {
        VOICE.sleeping = false;
        App.isListening = true;
        updateMicUI(true);
        return;
    }
    if (!VOICE.SpeechRecognitionCtor && !window.SpeechRecognition && !window.webkitSpeechRecognition) {
        showToast('Speech recognition not available', 'error');
        return;
    }
    VOICE.sleeping = false;
    App.isListening = true;
    startRecognitionSessions();
    updateMicUI(true);
}

function stopListening() {
    VOICE.sleeping = false;
    App.isListening = false;
    stopRecognitionSessions();
    updateMicUI(false);
}

function updateMicUI(listening) {
    const micBtn = document.getElementById('mic-button');
    const micStatus = document.getElementById('mic-status');
    const waveform = document.getElementById('voice-waveform');
    const langChip = document.getElementById('mic-lang-chip');

    const tag = UNIFIED_ASR.connected ? 'UNIFIED' : (VOICE.lang === 'en-IN' ? 'EN' : 'ML');
    if (langChip) {
        langChip.textContent = UNIFIED_ASR.connected
            ? '🧠 Unified ML+EN'
            : App.voiceLang === 'auto'
                ? `🌐 Auto (${tag})`
                : App.voiceLang === 'ml-IN' ? '🇮🇳 മലയാളം' : '🇬🇧 English';
    }

    const active = listening && App.isListening;
    micBtn.setAttribute('aria-pressed', active && !VOICE.sleeping ? 'true' : 'false');
    if (active && VOICE.sleeping) {
        micBtn.classList.remove('listening');
        micStatus.textContent = 'Sleeping (Say "Listen")';
        micStatus.classList.remove('active');
        waveform.classList.remove('active');
    } else if (active && !App.recognitionRunning) {
        micBtn.classList.add('listening');
        micStatus.textContent = `Connecting (${tag})…`;
        micStatus.classList.add('active');
        waveform.classList.remove('active');
    } else if (active) {
        micBtn.classList.add('listening');
        micStatus.textContent = VOICE.auto ? `Listening (Auto: ${tag})` : `Listening (${tag})`;
        micStatus.classList.add('active');
        waveform.classList.add('active');
    } else {
        micBtn.classList.remove('listening');
        micStatus.textContent = 'Click to Start';
        micStatus.classList.remove('active');
        waveform.classList.remove('active');
    }
}


// ============================================================
// 10. TEXT-TO-SPEECH (Robust dual-language system)
// ============================================================

// Voice state
const TTS = {
    voices: [],
    malayalamVoice: null,
    englishVoice: null,
    hasMLVoice: false,
    ready: false,
    speaking: false,
    endedAt: 0,
    lastNorm: ''
};

// Initialize voices — they load asynchronously
function initTTS() {
    if (!('speechSynthesis' in window)) return;

    function loadVoices() {
        TTS.voices = window.speechSynthesis.getVoices();
        if (TTS.voices.length === 0) return;

        // Look for Malayalam voice
        TTS.malayalamVoice = TTS.voices.find(v => v.lang === 'ml-IN') ||
            TTS.voices.find(v => v.lang.startsWith('ml'));

        // Look for best English voice (prefer Indian English, then any English)
        TTS.englishVoice = TTS.voices.find(v => v.lang === 'en-IN') ||
            TTS.voices.find(v => v.lang === 'en-US' && v.name.includes('Google')) ||
            TTS.voices.find(v => v.lang === 'en-US') ||
            TTS.voices.find(v => v.lang.startsWith('en'));

        TTS.hasMLVoice = !!TTS.malayalamVoice;
        TTS.ready = true;

        console.log('TTS Ready. Malayalam voice:', TTS.hasMLVoice ? TTS.malayalamVoice.name : 'NONE');
        console.log('English voice:', TTS.englishVoice ? TTS.englishVoice.name : 'NONE');
    }

    // Voices may already be loaded or load later
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
}

// Call this early
initTTS();

/**
 * Speak text with proper language handling and callback on completion.
 * @param {string} mlText - Malayalam text
 * @param {string} [enText] - English fallback text
 * @param {function} [onEndCallback] - Callback fired when speech completes
 */
function speakML(mlText, enText, onEndCallback) {
    if (!App.soundEnabled || !App.ttsEnabled) {
        if (onEndCallback) onEndCallback();
        return;
    }
    if (!('speechSynthesis' in window)) {
        if (onEndCallback) onEndCallback();
        return;
    }

    // Cancel any ongoing speech to avoid overlap
    try { window.speechSynthesis.cancel(); } catch (e) { }
    TTS.speaking = false;

    // If voices haven't loaded yet, retry briefly (up to 3 times) so intro never hangs
    if (!TTS.ready) {
        speakML._retries = (speakML._retries || 0) + 1;
        if (speakML._retries <= 3) {
            setTimeout(() => speakML(mlText, enText, onEndCallback), 200);
            return;
        }
    }
    speakML._retries = 0;

    let textToSpeak;
    let voice;

    if (TTS.hasMLVoice) {
        textToSpeak = mlText;
        voice = TTS.malayalamVoice;
    } else if (enText) {
        textToSpeak = enText;
        voice = TTS.englishVoice;
    } else {
        console.log('TTS skipped (no ML voice, no EN fallback):', mlText);
        if (onEndCallback) onEndCallback();
        return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
    }
    utterance.rate = 1.1;
    utterance.pitch = 1;
    utterance.volume = 1;

    let done = false;
    let watchdog = null;
    const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(watchdog);
        TTS.speaking = false;
        TTS.endedAt = Date.now();
        if (onEndCallback) onEndCallback();
    };

    // Guard against Chrome autoplay blocking or hung speechSynthesis never firing onend
    const maxMs = Math.min(7000, Math.max(1800, textToSpeak.length * 75));
    watchdog = setTimeout(finish, maxMs);

    TTS.speaking = true;
    TTS.lastNorm = normText(textToSpeak);
    utterance.onend = finish;
    utterance.onerror = finish;

    try {
        window.speechSynthesis.speak(utterance);
    } catch (e) {
        finish();
    }
}



// ============================================================
// 11. GAME COMMANDS
// ============================================================

function handleUndo() {
    resetStagedMove();
    clearTimeout(App.botTimer);                 // bot reply not played yet? cancel it
    App.botJobId = (App.botJobId || 0) + 1;
    App.pendingPromotion = null;
    closeModal('modal-promotion');
    VOICE.pendingChoice = null;
    VOICE.confirm = null;
    selectedSquare = null;
    const hist = App.chess.history().length;
    if (hist === 0) {
        setCommandText('↩ പിൻവലിക്കാൻ നീക്കങ്ങളില്ല — Nothing to undo');
        return;
    }
    if (App.gameMode === 'bot') {
        // It is the player's turn -> take back bot reply AND own move; otherwise only own move
        const n = (App.chess.turn() === App.playerColor) ? Math.min(2, hist) : 1;
        for (let i = 0; i < n; i++) App.chess.undo();
    } else {
        App.chess.undo();
    }
    App.isBotThinking = false;
    showThinking(false);

    recalculateCaptured();
    const remaining = App.chess.history({ verbose: true });
    const prev = remaining[remaining.length - 1];
    App.lastMoveFrom = prev ? prev.from : null;
    App.lastMoveTo = prev ? prev.to : null;
    App.moveCount = remaining.length;

    renderBoard();
    updateStatusPanel();
    updateCapturedPieces();
    updateMoveHistory();
    clearHighlights();

    const msg = 'നീക്കം പിൻവലിച്ചു — Move undone';
    setCommandText('↩ ' + msg);
    showToast(msg, 'info');
    if (App.soundEnabled) speakML('നീക്കം പിൻവലിച്ചു', 'Move undone');

    if (App.gameMode === 'bot' && !App.chess.game_over() && App.chess.turn() !== App.playerColor) {
        App.botTimer = setTimeout(() => botMove(), 180);
    }
}

function handleResign() {
    stopTimer();
    clearTimeout(App.botTimer);
    App.botJobId = (App.botJobId || 0) + 1;
    App.isBotThinking = false;
    App.pendingPromotion = null;
    showThinking(false);
    VOICE.pendingChoice = null;
    VOICE.confirm = null;
    resetStagedMove();
    closeAllModals();
    const loserColor = App.gameMode === 'bot' ? App.playerColor : App.chess.turn();
    const winner = loserColor === 'w' ? 'Black' : 'White';
    const winnerML = loserColor === 'w' ? 'കറുപ്പ്' : 'വെള്ള';
    let eloInfo = null;
    if (App.gameMode === 'bot' && !App.eloAppliedForGame && App.chess.history().length >= 2) {
        App.eloAppliedForGame = true;
        eloInfo = applyEloResult(0, getBotElo());
    }
    showGameOverModal(`${winnerML} വിജയിച്ചു!`, `${winner} Wins by Resignation`, '🏳', eloInfo);
    if (App.soundEnabled) speakML(`കീഴടങ്ങി. ${winnerML} വിജയിച്ചു`, `Resigned. ${winner} wins.`);
}

function handleHelp() {
    resetStagedMove();
    closeAllModals();
    openModal('modal-guide');
    if (App.soundEnabled) {
        speakML(
            'സഹായം തുറന്നു. ഇ രണ്ട് ഇ നാല്, അല്ലെങ്കിൽ കുതിര എഫ് മൂന്ന് എന്ന് നേരിട്ട് പറയൂ. അടയ്ക്കാൻ ക്ലോസ് എന്ന് പറയുക.',
            'Help guide opened. Speak moves directly like e2 e4 or knight f3. Say close to exit.'
        );
    }
}

function recalculateCaptured() {
    // Reset and recalculate from move history
    App.capturedPieces = { w: [], b: [] };
    const history = App.chess.history({ verbose: true });
    history.forEach(move => {
        if (move.captured) {
            const capturedColor = move.color === 'w' ? 'b' : 'w';
            App.capturedPieces[capturedColor].push(move.captured);
        }
    });
}


// ============================================================
// 12. GAME OVER HANDLING
// ============================================================

function handleGameOver() {
    stopTimer();
    resetStagedMove();
    closeAllModals();

    let eloInfo = null;
    const recordBotElo = score => {
        if (App.gameMode === 'bot' && !App.eloAppliedForGame) {
            App.eloAppliedForGame = true;
            eloInfo = applyEloResult(score, getBotElo());
        }
    };

    if (App.chess.in_checkmate()) {
        const winnerColor = App.chess.turn() === 'w' ? 'b' : 'w';
        const winner = winnerColor === 'w' ? 'White' : 'Black';
        const winnerML = winnerColor === 'w' ? 'വെള്ള' : 'കറുപ്പ്';
        recordBotElo(winnerColor === App.playerColor ? 1 : 0);
        showGameOverModal(
            `ചെക്ക്‌മേറ്റ്! ${winnerML} വിജയിച്ചു!`,
            `Checkmate! ${winner} Wins!`,
            '👑',
            eloInfo
        );
        if (App.soundEnabled) speakML(`ചെക്ക്‌മേറ്റ്! ${winnerML} വിജയിച്ചു!`, `Checkmate! ${winner} wins!`);
    } else if (App.chess.in_stalemate()) {
        recordBotElo(0.5);
        showGameOverModal('സ്റ്റേൽമേറ്റ്!', 'Stalemate — Draw', '🤝', eloInfo);
        if (App.soundEnabled) speakML('സ്റ്റേൽമേറ്റ്! സമനില', 'Stalemate! Game is a draw.');
    } else if (App.chess.in_threefold_repetition()) {
        recordBotElo(0.5);
        showGameOverModal('ത്രീഫോൾഡ് ആവർത്തനം!', 'Draw by Repetition', '🔄', eloInfo);
        if (App.soundEnabled) speakML('ആവർത്തനം മൂലം സമനില', 'Draw by threefold repetition.');
    } else if (App.chess.insufficient_material()) {
        recordBotElo(0.5);
        showGameOverModal('സമനില!', 'Draw — Insufficient Material', '🤝', eloInfo);
        if (App.soundEnabled) speakML('സമനില!', 'Draw by insufficient material.');
    } else if (App.chess.in_draw()) {
        recordBotElo(0.5);
        showGameOverModal('സമനില!', 'Game Drawn', '🤝', eloInfo);
        if (App.soundEnabled) speakML('സമനില!', 'Game is a draw!');
    }
}

function showGameOverModal(mlText, enText, icon, eloInfo = null) {
    document.getElementById('result-icon').textContent = icon;
    document.getElementById('result-text').textContent = mlText;
    document.getElementById('result-detail').textContent = enText;
    const eloEl = document.getElementById('result-elo');
    if (eloEl) {
        if (eloInfo) {
            const sign = eloInfo.delta >= 0 ? '+' : '';
            const cls = eloInfo.delta >= 0 ? 'up' : 'down';
            eloEl.innerHTML = `Elo: ${eloInfo.oldRating} → ${eloInfo.newRating} <span class="${cls}">(${sign}${eloInfo.delta})</span>`;
        } else {
            eloEl.textContent = '';
        }
    }
    openModal('modal-game-over');
}


// ============================================================
// 13. UI MANAGEMENT
// ============================================================

function initUI() {
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            closeModal(modal.id);
        });
    });

    // Click outside modal to close
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay && overlay.id !== 'modal-promotion') {
                closeModal(overlay.id);
            }
        });
    });

    // Toolbar buttons
    document.getElementById('btn-menu').addEventListener('click', () => openModal('modal-menu'));
    document.getElementById('btn-history').addEventListener('click', () => openModal('modal-history'));
    document.getElementById('btn-settings').addEventListener('click', () => openModal('modal-settings'));
    document.getElementById('btn-undo').addEventListener('click', handleUndo);
    document.getElementById('btn-resign').addEventListener('click', handleResign);
    document.getElementById('btn-guide').addEventListener('click', handleHelp);

    // Menu modal buttons
    document.getElementById('menu-new-game').addEventListener('click', () => {
        closeModal('modal-menu');
        openModal('modal-new-game');
    });
    document.getElementById('menu-vs-friend').addEventListener('click', () => {
        closeModal('modal-menu');
        openModal('modal-friend-game');
    });
    document.getElementById('menu-guide').addEventListener('click', () => {
        closeModal('modal-menu');
        handleHelp();
    });
    document.getElementById('menu-settings').addEventListener('click', () => {
        closeModal('modal-menu');
        openModal('modal-settings');
    });

    // Clickable Voice Control chips (supports touch/mouse alongside voice)
    document.querySelectorAll('.cmd-chip[data-cmd]').forEach(chip => {
        chip.addEventListener('click', () => {
            skipIntroductionIfPlaying();
            dispatchCommand(chip.dataset.cmd, chip.querySelector('.cmd-trigger')?.textContent || '');
        });
    });

    // Keyboard Escape closes active non-promotion modal for accessibility
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !App.pendingPromotion) {
            const active = document.querySelector('.modal-overlay.active');
            if (active) closeModal(active.id);
        }
    });

    // Difficulty selector (synced with localStorage & Elo)
    document.querySelectorAll('#difficulty-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', parseInt(btn.dataset.depth, 10) === App.botDepth);
        btn.addEventListener('click', () => {
            const depth = parseInt(btn.dataset.depth, 10);
            App.botDepth = depth;
            try { localStorage.setItem('chess_bot_depth', String(depth)); } catch (e) { }
            syncDifficultyUI(depth);
            updatePlayerCardsAndElo();
        });
    });

    // Color selector
    document.querySelectorAll('#color-selector .color-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#color-selector .color-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // Start bot game
    document.getElementById('start-bot-game').addEventListener('click', () => startNewBotMatch());

    // Start friend game
    document.getElementById('start-friend-game').addEventListener('click', () => {
        App.gameMode = 'friend';
        App.playerColor = 'w';
        App.isBoardFlipped = false;

        closeModal('modal-friend-game');
        initGame();
        updatePlayerCardsAndElo();
        startTimer();
        startListening();

        showToast('സുഹൃത്ത് കളി ആരംഭിച്ചു! — Friend game started!', 'success');
        if (App.soundEnabled) speakML('സുഹൃത്തിനോടൊപ്പമുള്ള കളി ആരംഭിച്ചു', 'Friend game started. White turn.');
    });

    // Language selector (auto | ml-IN | en-IN)
    document.querySelectorAll('#lang-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.lang === App.voiceLang);
        btn.addEventListener('click', () => {
            document.querySelectorAll('#lang-selector .diff-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            setRecognitionMode(btn.dataset.lang);
            updateMicUI(App.isListening);
        });
    });

    // Move Speed / Confirmation selector (fast | always)
    document.querySelectorAll('#confirm-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.confirm === App.confirmMode);
        btn.addEventListener('click', () => {
            document.querySelectorAll('#confirm-selector .diff-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            App.confirmMode = btn.dataset.confirm;
            try { localStorage.setItem('chess_confirm_mode', App.confirmMode); } catch (e) { }
            showToast(App.confirmMode === 'fast' ? '⚡ Instant Voice Moves ON' : '🛡️ Always Confirm Moves ON', 'info');
        });
    });

    // Voice Prompts (TTS) selector (on | off)
    document.querySelectorAll('#tts-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', (btn.dataset.tts === 'on') === App.ttsEnabled);
        btn.addEventListener('click', () => {
            document.querySelectorAll('#tts-selector .diff-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            App.ttsEnabled = btn.dataset.tts === 'on';
            try { localStorage.setItem('chess_tts_enabled', App.ttsEnabled ? 'on' : 'off'); } catch (e) { }
            if (!App.ttsEnabled) {
                try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { }
                TTS.speaking = false;
            }
            showToast(App.ttsEnabled ? '🗣️ Voice prompts ON' : '🤫 Voice prompts OFF', 'info');
        });
    });

    const btnResetLearning = document.getElementById('btn-reset-learning');
    if (btnResetLearning) {
        btnResetLearning.addEventListener('click', resetVoiceLearning);
    }

    const btnResetElo = document.getElementById('btn-reset-elo');
    if (btnResetElo) {
        btnResetElo.addEventListener('click', resetPlayerElo);
    }

    // Sound selector (persisted)
    document.querySelectorAll('#sound-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', (btn.dataset.sound === 'on') === App.soundEnabled);
        btn.addEventListener('click', () => {
            setSoundState(btn.dataset.sound === 'on');
        });
    });

    // Coach Mode selector (persisted)
    document.querySelectorAll('#coach-selector .diff-option').forEach(btn => {
        btn.classList.toggle('selected', (btn.dataset.coach === 'on') === App.coachMode);
        btn.addEventListener('click', () => {
            setCoachState(btn.dataset.coach === 'on');
        });
    });

    // Custom Introduction Settings controls (Malayalam + English fallback)
    const introInput = document.getElementById('intro-text-input');
    const introEnInput = document.getElementById('intro-text-en-input');
    if (introInput) introInput.value = App.introTextML;
    if (introEnInput) introEnInput.value = App.introTextEN;

    const btnTestIntro = document.getElementById('btn-test-intro');
    if (btnTestIntro) {
        btnTestIntro.addEventListener('click', () => {
            const textML = introInput ? introInput.value.trim() : App.introTextML;
            const textEN = introEnInput ? introEnInput.value.trim() : App.introTextEN;
            if (textML || textEN) {
                showToast('🔊 Playing custom intro...', 'info');
                speakML(textML || App.introTextML, textEN || App.introTextEN);
            }
        });
    }

    const btnSaveIntro = document.getElementById('btn-save-intro');
    if (btnSaveIntro) {
        btnSaveIntro.addEventListener('click', () => {
            let saved = false;
            if (introInput && introInput.value.trim()) {
                App.introTextML = introInput.value.trim();
                try { localStorage.setItem('chess_intro_ml', App.introTextML); } catch (e) { }
                saved = true;
            }
            if (introEnInput && introEnInput.value.trim()) {
                App.introTextEN = introEnInput.value.trim();
                try { localStorage.setItem('chess_intro_en', App.introTextEN); } catch (e) { }
                saved = true;
            }
            if (saved) showToast('💾 Custom intro saved! ആമുഖം സേവ് ചെയ്തു', 'success');
        });
    }

    const btnResetIntro = document.getElementById('btn-reset-intro');
    if (btnResetIntro) {
        btnResetIntro.addEventListener('click', () => {
            App.introTextML = 'ചതുരംഗത്തിലേക്ക് സ്വാഗതം! കളി ആരംഭിക്കുന്നു. നിങ്ങൾ വെള്ള കരുക്കൾ ആണ്. കരുവിന്റെ പേരോ കളങ്ങളോ പറയുക.';
            App.introTextEN = 'Welcome to Chathurangam! Game is starting. You are White. Speak your move.';
            try { localStorage.removeItem('chess_intro_ml'); localStorage.removeItem('chess_intro_en'); } catch (e) { }
            if (introInput) introInput.value = App.introTextML;
            if (introEnInput) introEnInput.value = App.introTextEN;
            showToast('🔄 Intro reset to default', 'info');
        });
    }

    // Promotion modal
    document.querySelectorAll('#promotion-options .promotion-piece').forEach(btn => {
        btn.addEventListener('click', () => {
            if (App.pendingPromotion) {
                closeModal('modal-promotion');
                tryMove(App.pendingPromotion.from, App.pendingPromotion.to, btn.dataset.piece);
                App.pendingPromotion = null;
            }
        });
    });

    // Game over modal
    document.getElementById('game-over-new').addEventListener('click', () => {
        closeModal('modal-game-over');
        openModal('modal-new-game');
    });
    document.getElementById('game-over-close').addEventListener('click', () => {
        closeModal('modal-game-over');
    });
}

function getbotTitle() {
    if (App.botDepth <= 2) return 'Beginner / തുടക്കക്കാരൻ';
    if (App.botDepth <= 3) return 'Intermediate / ഇടത്തരം';
    return 'Expert / വിദഗ്ധൻ';
}

function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function showPromotionModal(color) {
    const pieces = document.querySelectorAll('#promotion-options .promotion-piece');
    const symbols = color === 'w'
        ? { q: '♕', r: '♖', b: '♗', n: '♘' }
        : { q: '♛', r: '♜', b: '♝', n: '♞' };

    pieces.forEach(btn => {
        btn.textContent = symbols[btn.dataset.piece];
    });

    openModal('modal-promotion');

    // Also listen for voice promotion
    if (App.soundEnabled) {
        speakML('ഏത് കരുവാക്കണം? മന്ത്രി, തേര്, ആന, അല്ലെങ്കിൽ കുതിര?', 'Choose promotion piece: Queen, Rook, Bishop, or Knight.');
    }
}

function updateStatusPanel() {
    const turn = App.chess.turn();
    document.getElementById('status-turn').textContent = turn === 'w' ? 'White' : 'Black';
    document.getElementById('status-move').textContent = Math.floor(App.chess.history().length / 2) + 1;

    // Update player card active states
    document.getElementById('white-player-card').classList.toggle('active', turn === 'w');
    document.getElementById('black-player-card').classList.toggle('active', turn === 'b');
}

function updateCapturedPieces() {
    const whiteCapEl = document.getElementById('white-captured');
    const blackCapEl = document.getElementById('black-captured');

    whiteCapEl.textContent = App.capturedPieces.w
        .map(p => PIECE_UNICODE['w' + p.toUpperCase()])
        .join(' ');

    blackCapEl.textContent = App.capturedPieces.b
        .map(p => PIECE_UNICODE['b' + p.toUpperCase()])
        .join(' ');
}

function updateMoveHistory() {
    const historyEl = document.getElementById('move-history-list');
    const history = App.chess.history();

    if (history.length === 0) {
        historyEl.innerHTML = '<p style="text-align:center; color: var(--text-light-secondary); font-size: 0.85rem;">No moves yet</p>';
        return;
    }

    let html = '';
    for (let i = 0; i < history.length; i += 2) {
        const moveNum = Math.floor(i / 2) + 1;
        html += `<div class="move-row">
            <span class="move-number">${moveNum}.</span>
            <span class="move-white">${history[i] || ''}</span>
            <span class="move-black">${history[i + 1] || ''}</span>
        </div>`;
    }
    historyEl.innerHTML = html;
}

function setCommandText(text, isInterim) {
    const display = document.getElementById('command-display');
    if (!display) return;
    display.textContent = text;
    if (isInterim) {
        display.style.opacity = '0.6';
    } else {
        display.style.opacity = '1';
    }

    // Fast auto-restore banner to ready state after error/fault move so user can move instantly
    clearTimeout(App.bannerResetTimer);
    if (text.startsWith('❓') || text.startsWith('❌')) {
        App.bannerResetTimer = setTimeout(() => {
            if (App.chess && !App.chess.game_over() && !App.isIntroPlaying && !App.isBotThinking) {
                if (App.stagedMove && App.stagedMove.from) {
                    const pieceAtSq = App.chess.get(App.stagedMove.from);
                    const pieceName = pieceAtSq ? PIECE_NAMES_EN[pieceAtSq.type] : 'Piece';
                    display.textContent = `📍 ${pieceName} (${App.stagedMove.from}) selected. Say target square.`;
                } else if (App.stagedMove && App.stagedMove.piece) {
                    display.textContent = `♟️ ${PIECE_NAMES_EN[App.stagedMove.piece]} selected. Say square.`;
                } else {
                    display.textContent = '⚔ Ready — Say your move! (e.g. "e2 e4" or "കുതിര f3")';
                }
                display.style.opacity = '1';
            }
        }, text.startsWith('❓') ? 3500 : 2000);
    }
}

function showHint(text) {
    document.getElementById('hint-text').textContent = text;
}

function showThinking(active) {
    const el = document.getElementById('thinking-indicator');
    el.classList.toggle('active', active);
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// ============================================================
// 14. TIMER
// ============================================================

function startTimer() {
    stopTimer();
    App.elapsedSeconds = 0;
    App.timer = setInterval(() => {
        App.elapsedSeconds++;
        const mins = Math.floor(App.elapsedSeconds / 60).toString().padStart(2, '0');
        const secs = (App.elapsedSeconds % 60).toString().padStart(2, '0');
        document.getElementById('status-time').textContent = `${mins}:${secs}`;
    }, 1000);
}

function stopTimer() {
    if (App.timer) {
        clearInterval(App.timer);
        App.timer = null;
    }
}


// ============================================================
// 15. SOUND EFFECTS
// ============================================================

// ============================================================
// 15. SOUND EFFECTS (Web Audio API)
// ============================================================

// One shared AudioContext: creating/closing a context per sound is slow and
// makes the browser re-route audio, which disturbs the open microphone.
let _audioCtx = null;
function getAudioCtx() {
    try {
        if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (_audioCtx.state === 'suspended') _audioCtx.resume();
        return _audioCtx;
    } catch (e) { return null; }
}

function playGameStartSound() {
    try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 major triad
        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + idx * 0.1);
            osc.stop(ctx.currentTime + idx * 0.1 + 0.35);
        });
    } catch (e) {}
}

function playSelectionSound() {
    try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 520;
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
}

function playErrorSound() {
    try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = 160;
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
    } catch (e) {}
}

function playMoveSound(move) {
    try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        if (move.captured) {
            oscillator.frequency.value = 200;
            gainNode.gain.value = 0.15;
            oscillator.start();
            oscillator.stop(ctx.currentTime + 0.15);
        } else if (App.chess.in_check()) {
            oscillator.frequency.value = 600;
            gainNode.gain.value = 0.12;
            oscillator.start();
            oscillator.stop(ctx.currentTime + 0.12);
        } else {
            oscillator.frequency.value = 400;
            gainNode.gain.value = 0.08;
            oscillator.start();
            oscillator.stop(ctx.currentTime + 0.06);
        }
    } catch (e) {}
}


// ============================================================
// 16. SCREEN WAKE LOCK
// ============================================================

async function initWakeLock() {
    if ('wakeLock' in navigator) {
        try {
            App.wakeLock = await navigator.wakeLock.request('screen');
        } catch (e) {
            console.log('Wake Lock not available:', e);
        }
    }
}

document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible') {
        if ('wakeLock' in navigator) {
            try {
                App.wakeLock = await navigator.wakeLock.request('screen');
            } catch (e) {}
        }
        // Automatically revive SpeechRecognition when returning to tab or unlocking device
        if (App.isListening && !VOICE.unsupportedAll) {
            const s = VOICE.activeSession;
            if (!s || (!s.running && !s.starting)) {
                VOICE.restartDelay = 80;
                scheduleRecognizerRestart(120);
            }
        }
    }
});