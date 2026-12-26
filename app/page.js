"use client";

import React, { useState } from "react";
import { Heart, X, MessageCircle, MapPin, ShieldCheck, Crown, Send, User } from "lucide-react";

const PROFILES = [
  {
    id: 1,
    name: "Clarisse",
    age: 24,
    city: "Douala",
    quartier: "Bonapriso",
    bio: "Entrepreneure dans la mode. J'aime les sorties au bord de l'eau et les discussions sincères.",
    verified: true,
    vip: true,
    color: "from-rose-500 to-orange-400",
    interests: ["Mode", "Voyages", "Cuisine"],
  },
  {
    id: 2,
    name: "Mireille",
    age: 26,
    city: "Yaoundé",
    quartier: "Bastos",
    bio: "Ingénieure logiciel. À la recherche d'une relation sérieuse basée sur le respect et l'ambition.",
    verified: true,
    vip: false,
    color: "from-purple-600 to-pink-500",
    interests: ["Tech", "Lecture", "Sport"],
  },
  {
    id: 3,
    name: "Sandra",
    age: 23,
    city: "Kribi",
    quartier: "Centre",
    bio: "Amoureuse de la plage et de la musique acoustique. Viens découvrir les chutes de la Lobé !",
    verified: true,
    vip: true,
    color: "from-amber-500 to-rose-500",
    interests: ["Plage", "Musique", "Photographie"],
  },
  {
    id: 4,
    name: "Priscille",
    age: 27,
    city: "Bafoussam",
    quartier: "Tamdja",
    bio: "Pharmacienne. Calme, posée et toujours prête pour un bon restaurant le week-end.",
    verified: false,
    vip: false,
    color: "from-emerald-500 to-teal-600",
    interests: ["Gastronomie", "Cinéma", "Nature"],
  },
  {
    id: 5,
    name: "Naomie",
    age: 25,
    city: "Douala",
    quartier: "Akwa",
    bio: "Marketing digital. Passionnée de danse et d'art contemporain.",
    verified: true,
    vip: false,
    color: "from-indigo-500 to-rose-500",
    interests: ["Danse", "Art", "Business"],
  },
];

export default function DatingApp() {
  const [selectedCity, setSelectedCity] = useState("Toutes");
  const [likedIds, setLikedIds] = useState([]);
  const [passedIds, setPassedIds] = useState([]);
  const [activeTab, setActiveTab] = useState("discover");
  const [chatTarget, setChatTarget] = useState(null);
  const [messages, setMessages] = useState({});
  const [inputMsg, setInputMsg] = useState("");

  const cities = ["Toutes", "Douala", "Yaoundé", "Kribi", "Bafoussam"];

  const visibleProfiles = PROFILES.filter((p) => {
    const cityMatch = selectedCity === "Toutes" || p.city === selectedCity;
    const notInteracted = !likedIds.includes(p.id) && !passedIds.includes(p.id);
    return cityMatch && notInteracted;
  });

  const matchedProfiles = PROFILES.filter((p) => likedIds.includes(p.id));

  const handleLike = (id) => {
    setLikedIds((prev) => [...prev, id]);
  };

  const handlePass = (id) => {
    setPassedIds((prev) => [...prev, id]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || !chatTarget) return;

    const currentMsgs = messages[chatTarget.id] || [];
    setMessages({
      ...messages,
      [chatTarget.id]: [
        ...currentMsgs,
        { sender: "me", text: inputMsg, time: "À l'instant" },
      ],
    });
    setInputMsg("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col justify-between relative">
        
        {/* Header */}
        <header className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="bg-rose-600 p-2 rounded-xl text-white">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Niasse<span className="text-rose-600">-moi</span>
            </span>
          </div>
          <button
            onClick={() => setActiveTab("vip")}
            className="flex items-center gap-1.5 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-amber-200 transition"
          >
            <Crown className="w-4 h-4 text-amber-600" />
            Pass VIP
          </button>
        </header>

        {/* Contenu Principal */}
        <main className="flex-1 p-4 overflow-y-auto">
          {activeTab === "discover" && (
            <div className="space-y-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                      selectedCity === city
                        ? "bg-rose-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>

              {visibleProfiles.length > 0 ? (
                <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-white">
                  <div
                    className={`h-80 bg-gradient-to-br ${visibleProfiles[0].color} flex flex-col justify-between p-5 text-white relative`}
                  >
                    <div className="flex justify-between items-start">
                      {visibleProfiles[0].verified && (
                        <span className="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-xs flex items-center gap-1 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          Profil vérifié
                        </span>
                      )}
                      {visibleProfiles[0].vip && (
                        <span className="bg-amber-500 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <Crown className="w-3 h-3" /> VIP
                        </span>
                      )}
                    </div>

                    <div className="my-auto mx-auto bg-white/20 backdrop-blur-sm p-6 rounded-full">
                      <User className="w-16 h-16 text-white" />
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold">
                        {visibleProfiles[0].name}, {visibleProfiles[0].age}
                      </h2>
                      <p className="text-sm text-white/90 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-4 h-4" />
                        {visibleProfiles[0].quartier}, {visibleProfiles[0].city}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {visibleProfiles[0].bio}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {visibleProfiles[0].interests.map((tag) => (
                        <span
                          key={tag}
                          className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-center gap-6 pt-2">
                      <button
                        onClick={() => handlePass(visibleProfiles[0].id)}
                        className="w-14 h-14 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 hover:text-slate-700 transition shadow-sm"
                        aria-label="Passer"
                      >
                        <X className="w-7 h-7" />
                      </button>
                      <button
                        onClick={() => handleLike(visibleProfiles[0].id)}
                        className="w-14 h-14 rounded-full bg-rose-600 text-white flex items-center justify-center hover:bg-rose-700 transition shadow-md shadow-rose-200"
                        aria-label="Aimer"
                      >
                        <Heart className="w-7 h-7 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 px-4 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <p className="text-slate-600 font-medium">
                    Plus aucun profil disponible pour cette sélection.
                  </p>
                  <button
                    onClick={() => {
                      setPassedIds([]);
                      setSelectedCity("Toutes");
                    }}
                    className="mt-4 bg-rose-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-rose-700 transition"
                  >
                    Réinitialiser les profils
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Onglet Matchs & Messagerie */}
          {activeTab === "matches" && !chatTarget && (
            <div className="space-y-4">
              <h2 className="font-bold text-lg text-slate-800">
                Vos coups de cœur ({matchedProfiles.length})
              </h2>
              {matchedProfiles.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-10">
                  Vous n'avez pas encore liké de profil. Retournez sur Découvrir !
                </p>
              ) : (
                <div className="space-y-2">
                  {matchedProfiles.map((profile) => (
                    <div
                      key={profile.id}
