// Ρυθμίσεις — αυτό είναι το μόνο αρχείο που αλλάζεις.
window.POLL_CONFIG = {
  // Supabase (το publishable key είναι φτιαγμένο για να είναι δημόσιο). Κενά = δοκιμαστική λειτουργία.
  supabaseUrl: 'https://jglekcldnlqwhqlmrrxp.supabase.co',
  supabaseAnonKey: 'sb_publishable_D0xDYW1xtQVCbFzu0OJgeg_zlmQ7iOk',

  // Κωδικός του meetup. Άλλαξέ τον σε κάθε meetup για να ξεκινάει καθαρό.
  session: 'larissa-devs-xmas-2026',
  title: 'Larissa Devs Meetup',
  subtitle: 'Christmas Edition',

  // Η δημόσια διεύθυνση της σελίδας του κινητού (για το QR). Κενό = αυτόματα.
  publicUrl: 'https://smoustakidis.github.io/meetup-poll/index.html',

  // Πόσες απαντήσεις ανά ερώτηση ανάβουν το αστέρι στο δέντρο.
  starGoal: 30,

  // Ερωτήσεις: ελεύθερο κείμενο. Το AI της οθόνης βάζει κάθε απάντηση στην πιο κοντινή κατηγορία.
  // Κάθε κατηγορία: [όνομα, [παραδείγματα που τη βοηθούν να «καταλάβει»]]. Ό,τι δεν ταιριάζει πάει στο «Άλλο».
  // Βήματα: οι ερωτήσεις με το ίδιο group μετράνε ως ένα βήμα.
  questions: [
    // Γνωριμία: 3 μικρές ερωτήσεις που το κινητό δείχνει μαζί (ίδιο group). Η οθόνη τις δείχνει μία-μία.
    { id: 'q1a', group: 'intro', short: 'Σπουδές', text: 'Τι σπούδασες;', hint: 'π.χ. Πληροφορική ΠΘ, ΗΜΜΥ, αυτοδίδακτος…', maxAnswers: 1, categories: [
      ['Πληροφορική', ['πληροφορική', 'computer science', 'τμήμα πληροφορικής', 'μηχανικός λογισμικού', 'ΤΕΙ πληροφορικής', 'πληροφορική και τηλεπικοινωνίες']],
      ['ΗΜΜΥ / Ηλεκτρολόγοι', ['ΗΜΜΥ', 'ηλεκτρολόγος μηχανικός', 'ηλεκτρονικός μηχανικός', 'ECE', 'ηλεκτρολόγων μηχανικών και μηχανικών υπολογιστών']],
      ['Άλλη θετική / μηχανική', ['μαθηματικά', 'φυσική', 'μηχανολόγος', 'πολιτικός μηχανικός', 'χημικός μηχανικός', 'στατιστική', 'βιολογία']],
      ['Οικονομικά / διοίκηση', ['οικονομικά', 'διοίκηση επιχειρήσεων', 'MBA', 'λογιστική', 'marketing', 'business']],
      ['Άλλο πεδίο', ['φιλολογία', 'νομική', 'ιατρική', 'ψυχολογία', 'γραφιστική', 'μουσική', 'παιδαγωγικά']],
      ['Αυτοδίδακτος / bootcamp', ['αυτοδίδακτος', 'bootcamp', 'online μαθήματα', 'Udemy και YouTube', 'δεν σπούδασα', 'έμαθα μόνος μου']],
      ['Ακόμα σπουδάζω', ['ακόμα φοιτητής', 'σπουδάζω τώρα', 'στο 3ο έτος', 'κάνω μεταπτυχιακό', 'υποψήφιος διδάκτορας', 'μαθητής λυκείου']],
    ]},
    { id: 'q1b', group: 'intro', short: 'Χώρος', text: 'Σε τι χώρο δουλεύεις;', hint: 'π.χ. startup, remote, δημόσιο… (όχι όνομα)', maxAnswers: 1, categories: [
      ['Startup', ['startup', 'νεοφυής εταιρεία', 'μικρή ομάδα που μεγαλώνει', 'scale-up']],
      ['Μικρή / μεσαία εταιρεία', ['μικρή εταιρεία', 'μεσαία επιχείρηση', 'software house', 'τοπική εταιρεία πληροφορικής', 'εταιρεία στη Λάρισα']],
      ['Μεγάλη εταιρεία / πολυεθνική', ['πολυεθνική', 'μεγάλη εταιρεία', 'τράπεζα', 'telecom', 'corporate', 'big tech']],
      ['Remote για εξωτερικό', ['remote', 'δουλεύω από το σπίτι για εταιρεία του εξωτερικού', 'remote στη Γερμανία', 'remote για αμερικάνικη εταιρεία']],
      ['Freelance', ['freelancer', 'ελεύθερος επαγγελματίας', 'contractor', 'Upwork', 'έργα για πελάτες']],
      ['Δημόσιο / πανεπιστήμιο / έρευνα', ['δημόσιο', 'πανεπιστήμιο', 'ερευνητικό κέντρο', 'σχολείο', 'νοσοκομείο', 'δήμος']],
      ['Δικό μου business', ['δική μου εταιρεία', 'ιδιοκτήτης', 'founder', 'ατομική επιχείρηση', 'συνιδρυτής']],
      ['Δεν δουλεύω ακόμα', ['ψάχνω δουλειά', 'άνεργος', 'φοιτητής χωρίς δουλειά', 'σε αναζήτηση', 'μεταξύ δουλειών']],
    ]},
    { id: 'q1c', group: 'intro', short: 'Ρόλος', text: 'Τι ρόλο έχεις;', hint: 'π.χ. backend developer, tech lead, PM, φοιτητής…', maxAnswers: 1, categories: [
      ['Developer', ['developer', 'προγραμματιστής', 'software engineer', 'backend', 'frontend', 'full stack', 'mobile developer', 'junior dev']],
      ['Senior / Tech lead', ['senior developer', 'tech lead', 'αρχιτέκτονας λογισμικού', 'principal engineer', 'team lead', 'CTO']],
      ['Manager / PM', ['project manager', 'product manager', 'engineering manager', 'scrum master', 'διευθυντής']],
      ['Data / AI', ['data scientist', 'data engineer', 'ML engineer', 'AI engineer', 'data analyst', 'ερευνητής AI']],
      ['DevOps / Security', ['DevOps', 'SRE', 'sysadmin', 'cloud engineer', 'security engineer', 'pentester', 'network engineer']],
      ['QA', ['QA engineer', 'tester', 'test automation', 'ποιοτικός έλεγχος']],
      ['Design / UX', ['UX designer', 'UI designer', 'product designer', 'γραφίστας']],
      ['Founder / CEO', ['founder', 'CEO', 'ιδρυτής', 'ιδιοκτήτης εταιρείας', 'συνιδρυτής']],
      ['Φοιτητής', ['φοιτητής', 'σπουδάζω', 'intern', 'πρακτική άσκηση', 'μαθητής']],
    ]},
    { id: 'q2', text: 'Ποιο εργαλείο ή τεχνολογία σε ενθουσίασε φέτος;', hint: 'π.χ. Claude Code, Rust, n8n, Supabase…', maxAnswers: 2, categories: [
      ['AI βοηθοί κώδικα', ['Claude Code', 'Cursor editor', 'GitHub Copilot', 'AI που γράφει κώδικα', 'Windsurf', 'Codex']],
      ['LLMs & AI agents', ['ChatGPT', 'Claude', 'Gemini', 'AI agents', 'MCP servers', 'τοπικά μοντέλα Ollama', 'RAG']],
      ['Γλώσσες προγραμματισμού', ['Rust', 'Go', 'TypeScript', 'Python', 'Kotlin', 'Zig', 'Elixir']],
      ['Web & mobile frameworks', ['React', 'Next.js', 'Svelte', 'Astro', 'Flutter', 'htmx', 'Tailwind CSS']],
      ['Cloud & DevOps', ['Docker', 'Kubernetes', 'Cloudflare Workers', 'Terraform', 'serverless', 'GitHub Actions', 'Vercel']],
      ['Data & βάσεις δεδομένων', ['PostgreSQL', 'Supabase', 'DuckDB', 'vector databases', 'Redis', 'MongoDB']],
      ['Αυτοματισμοί & no-code', ['n8n', 'Zapier', 'Make', 'αυτοματοποίηση εργασιών', 'no-code εργαλεία', 'low-code']],
      ['Hardware & IoT', ['Raspberry Pi', 'Arduino', 'ESP32', '3D εκτυπωτής', 'drones', 'smart home']],
    ]},
    { id: 'q3', text: '🎁 Τι ευχή κάνεις για το 2027 ως developer;', hint: 'π.χ. να μάθω Rust, νέα δουλειά, λιγότερα bugs…', maxAnswers: 2, categories: [
      ['Νέα δουλειά & καριέρα', ['να βρω καλύτερη δουλειά', 'προαγωγή', 'περισσότερα λεφτά', 'να γίνω senior', 'remote δουλειά', 'αλλαγή καριέρας']],
      ['Να μάθω κάτι καινούργιο', ['να μάθω μια νέα γλώσσα', 'να μάθω AI', 'να πάρω πιστοποίηση', 'να μάθω cloud', 'περισσότερη γνώση', 'να βελτιωθώ τεχνικά']],
      ['Λιγότερα bugs & τεχνικό χρέος', ['λιγότερα bugs', 'καθαρός κώδικας', 'χωρίς legacy κώδικα', 'σταθερό production', 'λιγότερα incidents', 'καλύτερα tests']],
      ['Ισορροπία δουλειάς–ζωής', ['περισσότερος ελεύθερος χρόνος', 'λιγότερο άγχος', 'διακοπές', 'υγεία', 'χωρίς υπερωρίες', 'οικογένεια']],
      ['Δικό μου project ή startup', ['να φτιάξω το δικό μου startup', 'side project', 'δική μου εφαρμογή', 'να βγάλω προϊόν', 'επιχείρηση', 'freelancing']],
      ['Καλύτερη ομάδα & συνεργασία', ['καλή ομάδα', 'καλύτερους συναδέλφους', 'καλό manager', 'mentoring', 'καλύτερη επικοινωνία', 'ωραίο κλίμα στη δουλειά']],
      ['Δυνατή tech κοινότητα στη Λάρισα', ['περισσότερα meetups', 'tech κοινότητα στη Λάρισα', 'να μείνουν οι developers στην πόλη', 'εταιρείες τεχνολογίας στη Θεσσαλία', 'networking', 'hackathons']],
      ['Χιουμοριστικές', ['να περάσει το build με την πρώτη', 'να μην πέσει ο server Παρασκευή', 'να δουλέψει στο μηχάνημα του πελάτη', 'να μην αλλάξουν τα requirements', 'καφές για πάντα', 'git push --force χωρίς συνέπειες']],
    ]},
    { id: 'q4', text: 'Για τι θέλεις να ακούσεις στο επόμενο meetup;', hint: 'π.χ. LLM agents σε production, Kubernetes, security…', maxAnswers: 3, categories: [
      ['AI & LLM agents', ['AI agents', 'μεγάλα γλωσσικά μοντέλα', 'RAG', 'prompt engineering', 'generative AI εφαρμογές', 'fine-tuning']],
      ['DevOps & Cloud', ['Docker', 'Kubernetes', 'CI/CD', 'AWS και cloud', 'infrastructure as code', 'monitoring']],
      ['Security', ['κυβερνοασφάλεια', 'ασφάλεια web εφαρμογών', 'pentesting', 'OWASP', 'authentication']],
      ['AI: νόμος & ηθική', ['AI Act', 'ηθική της τεχνητής νοημοσύνης', 'GDPR', 'νομικά θέματα AI', 'υπεύθυνη AI']],
      ['Καριέρα', ['εύρεση εργασίας', 'συνεντεύξεις', 'junior developers', 'freelancing', 'remote δουλειά', 'εξέλιξη καριέρας']],
      ['Αρχιτεκτονική & ποιότητα κώδικα', ['software architecture', 'clean code', 'testing', 'refactoring', 'design patterns', 'code review']],
      ['Γλώσσες προγραμματισμού', ['Rust', 'Go', 'TypeScript', 'Python', 'σύγκριση γλωσσών']],
      ['Edge AI, IoT & drones', ['IoT', 'Raspberry Pi', 'drones', 'AI σε συσκευές', 'γεωργία και αισθητήρες']],
      ['Startups & open source', ['startups', 'επιχειρηματικότητα', 'χρηματοδότηση', 'open source', 'κοινότητες']],
      ['Data & βάσεις δεδομένων', ['SQL', 'PostgreSQL', 'data engineering', 'vector databases', 'NoSQL']],
    ]},
  ],
};

// Βοηθός: σε ποιο βήμα είναι μια ερώτηση (οι ερωτήσεις ίδιου group = ένα βήμα).
window.POLL_STEP = function (qid) {
  const Q = window.POLL_CONFIG.questions, keys = [];
  Q.forEach(q => { const k = q.group || q.id; if (!keys.includes(k)) keys.push(k); });
  const q = Q.find(x => x.id === qid); if (!q) return null;
  const k = q.group || q.id, parts = Q.filter(x => (x.group || x.id) === k);
  return { key: k, n: keys.indexOf(k) + 1, total: keys.length, parts, part: parts.indexOf(q) };
};

// ===== Quiz (ερωτήσεις: Βαγγέλης Λώλος). Παίζουν ομάδες: ένα κινητό = μία ομάδα. =====
window.POLL_CONFIG.quiz = {
 "mode": "race",
 "points": 100,
 "speedBonus": 50,
 "rounds": [
  {
   "id": "r1",
   "title": "Γύρος 1",
   "subtitle": "Χριστούγεννα με tech twist",
   "time": 30,
   "questions": [
    {
     "id": "z1.1",
     "text": "Το 1955 ένα παιδί τηλεφώνησε για να μιλήσει με τον Άγιο Βασίλη και το σήκωσε ένα αμερικανικό στρατιωτικό κέντρο αεράμυνας. Έτσι γεννήθηκε το «NORAD Tracks Santa». Πώς συνέβη;",
     "options": [
      "Λάθος αριθμός σε διαφήμιση των καταστημάτων Sears",
      "Hack στο τηλεφωνικό κέντρο",
      "Διαφημιστική καμπάνια της Coca-Cola",
      "Εντολή του Προέδρου Αϊζενχάουερ"
     ],
     "correct": 0,
     "note": "Ο συνταγματάρχης Harry Shoup το έπαιξε Άγιος Βασίλης, και η παράδοση συνεχίζεται 70 χρόνια."
    },
    {
     "id": "z1.2",
     "text": "Ποιο ήταν το κείμενο του πρώτου SMS που στάλθηκε ποτέ, τον Δεκέμβριο του 1992;",
     "options": [
      "\"Hello World\"",
      "\"Merry Christmas\"",
      "\"Testing 1 2 3\"",
      "\"Happy New Year\""
     ],
     "correct": 1,
     "note": "Στάλθηκε από υπολογιστή σε κινητό, γιατί τα κινητά της εποχής δεν μπορούσαν ακόμα να γράψουν μηνύματα."
    },
    {
     "id": "z1.3",
     "text": "Τον Δεκέμβριο του 1987 ένα από τα πρώτα worms παρέλυσε τα BITNET, EARN και το εσωτερικό δίκτυο της IBM, ζωγραφίζοντας στην οθόνη ένα χριστουγεννιάτικο δέντρο. Σε ποια γλώσσα ήταν γραμμένο;",
     "options": [
      "COBOL",
      "C",
      "REXX",
      "BASIC"
     ],
     "correct": 2,
     "note": "Λεγόταν «CHRISTMA EXEC», γιατί το IBM VM δεχόταν ονόματα αρχείων μόνο μέχρι 8 χαρακτήρες. Το ILOVEYOU του 2000 δούλευε ουσιαστικά με τον ίδιο μηχανισμό."
    },
    {
     "id": "z1.4",
     "text": "Το «Xmas scan» του nmap (-sX) πήρε το όνομά του επειδή το πακέτο «ανάβει σαν χριστουγεννιάτικο δέντρο». Ποια TCP flags ενεργοποιεί;",
     "options": [
      "SYN, ACK",
      "FIN, PSH, URG",
      "Μόνο RST",
      "Κανένα"
     ],
     "correct": 1,
     "note": "Το «Κανένα» είναι το NULL scan (-sN)."
    },
    {
     "id": "z1.5",
     "text": "Γιατί οι προγραμματιστές μπερδεύουν το Halloween με τα Χριστούγεννα;",
     "options": [
      "Επειδή OCT 31 == DEC 25",
      "Επειδή και τα δύο πέφτουν σε release freeze",
      "Επειδή και τα δύο τελειώνουν σε production incident",
      "Επειδή το 31 και το 25 είναι πρώτοι αριθμοί"
     ],
     "correct": 0,
     "note": "Το 31 στο οκταδικό είναι 25 στο δεκαδικό. Και, για την ιστορία, το 25 δεν είναι πρώτος."
    },
    {
     "id": "z1.6",
     "text": "Τα πρώτα μουσικά όργανα που παίχτηκαν ποτέ στο διάστημα, μια φυσαρμόνικα και κουδουνάκια στο Gemini 6 το 1965, έπαιξαν ποιο τραγούδι;",
     "options": [
      "Silent Night",
      "Space Oddity",
      "White Christmas",
      "Jingle Bells"
     ],
     "correct": 3,
     "note": "Οι Schirra και Stafford ανέφεραν πρώτα στο Mission Control ένα «UFO» με πιλότο ντυμένο στα κόκκινα, και μετά έπαιξαν το Jingle Bells με όργανα που είχαν περάσει κρυφά στο σκάφος."
    }
   ]
  },
  {
   "id": "r2",
   "title": "Γύρος 2",
   "subtitle": "Ιστορία του dev & tech",
   "time": 30,
   "questions": [
    {
     "id": "z2.1",
     "text": "Το 1947, στον υπολογιστή Harvard Mark II, βρέθηκε το πρώτο «πραγματικό» bug, κολλημένο με σελοτέιπ στο ημερολόγιο λειτουργίας. Τι ήταν;",
     "options": [
      "Μια κατσαρίδα",
      "Ένας σκόρος",
      "Μια αράχνη",
      "Ένα ποντικάκι"
     ],
     "correct": 1,
     "note": "Η Grace Hopper έκανε διάσημη την ιστορία. Η σελίδα με τον σκόρο βρίσκεται σήμερα στο Smithsonian."
    },
    {
     "id": "z2.2",
     "text": "Σε πόσες μέρες έγραψε ο Brendan Eich το πρώτο prototype της JavaScript, το 1995;",
     "options": [
      "3",
      "10",
      "30",
      "100"
     ],
     "correct": 1,
     "note": "Αρχικά λεγόταν Mocha, μετά LiveScript, και τελικά JavaScript για λόγους marketing."
    },
    {
     "id": "z2.3",
     "text": "Γιατί ο Linus Torvalds έφτιαξε το Git το 2005;",
     "options": [
      "Του το ζήτησε το GitHub",
      "Ο Linux kernel έφευγε από το SVN",
      "Ανακλήθηκε η δωρεάν άδεια του BitKeeper",
      "Για να ανταγωνιστεί τη Microsoft"
     ],
     "correct": 2,
     "note": "Η πρώτη έκδοση ήταν έτοιμη μέσα σε λίγες μέρες. Το GitHub ήρθε το 2008."
    },
    {
     "id": "z2.4",
     "text": "Από πού πήρε το όνομά της η Python;",
     "options": [
      "Από τον Πύθωνα των Δελφών",
      "Από το φίδι",
      "Από τους Monty Python",
      "Είναι ακρωνύμιο"
     ],
     "correct": 2,
     "note": "Ο Guido van Rossum διάβαζε τα σενάρια του Monty Python's Flying Circus όταν ξεκίνησε τη γλώσσα."
    },
    {
     "id": "z2.5",
     "text": "Ποιο ήταν το πρώτο μήνυμα που στάλθηκε ποτέ στο ARPANET, το 1969;",
     "options": [
      "HELLO",
      "LO",
      "LOGIN",
      "TEST"
     ],
     "correct": 1,
     "note": "Ήθελαν να γράψουν LOGIN, αλλά το σύστημα κράσαρε μετά από δύο γράμματα."
    },
    {
     "id": "z2.6",
     "text": "Το τιμόνι στο λογότυπο του Kubernetes έχει 7 ακτίνες. Γιατί;",
     "options": [
      "Οι ιδρυτές ήταν 7",
      "Από την Seven of Nine του Star Trek",
      "Τα 7 layers του OSI",
      "Το 7 είναι ο τυχερός αριθμός της Google"
     ],
     "correct": 1,
     "note": "Το αρχικό κωδικό όνομα στη Google ήταν «Project Seven». Και φυσικά, Kubernetes = κυβερνήτης."
    }
   ]
  },
  {
   "id": "r3",
   "title": "Γύρος 3",
   "subtitle": "Xmas × Code",
   "time": 30,
   "questions": [
    {
     "id": "z3.1",
     "text": "Τι τυπώνει;",
     "code": "console.log(\"🎄\".length);",
     "time": 40,
     "options": [
      "1",
      "2",
      "4",
      "undefined"
     ],
     "correct": 1,
     "note": "Το 🎄 (U+1F384) είναι εκτός BMP, άρα σε UTF-16 πιάνει δύο code units (surrogate pair)."
    },
    {
     "id": "z3.2",
     "text": "Τι τυπώνει η Python;",
     "code": "print(\"Ho\" * 3)",
     "time": 40,
     "options": [
      "Ho Ho Ho",
      "HoHoHo",
      "TypeError",
      "Ho3"
     ],
     "correct": 1,
     "note": "Το * σε string το επαναλαμβάνει, χωρίς κενά."
    },
    {
     "id": "z3.3",
     "text": "Ο Άγιος Βασίλης ταξινομεί ημερομηνίες του Δεκεμβρίου σε JavaScript. Τι παίρνει;",
     "code": "[25, 1, 10, 3].sort()",
     "time": 40,
     "options": [
      "[1, 3, 10, 25]",
      "[1, 10, 25, 3]",
      "[25, 10, 3, 1]",
      "[25, 1, 10, 3]"
     ],
     "correct": 1,
     "note": "Χωρίς compare function, το sort() συγκρίνει τα στοιχεία ως strings. Σωστά: .sort((a, b) => a - b)"
    },
    {
     "id": "z3.4",
     "text": "Το 🎃 είναι το U+1F383. Ποιο emoji είναι το αμέσως επόμενο, το U+1F384;",
     "options": [
      "🎅",
      "🎁",
      "🎄",
      "⛄"
     ],
     "correct": 2,
     "note": "Halloween και Χριστούγεννα, γείτονες και στο Unicode. Το 🎅 είναι το U+1F385."
    },
    {
     "id": "z3.5",
     "text": "Ο server του Αγίου Βασίλη ξέρει ποιος είσαι, αλλά είσαι στη λίστα με τα άτακτα παιδιά. Ποιο status code παίρνεις όταν ζητάς δώρα;",
     "options": [
      "401 Unauthorized",
      "403 Forbidden",
      "404 Not Found",
      "418 I'm a teapot"
     ],
     "correct": 1,
     "note": "401 = δεν ξέρουμε ποιος είσαι. 403 = ξέρουμε ποιος είσαι, και η απάντηση είναι όχι."
    },
    {
     "id": "z3.6",
     "text": "Ο Άγιος Βασίλης έκανε κατά λάθος commit και push τη λίστα με τα άτακτα παιδιά σε public repo. Ποια εντολή λύνει το πρόβλημα;",
     "options": [
      "git revert HEAD",
      "git reset --hard HEAD~1",
      "git commit --amend",
      "Καμία: ό,τι έγινε push είναι πλέον δημόσιο"
     ],
     "correct": 3,
     "note": "Το revert κρατά τη λίστα στο history, και ένα force push δεν σβήνει clones, forks και caches. Θεώρησέ το διαρροή."
    }
   ]
  }
 ],
 "tiebreaker": {
  "id": "ztb",
  "text": "Σε ποια χρονιά στάλθηκε το πρώτο email ανάμεσα σε δύο υπολογιστές, από τον Ray Tomlinson;",
  "answer": 1971,
  "time": 30,
  "note": "Ο Tomlinson διάλεξε το @ για να χωρίσει τον χρήστη από τον υπολογιστή."
 }
};
// Σειρά της βραδιάς. 'quiz' = όλοι οι γύροι + tiebreaker (αν χρειαστεί) + τελική κατάταξη.
window.POLL_CONFIG.flow = ['q1a', 'q1b', 'q1c', 'q2', 'q3', 'q4', 'quiz'];

// Όλα τα βήματα με τη σειρά: {qid, phase, kind}
window.POLL_STEPS = function () {
  const C = window.POLL_CONFIG, out = [];
  (C.flow || C.questions.map(q => q.id)).forEach(f => {
    if (f !== 'quiz') { out.push({ qid: f, phase: null, kind: 'poll' }); return; }
    const race = C.quiz.mode === 'race';
    C.quiz.rounds.forEach((r, i) => {
      out.push({ qid: r.id, phase: 'intro', kind: 'intro', round: i });
      if (race) { out.push({ qid: r.id, phase: 'race', kind: 'race', round: i }); out.push({ qid: r.id, phase: 'review', kind: 'review', round: i }); }
      else r.questions.forEach(q => { out.push({ qid: q.id, phase: 'open', kind: 'quiz', round: i }); out.push({ qid: q.id, phase: 'reveal', kind: 'quiz', round: i }); });
      out.push({ qid: 'b' + (i + 1), phase: 'board', kind: 'board', round: i });
    });
    out.push({ qid: C.quiz.tiebreaker.id, phase: 'open', kind: 'tb' }); out.push({ qid: C.quiz.tiebreaker.id, phase: 'reveal', kind: 'tb' });
    out.push({ qid: 'final', phase: 'board', kind: 'final' });
    out.push({ qid: 'recap', phase: 'review', kind: 'recap' });
  });
  return out;
};
// Βρες ερώτηση quiz: {q, round, index}
window.QUIZ_Q = function (qid) {
  const Z = window.POLL_CONFIG.quiz; if (qid === Z.tiebreaker.id) return { q: Z.tiebreaker, round: null, index: 0, tb: true };
  for (const [ri, r] of Z.rounds.entries()) { const k = r.questions.findIndex(q => q.id === qid); if (k >= 0) return { q: r.questions[k], round: r, ri, index: k, time: r.questions[k].time || r.time }; }
  return null;
};
// Βαθμολογία: σωστή = 100 + έως 50 για ταχύτητα. Joker (1 ανά γύρο) = διπλοί πόντοι.
// Απάντηση quiz: "A".."D" (+ "!" για joker). Μετράει η πρώτη απάντηση κάθε ομάδας, μέσα στον χρόνο.
window.QUIZ_SCORE = function (answers, opened, hidden, liveQid) {
  const Z = window.POLL_CONFIG.quiz, teams = new Map(), hid = hidden || new Set();
  const team = dev => { if (!teams.has(dev)) teams.set(dev, { dev, name: '', total: 0, last: 0, rounds: [0, 0, 0], jokers: new Set(), correct: 0, answered: 0, tb: null }); return teams.get(dev); };
  answers.filter(a => a.qid === 'team' && !hid.has(a.id) && a.device).forEach(a => { team(a.device).name = String(a.text).slice(0, 30); });
  const first = new Map();
  answers.forEach(a => { if (!/^z/.test(a.qid) || hid.has(a.id) || !a.device) return; const k = a.qid + '|' + a.device; if (!first.has(k)) first.set(k, a); });
  // ποιες απαντήσεις μετράνε και από πότε μετράει ο χρόνος τους
  const starts = new Map();   // key qid|dev -> t0
  Object.keys(opened || {}).forEach(q => { const i = window.QUIZ_Q(q); if (i && !i.tb && q !== liveQid) first.forEach((a, k) => { if (a.qid === q) starts.set(k, Date.parse(opened[q])); }); });
  Z.rounds.forEach((r, ri) => { if (!opened || !opened[r.id]) return; const t0 = Date.parse(opened[r.id]), ids = new Set(r.questions.map(q => q.id)), byDev = new Map();
    first.forEach((a, k) => { if (ids.has(a.qid)) { if (!byDev.has(a.device)) byDev.set(a.device, []); byDev.get(a.device).push([k, a]); } });
    byDev.forEach(list => { list.sort((x, y) => String(x[1].created_at).localeCompare(String(y[1].created_at))); let prev = t0;
      list.forEach(([k, a]) => { if (!starts.has(k) || starts.get(k) < t0) starts.set(k, prev); prev = Date.parse(a.created_at); }); }); });
  let lastT = 0, lastQ = null; first.forEach((a, k) => { if (starts.has(k) && Date.parse(a.created_at) > lastT) { lastT = Date.parse(a.created_at); lastQ = a.qid; } });
  for (const [k, a] of first) {
    if (!starts.has(k)) continue;
    { const qid = a.qid, info = window.QUIZ_Q(qid), t0 = starts.get(k), dur = info.time * 1000;
      const tm = team(a.device), dt = Date.parse(a.created_at) - t0; tm.answered++; tm.done = (tm.done || 0) + 1; tm.lastAt = Math.max(tm.lastAt || 0, Date.parse(a.created_at));
      if (!(dt <= dur + 3000)) continue;
      const pick = 'ABCD'.indexOf(String(a.text).charAt(0)); let joker = String(a.text).includes('!');
      if (joker) { if (tm.jokers.has(info.ri)) joker = false; else tm.jokers.add(info.ri); }
      if (pick !== info.q.correct) continue;
      let pts = Z.points + Math.round(Z.speedBonus * Math.max(0, 1 - Math.max(0, dt) / dur)); if (joker) pts *= 2;
      tm.total += pts; tm.rounds[info.ri] += pts; tm.correct++; if (qid === lastQ) tm.last = pts;
    }
  }
  const tb = window.POLL_CONFIG.quiz.tiebreaker;
  for (const a of first.values()) if (a.qid === tb.id) { const n = parseFloat(String(a.text).replace(',', '.')); if (isFinite(n)) team(a.device).tb = n; }
  const list = [...teams.values()].filter(t => t.answered || t.name).map(t => ({ ...t, name: t.name || ('Ομάδα ' + t.dev.slice(0, 4).toUpperCase()) }));
  list.sort((a, b) => b.total - a.total || ((a.tb == null) - (b.tb == null)) || (a.tb != null && b.tb != null ? Math.abs(a.tb - tb.answer) - Math.abs(b.tb - tb.answer) : 0) || a.name.localeCompare(b.name));
  return list;
};
