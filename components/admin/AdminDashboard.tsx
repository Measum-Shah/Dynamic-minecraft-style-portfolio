"use client";

import React, { useState } from "react";
import { Lock, LogOut, Plus, Trash2, Check, Mail, MapPin, Package, Briefcase } from "lucide-react";
import type {
  ProjectDTO,
  CaseStudyDTO,
  ContactMessageDTO,
  ExperienceDTO,
} from "@/lib/db/queries";
import {
  adminLogin,
  adminLogout,
  createProject,
  deleteProject,
  createCaseStudy,
  deleteCaseStudy,
  markMessageRead,
  deleteMessage,
  createExperience,
  deleteExperience,
} from "@/app/actions";

export function AdminLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await adminLogin(password);
    if (!res.ok) {
      setError(res.error || "Access denied.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] flex items-center justify-center p-4 pointer-events-auto">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm bg-zinc-950 border-2 border-amber-500/50 p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center gap-2 text-amber-400">
          <Lock className="w-5 h-5" />
          <h1
            className="text-base font-bold uppercase"
            style={{ fontFamily: "var(--font-pixel), monospace" }}
          >
            Cave Vault Access
          </h1>
        </div>
        <p className="text-xs text-zinc-400">
          Enter the admin password from <code className="text-amber-300">.env.local</code> to manage projects, case studies, and pigeon messages.
        </p>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin password"
          className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-400 px-3 py-2 text-sm text-white outline-none"
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-amber-400 text-black text-xs font-bold uppercase hover:bg-amber-300 cursor-pointer"
          style={{ fontFamily: "var(--font-pixel), monospace" }}
        >
          {loading ? "Unlocking..." : "Unlock Vault"}
        </button>
      </form>
    </div>
  );
}

export function AdminDashboard({
  projects,
  caseStudies,
  messages,
  experiences,
}: {
  projects: ProjectDTO[];
  caseStudies: CaseStudyDTO[];
  messages: ContactMessageDTO[];
  experiences: ExperienceDTO[];
}) {
  const [tab, setTab] = useState<"projects" | "experience" | "case-studies" | "messages">("projects");

  // Project form state
  const [pTitle, setPTitle] = useState("");
  const [pDesc, setPDesc] = useState("");
  const [pTech, setPTech] = useState("");
  const [pLive, setPLive] = useState("");
  const [pGithub, setPGithub] = useState("");
  const [pRarity, setPRarity] = useState("gold");
  const [pImages, setPImages] = useState<string[]>([]);
  const [pImageUrlInput, setPImageUrlInput] = useState("");

  // Case study form state
  const [cTitle, setCTitle] = useState("");
  const [cLoc, setCLoc] = useState("");
  const [cX, setCX] = useState(50);
  const [cY, setCY] = useState(50);
  const [cDesc, setCDesc] = useState("");
  const [cChallenge, setCChallenge] = useState("");
  const [cSolution, setCSolution] = useState("");
  const [cResults, setCResults] = useState("");
  const [cTech, setCTech] = useState("");

  // Experience form state
  const [eRole, setERole] = useState("");
  const [eCompany, setECompany] = useState("");
  const [eLocation, setELocation] = useState("");
  const [ePeriod, setEPeriod] = useState("");
  const [eBullets, setEBullets] = useState("");

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createExperience({
      role: eRole,
      company: eCompany,
      location: eLocation,
      period: ePeriod,
      bullets: eBullets,
    });
    if (res.ok) {
      setERole("");
      setECompany("");
      setELocation("");
      setEPeriod("");
      setEBullets("");
    }
  };

  const handleProjectFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const dataUrls = await Promise.all(
      files.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ""));
            reader.readAsDataURL(file);
          })
      )
    );
    setPImages((prev) => [...prev, ...dataUrls.filter(Boolean)]);
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createProject({
      title: pTitle,
      description: pDesc,
      techStack: pTech,
      liveUrl: pLive,
      githubUrl: pGithub,
      chestRarity: pRarity,
      images: pImages,
    });
    if (res.ok) {
      setPTitle("");
      setPDesc("");
      setPTech("");
      setPLive("");
      setPGithub("");
      setPImages([]);
      setPImageUrlInput("");
    }
  };

  const handleAddCaseStudy = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await createCaseStudy({
      title: cTitle,
      locationName: cLoc,
      mapX: cX,
      mapY: cY,
      description: cDesc,
      challenge: cChallenge,
      solution: cSolution,
      results: cResults,
      technologies: cTech,
    });
    if (res.ok) {
      setCTitle("");
      setCLoc("");
      setCDesc("");
      setCChallenge("");
      setCSolution("");
      setCResults("");
      setCTech("");
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100 p-3 sm:p-6 md:p-8 pointer-events-auto overflow-x-hidden">
      <div className="max-w-5xl mx-auto space-y-5 md:space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="min-w-0">
            <h1
              className="text-lg sm:text-xl md:text-2xl text-amber-400 font-bold uppercase break-words"
              style={{ fontFamily: "var(--font-pixel), monospace" }}
            >
              Measum&apos;s Secret Cave Vault
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Add projects, plot new case studies on the map, and read pigeon messages.
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="/"
              className="text-xs px-3 py-2 border border-zinc-700 hover:border-amber-400 text-zinc-300"
            >
              View Portfolio
            </a>
            <button
              type="button"
              onClick={() => adminLogout()}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 bg-zinc-900 border border-zinc-700 hover:border-red-400 text-zinc-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("projects")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase border cursor-pointer ${
              tab === "projects"
                ? "bg-amber-400 text-black border-amber-300"
                : "bg-zinc-950 text-zinc-300 border-zinc-800"
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            Projects ({projects.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("experience")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase border cursor-pointer ${
              tab === "experience"
                ? "bg-amber-400 text-black border-amber-300"
                : "bg-zinc-950 text-zinc-300 border-zinc-800"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            Experience ({experiences.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("case-studies")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase border cursor-pointer ${
              tab === "case-studies"
                ? "bg-amber-400 text-black border-amber-300"
                : "bg-zinc-950 text-zinc-300 border-zinc-800"
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Case Studies ({caseStudies.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("messages")}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase border cursor-pointer ${
              tab === "messages"
                ? "bg-amber-400 text-black border-amber-300"
                : "bg-zinc-950 text-zinc-300 border-zinc-800"
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            Pigeon Inbox ({messages.length})
            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-red-500 text-white rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddProject}
              className="bg-zinc-950 border border-zinc-800 p-5 space-y-3"
            >
              <h2 className="text-sm font-bold text-amber-400 uppercase flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Treasure Project
              </h2>
              <input
                required
                value={pTitle}
                onChange={(e) => setPTitle(e.target.value)}
                placeholder="Project Title"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={3}
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                placeholder="Project Description"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <input
                required
                value={pTech}
                onChange={(e) => setPTech(e.target.value)}
                placeholder="Tech stack (comma-separated: Next.js, LangChain.js, MongoDB)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  value={pLive}
                  onChange={(e) => setPLive(e.target.value)}
                  placeholder="Live URL (optional)"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
                <input
                  value={pGithub}
                  onChange={(e) => setPGithub(e.target.value)}
                  placeholder="GitHub URL (optional)"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
              </div>
              <select
                value={pRarity}
                onChange={(e) => setPRarity(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              >
                <option value="gold">Gold Chest</option>
                <option value="diamond">Diamond Chest</option>
                <option value="emerald">Emerald Chest</option>
                <option value="netherite">Netherite Chest</option>
              </select>

              {/* Multi-Picture Attachment */}
              <div className="space-y-2 border border-zinc-800 bg-zinc-900/50 p-3">
                <label className="block text-xs text-amber-300 font-bold uppercase">
                  Attach Project Pictures (Multiple)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleProjectFiles}
                  className="block w-full text-xs text-zinc-300 file:mr-3 file:py-1.5 file:px-3 file:border-0 file:bg-amber-400 file:text-black file:font-bold file:cursor-pointer"
                />
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={pImageUrlInput}
                    onChange={(e) => setPImageUrlInput(e.target.value)}
                    placeholder="Or paste image URL..."
                    className="flex-1 bg-zinc-900 border border-zinc-700 px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (pImageUrlInput.trim()) {
                        setPImages((prev) => [...prev, pImageUrlInput.trim()]);
                        setPImageUrlInput("");
                      }
                    }}
                    className="px-3 py-1.5 bg-zinc-800 border border-zinc-600 text-xs text-amber-200 cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>
                {pImages.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {pImages.map((src, i) => (
                      <div key={i} className="relative w-14 h-10 border border-zinc-700">
                        <img
                          src={src}
                          alt={`Upload ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setPImages((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-600 text-white text-[10px] leading-none flex items-center justify-center rounded-full cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-amber-400 text-black text-xs font-bold uppercase cursor-pointer"
              >
                Save Project
              </button>
            </form>

            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="bg-zinc-950 border border-zinc-800 p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] uppercase text-amber-400">
                      {p.chestRarity} chest
                    </span>
                    <h3 className="text-sm font-bold text-white">{p.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{p.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    className="p-2 text-zinc-400 hover:text-red-400 cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {tab === "experience" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddExperience}
              className="bg-zinc-950 border border-zinc-800 p-5 space-y-3"
            >
              <h2 className="text-sm font-bold text-amber-400 uppercase flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Experience
              </h2>
              <input
                required
                value={eRole}
                onChange={(e) => setERole(e.target.value)}
                placeholder="Role (e.g. Full-Stack Developer)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  required
                  value={eCompany}
                  onChange={(e) => setECompany(e.target.value)}
                  placeholder="Company"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
                <input
                  value={eLocation}
                  onChange={(e) => setELocation(e.target.value)}
                  placeholder="Location (optional)"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
              </div>
              <input
                required
                value={ePeriod}
                onChange={(e) => setEPeriod(e.target.value)}
                placeholder="Period (e.g. Nov 2025 – Present)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <textarea
                rows={4}
                value={eBullets}
                onChange={(e) => setEBullets(e.target.value)}
                placeholder="Highlights / bullets (one per line)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-400 text-black text-xs font-bold uppercase cursor-pointer"
              >
                Save Experience
              </button>
            </form>

            <div className="space-y-3">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-zinc-950 border border-zinc-800 p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] uppercase text-amber-400">
                      {exp.period}
                    </span>
                    <h3 className="text-sm font-bold text-white">{exp.role}</h3>
                    <p className="text-xs text-zinc-400">
                      {exp.company}
                      {exp.location ? ` • ${exp.location}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteExperience(exp.id)}
                    className="p-2 text-zinc-400 hover:text-red-400 cursor-pointer"
                    title="Delete experience"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CASE STUDIES TAB */}
        {tab === "case-studies" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddCaseStudy}
              className="bg-zinc-950 border border-zinc-800 p-5 space-y-3"
            >
              <h2 className="text-sm font-bold text-amber-400 uppercase flex items-center gap-2">
                <Plus className="w-4 h-4" /> Add Case Study Pin
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  required
                  value={cTitle}
                  onChange={(e) => setCTitle(e.target.value)}
                  placeholder="Case Study Title"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
                <input
                  required
                  value={cLoc}
                  onChange={(e) => setCLoc(e.target.value)}
                  placeholder="Map Location Name"
                  className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
                />
              </div>

              {/* Mini-map coordinate picker */}
              <div>
                <p className="text-[11px] text-zinc-400 mb-1">
                  Click on the mini-map to set pin coordinates ({cX}%, {cY}%):
                </p>
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setCX(Math.round(((e.clientX - rect.left) / rect.width) * 100));
                    setCY(Math.round(((e.clientY - rect.top) / rect.height) * 100));
                  }}
                  className="relative h-28 bg-[#1c1610] border border-[#6b4827] cursor-crosshair"
                >
                  <div
                    style={{ left: `${cX}%`, top: `${cY}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-amber-400 rounded-full border border-white"
                  />
                </div>
              </div>

              <textarea
                required
                rows={2}
                value={cDesc}
                onChange={(e) => setCDesc(e.target.value)}
                placeholder="Summary description"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={2}
                value={cChallenge}
                onChange={(e) => setCChallenge(e.target.value)}
                placeholder="Challenge"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={2}
                value={cSolution}
                onChange={(e) => setCSolution(e.target.value)}
                placeholder="Solution"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={cResults}
                onChange={(e) => setCResults(e.target.value)}
                placeholder="Results (one per line)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <input
                value={cTech}
                onChange={(e) => setCTech(e.target.value)}
                placeholder="Technologies (comma-separated)"
                className="w-full bg-zinc-900 border border-zinc-700 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-400 text-black text-xs font-bold uppercase cursor-pointer"
              >
                Save Case Study
              </button>
            </form>

            <div className="space-y-3">
              {caseStudies.map((cs) => (
                <div
                  key={cs.id}
                  className="bg-zinc-950 border border-zinc-800 p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] uppercase text-amber-400">
                      {cs.locationName} ({cs.mapX}%, {cs.mapY}%)
                    </span>
                    <h3 className="text-sm font-bold text-white">{cs.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{cs.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCaseStudy(cs.id)}
                    className="p-2 text-zinc-400 hover:text-red-400 cursor-pointer"
                    title="Delete case study"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES TAB */}
        {tab === "messages" && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="bg-zinc-950 border border-zinc-800 p-8 text-center text-sm text-zinc-400">
                No pigeon scrolls have arrived yet.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`bg-zinc-950 border p-4 flex items-start justify-between gap-4 ${
                    m.isRead ? "border-zinc-800" : "border-amber-400/70"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">
                        {m.senderName}
                      </span>
                      <span className="text-xs text-amber-300">
                        &lt;{m.senderEmail}&gt;
                      </span>
                      {!m.isRead && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-amber-400 text-black font-bold uppercase">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-300 mt-2 whitespace-pre-wrap">
                      {m.message}
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-2">
                      {new Date(m.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {!m.isRead && (
                      <button
                        type="button"
                        onClick={() => markMessageRead(m.id)}
                        className="p-2 text-emerald-400 hover:bg-zinc-900 border border-zinc-800 cursor-pointer"
                        title="Mark as read"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteMessage(m.id)}
                      className="p-2 text-zinc-400 hover:text-red-400 border border-zinc-800 cursor-pointer"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
