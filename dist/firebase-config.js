// Firebase-webappens konfiguration (Firebase-konsol > Projektindstillinger > Dine apps > TeoriBoost web).
// Den er ikke en hemmelighed: den navngiver projektet; adgang styres af firebase/firestore.rules.
// Sæt den til null for at slå login og synkronisering fra (appen er så kun lokal, som før).

// På den live side kører Googles loginvindue på vores eget domæne (vercel.json sender /__/auth/ videre til
// teoriboost.firebaseapp.com), så browsere, der afbryder vinduer på tværs af sites, stadig lader det svare.
// Firebase bruger altid https til dette, så andre steder (localhost) beholder projektets eget domæne.
const OWN_DOMAINS = ['app.teoriboost.dk', 'teoriboost.vercel.app'];
const here = globalThis.location?.hostname;

// De åbne kopier af holdet har slet ingen login (16. nov. 2026): fremskridt bliver på enheden, og introduktionen springer loginsiden over.
const OPEN_HOSTS = ['teoriboost.vercel.app', 'teoriboost-team.web.app', 'teoriboost-team.firebaseapp.com'];

export const FIREBASE_CONFIG = OPEN_HOSTS.includes(here) ? null : {
  apiKey: 'AIzaSyBB4xXyecXDgo63-0Ai2OLK2vEpypontgQ',
  authDomain: OWN_DOMAINS.includes(here) ? here : 'teoriboost.firebaseapp.com',
  projectId: 'teoriboost',
  storageBucket: 'teoriboost.firebasestorage.app',
  messagingSenderId: '440103435369',
  appId: '1:440103435369:web:2c6e7c2c4fd00cca2bf6f8',
};
