// Ρυθμίσεις — αυτό είναι το μόνο αρχείο που αλλάζεις.
window.POLL_CONFIG = {
  // Supabase (το publishable key είναι φτιαγμένο για να είναι δημόσιο). Κενά = δοκιμαστική λειτουργία.
  supabaseUrl: 'https://jglekcldnlqwhqlmrrxp.supabase.co',
  supabaseAnonKey: 'sb_publishable_D0xDYW1xtQVCbFzu0OJgeg_zlmQ7iOk',

  // Κωδικός του meetup. Άλλαξέ τον σε κάθε meetup για να ξεκινάει καθαρό.
  session: 'larissa-devs-01',
  title: 'Larissa Devs Meetup',

  // Η δημόσια διεύθυνση της σελίδας του κινητού (για το QR). Κενό = αυτόματα.
  publicUrl: '',

  // Οι ερωτήσεις: ελεύθερο κείμενο, το AI της οθόνης τις ομαδοποιεί.
  // maxAnswers: πόσες απαντήσεις μπορεί να στείλει ο καθένας στην ίδια ερώτηση (έως 3).
  questions: [
    { id: 'q1', text: 'Με τι ασχολείσαι;', hint: 'π.χ. backend σε Java, φοιτητής πληροφορικής, data analyst…', maxAnswers: 1 },
    { id: 'q2', text: 'Για τι θα ήθελες να ακούσεις στην επόμενη ομιλία;', hint: 'π.χ. LLM agents σε production, Kubernetes, security…', maxAnswers: 3 },
    { id: 'q3', text: 'Ποιο εργαλείο ή τεχνολογία σε ενθουσίασε τελευταία;', hint: 'π.χ. Claude Code, Bun, Rust, n8n…', maxAnswers: 2 },
    { id: 'q4', text: 'Θα έδινες κι εσύ μια ομιλία; Για ποιο θέμα;', hint: 'π.χ. «ναι, για testing σε Python» ή «όχι ακόμα»', maxAnswers: 1 },
  ],
};
