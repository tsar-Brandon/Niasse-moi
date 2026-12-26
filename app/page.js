"use client";

import { useEffect, useMemo, useState } from "react";

const PROFILS_DEMO = [
  {
    id: 1,
    nom: "Aïcha, 24",
    ville: "Douala",
    quartier: "Bonapriso",
    bio: "Passionnée de musique afrobeat, cuisine et voyages.",
    interets: ["Afrobeat", "Cuisine", "Voyage"],
    avatar: "👩🏾‍🦱",
  },
  {
    id: 2,
    nom: "Kévin, 27",
    ville: "Yaoundé",
    quartier: "Bastos",
    bio: "Développeur web, fan de football et de sorties entre amis.",
    interets: ["Tech", "Football", "Cinéma"],
    avatar: "👨🏾‍💻",
  },
  {
    id: 3,
    nom: "Carole, 25",
    ville: "Douala",
    quartier: "Akwa",
    bio: "Entrepreneure dans la mode. Toujours partante pour un bon café.",
    interets: ["Mode", "Café", "Photographie"],
    avatar: "👩🏾",
  },
  {
    id: 4,
    nom: "Boris, 29",
    ville: "Yaoundé",
    quartier: "Mvog-Mbi",
    bio: "Ingénieur civil, amateur de randonnée et de lecture.",
    interets: ["Randonnée", "Lecture", "Sport"],
    avatar: "🧔🏾",
  },
  {
    id: 5,
    nom: "Nadine, 23",
    ville: "Bafoussam",
    quartier: "Tamdja",
    bio: "Étudiante en droit, calme, sérieuse et souriante.",
    interets: ["Droit", "Musique", "Danse"],
    avatar: "👧🏾",
  },
  {
    id: 6,
    nom: "Stéphane, 28",
    ville: "Kribi",
    quartier: "Centre",
    bio: "Amoureux de la plage, de la nature et des grillades.",
    interets: ["Plage", "Cuisine", "Nature"],
    avatar: "🧑🏾‍🦱",
  },
];

export default function Home() {
  const [onglet, setOnglet] = useState("decouvrir");
  const [villeFiltre, setVilleFiltre] = useState("Toutes");
  const [recherche, setRecherche] = useState("");
  const [likes, setLikes] = useState([]);
  const [passes, setPasses] = useState([]);
  const [messages, setMessages] = useState({});
  const [profilActifId, setProfilActifId] = useState(null);
  const [texteMessage, setTexteMessage] = useState("");
  const [nouveauMatch, setNouveauMatch] = useState(null);

  useEffect(() => {
    try {
      const savedLikes = localStorage.getItem("kmerlove_likes");
      const savedMessages = localStorage.getItem("kmerlove_messages");
      if (savedLikes) setLikes(JSON.parse(savedLikes));
      if (savedMessages) setMessages(JSON.parse(savedMessages));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("kmerlove_likes", JSON.stringify(likes));
    } catch {}
  }, [likes]);

  useEffect(() => {
    try {
      localStorage.setItem("kmerlove_messages", JSON.stringify(messages));
    } catch {}
  }, [messages]);

  const profilsDisponibles = useMemo(() => {
    return PROFILS_DEMO.filter((p) => {
      if (likes.includes(p.id) || passes.includes(p.id)) return false;
      const matchVille = villeFiltre === "Toutes" || p.ville === villeFiltre;
      const matchTexte =
        p.nom.toLowerCase().includes(recherche.toLowerCase()) ||
        p.bio.toLowerCase().includes(recherche.toLowerCase());
      return matchVille && matchTexte;
    });
  }, [likes, passes, villeFiltre, recherche]);

  const matchedProfiles = useMemo(() => {
    return PROFILS_DEMO.filter((p) => likes.includes(p.id));
  }, [likes]);

  const profilCourant = profilsDisponibles[0] || null;
  const profilDiscussion =
    matchedProfiles.find((p) => p.id === profilActifId) ||
    matchedProfiles[0] ||
    null;

  const aimerProfil = (profil) => {
    if (!likes.includes(profil.id)) {
      setLikes((prev) => [...prev, profil.id]);
      setNouveauMatch(profil);
      setProfilActifId(profil.id);
    }
  };

  const passerProfil = (id) => {
    setPasses((prev) => [...prev, id]);
  };

  const envoyerMessage = (e) => {
    e.preventDefault();
    if (!profilDiscussion || !texteMessage.trim()) return;

    const nouveau = {
      id: Date.now(),
      auteur: "moi",
      texte: texteMessage.trim(),
      heure: new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => ({
      ...prev,
      [profilDiscussion.id]: [...(prev[profilDiscussion.id] || []), nouveau],
    }));
    setTexteMessage("");
  };

  const reinitialiser = () => {
    setLikes([]);
    setPasses([]);
    setNouveauMatch(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-pink-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-rose-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💖</span>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-rose-600">
                KmerLove
              </h1>
              <p className="text-[11px] text-slate-500">
                Rencontres au Cameroun
              </p>
            </div>
          </div>

          <nav className="flex gap-2">
            <button
              type="button"
              onClick={() => setOnglet("decouvrir")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                onglet === "decouvrir"
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-700 hover:bg-rose-100"
              }`}
            >
              Découvrir
            </button>
            <button
              type="button"
              onClick={() => setOnglet("matchs")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                onglet === "matchs"
                  ? "bg-rose-600 text-white"
                  : "bg-rose-50 text-rose-700 hover:bg-rose-100"
              }`}
            >
              Matchs ({matchedProfiles.length})
            </button>
          </nav>
        </div>
      </header>

      {nouveauMatch && (
        <div className="mx-auto mt-4 max-w-md px-4">
          <div className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-600 p-4 text-white shadow-lg">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-100">
                C&apos;est un Match !
              </p>
              <p className="text-sm font-bold">
                Vous avez matché avec {nouveauMatch.nom}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnglet("matchs");
                  setNouveauMatch(null);
                }}
                className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-rose-600"
              >
                Écrire
              </button>
              <button
                type="button"
                onClick={() => setNouveauMatch(null)}
                className="rounded-xl bg-rose-700 px-2.5 py-1.5 text-xs"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-4xl px-4 py-6">
        {onglet === "decouvrir" ? (
          <div className="mx-auto max-w-md space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                placeholder="Rechercher un prénom ou centre d'intérêt..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-rose-500"
              />
              <select
                value={villeFiltre}
                onChange={(e) => setVilleFiltre(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-rose-500"
              >
                <option value="Toutes">Toutes</option>
                <option value="Douala">Douala</option>
                <option value="Yaoundé">Yaoundé</option>
                <option value="Bafoussam">Bafoussam</option>
                <option value="Kribi">Kribi</option>
              </select>
            </div>

            {profilCourant ? (
              <div className="overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-xl">
                <div className="flex h-64 flex-col items-center justify-center bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400 text-white">
                  <span className="text-7xl">{profilCourant.avatar}</span>
                  <span className="mt-3 rounded-full bg-black/20 px-3 py-1 text-xs font-medium">
                    📍 {profilCourant.ville} • {profilCourant.quartier}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {profilCourant.nom}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {profilCourant.bio}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {profilCourant.interets.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => passerProfil(profilCourant.id)}
                      className="rounded-2xl border border-slate-200 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                    >
                      ✕ Passer
                    </button>
                    <button
                      type="button"
