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
