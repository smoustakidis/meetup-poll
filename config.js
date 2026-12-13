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
  questions: [
    { id: 'q1', text: 'Με τι ασχολείσαι;', hint: 'π.χ. backend σε Java, φοιτητής πληροφορικής, data analyst…', maxAnswers: 1, categories: [
      ['Backend', ['backend developer', 'server-side προγραμματισμός', 'APIs και βάσεις δεδομένων', 'Python Django backend', 'C# ASP.NET', 'Java Spring', 'microservices']],
      ['Frontend & Web', ['frontend developer', 'κατασκευή ιστοσελίδων', 'JavaScript και CSS', 'React ή Vue', 'web development', 'full stack web', 'WordPress sites']],
      ['Mobile', ['mobile developer', 'εφαρμογές για κινητά', 'Flutter', 'Android apps', 'iOS εφαρμογές Swift']],
      ['Data & Machine Learning', ['data science', 'ανάλυση δεδομένων', 'μηχανική μάθηση', 'τεχνητή νοημοσύνη και LLMs', 'deep learning', 'data engineering pipelines', 'BI και dashboards']],
      ['DevOps, Cloud & Security', ['DevOps', 'cloud υποδομές AWS Azure', 'δίκτυα και servers', 'κυβερνοασφάλεια', 'Linux sysadmin', 'Kubernetes και Docker', 'SRE']],
      ['Embedded, IoT & Ρομποτική', ['embedded systems', 'Arduino και αισθητήρες', 'firmware σε C', 'ρομποτική', 'IoT συσκευές', 'μικροελεγκτές']],
      ['QA & Testing', ['software tester', 'ποιοτικός έλεγχος λογισμικού', 'αυτοματοποιημένα tests', 'QA engineer', 'Selenium Playwright Cypress']],
      ['Φοιτητές & έρευνα', ['φοιτητής', 'σπουδάζω πληροφορική', 'μεταπτυχιακός φοιτητής', 'ερευνητής στο πανεπιστήμιο', 'υποψήφιος διδάκτορας', 'καθηγητής πληροφορικής']],
      ['Μη τεχνικός ρόλος', ['product manager', 'UI UX designer', 'project manager', 'διοίκηση εταιρείας', 'marketing', 'recruiter', 'επιχειρηματίας']],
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
