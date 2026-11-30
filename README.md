# Larissa Devs Meetup — Live Poll

Ζωντανές ερωτήσεις για το κοινό: σκανάρουν QR, απαντούν ελεύθερα από το κινητό, και η οθόνη ομαδοποιεί τις απαντήσεις με AI που τρέχει μέσα στον browser (multilingual-e5-small, transformers.js).

- `index.html` — σελίδα κινητού
- `screen.html` — οθόνη / projector (`?admin=ΚΩΔΙΚΟΣ` για να αλλάζεις ερωτήσεις με ← →)
- `config.js` — ερωτήσεις, κωδικός meetup (`session`), Supabase
- `schema.sql` — βάση στο Supabase
- `?demo=1` σε οποιαδήποτε σελίδα: δοκιμαστική λειτουργία χωρίς βάση (`screen.html?demo=1&sim=1` με ψεύτικο κοινό)
