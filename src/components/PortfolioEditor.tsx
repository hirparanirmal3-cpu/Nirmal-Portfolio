import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  FileText,
  Film,
  Image as ImageIcon,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  EXPERIENCE,
  HERO_STATS,
  PROJECTS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
  type Project,
} from '../data/portfolioData';

interface PortfolioEditorProps {
  onBack: () => void;
}

type EditorTab = 'projects' | 'profile' | 'resume-details';

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function uploadLocalAsset(
  folder: 'projects' | 'videos' | 'resume',
  file: File
): Promise<string> {
  const base64 = await fileToBase64(file);
  const res = await fetch('/__local-editor/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      folder,
      filename: file.name,
      base64,
    }),
  });
  const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
  if (!res.ok || !data.url) {
    throw new Error(data.error ?? 'Failed to upload file');
  }
  return data.url;
}

function generatePortfolioDataTs(params: {
  siteConfig: typeof SITE_CONFIG;
  aboutParagraphs: string[];
  projects: Project[];
  experience: typeof EXPERIENCE;
  skills: typeof SKILL_CATEGORIES;
  education: typeof EDUCATION;
}): string {
  return `export interface ProjectScreenshot {
  url: string;
  caption: string;
}

export interface ProjectLinks {
  demoUrl?: string;
  repoUrl?: string;
  storeUrl?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  thumbnailUrl: string;
  contributions: string[];
  screenshots: ProjectScreenshot[];
  /** Set to a YouTube embed URL, Vimeo embed URL, or direct .mp4 path when available. */
  videoUrl: string;
  links: ProjectLinks;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  iconName: 'gamepad' | 'cpu' | 'wrench';
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const SITE_CONFIG = ${JSON.stringify(params.siteConfig, null, 2)};

export const HERO_STATS = ${JSON.stringify(HERO_STATS, null, 2)};

export const ABOUT_PARAGRAPHS: string[] = ${JSON.stringify(params.aboutParagraphs, null, 2)};

export const PROJECTS: Project[] = ${JSON.stringify(params.projects, null, 2)};

export const EXPERIENCE: ExperienceItem[] = ${JSON.stringify(params.experience, null, 2)};

export const SKILL_CATEGORIES: SkillCategory[] = ${JSON.stringify(params.skills, null, 2)};

export const EDUCATION: EducationItem[] = ${JSON.stringify(params.education, null, 2)};
`;
}

export function PortfolioEditor({ onBack }: PortfolioEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('projects');
  const [siteConfig, setSiteConfig] = useState(() => structuredClone(SITE_CONFIG));
  const [aboutParagraphs, setAboutParagraphs] = useState<string[]>(() => [
    ...ABOUT_PARAGRAPHS,
  ]);
  const [projects, setProjects] = useState<Project[]>(() => structuredClone(PROJECTS));
  const [experience, setExperience] = useState(() => structuredClone(EXPERIENCE));
  const [skills, setSkills] = useState(() => structuredClone(SKILL_CATEGORIES));
  const [education, setEducation] = useState(() => structuredClone(EDUCATION));

  const [selectedSlug, setSelectedSlug] = useState<string>(
    () => PROJECTS[0]?.slug ?? ''
  );
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const selectedProject =
    projects.find((p) => p.slug === selectedSlug) ?? projects[0] ?? null;

  const updateProject = (slug: string, updater: (p: Project) => Project) => {
    setProjects((prev) => prev.map((p) => (p.slug === slug ? updater(p) : p)));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const content = generatePortfolioDataTs({
        siteConfig,
        aboutParagraphs,
        projects,
        experience,
        skills,
        education,
      });
      const res = await fetch('/__local-editor/save-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? 'Failed to save');
      }
      setStatusMessage({
        type: 'success',
        text: 'Saved to src/data/portfolioData.ts! Your portfolio is updated.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save changes.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAssetUpload = async (
    key: string,
    folder: 'projects' | 'videos' | 'resume',
    file: File | undefined,
    onSuccess: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingKey(key);
    setStatusMessage(null);
    try {
      const url = await uploadLocalAsset(folder, file);
      onSuccess(url);
      setStatusMessage({
        type: 'success',
        text: `Uploaded ${file.name} to ${url}. Click "Save Changes" to apply.`,
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Upload failed.',
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const handleAddProject = () => {
    const idx = projects.length + 1;
    const slug = `new-project-${idx}`;
    const newProject: Project = {
      slug,
      title: `New Project ${idx}`,
      category: 'Unity Game',
      shortDescription: 'Short project description.',
      overview: 'Detailed project overview.',
      thumbnailUrl: '/assets/projects/the-nation-land.svg',
      contributions: ['Implemented core gameplay mechanics in Unity and C#.'],
      screenshots: [],
      videoUrl: '',
      links: { demoUrl: '', repoUrl: '', storeUrl: '' },
    };
    setProjects((prev) => [...prev, newProject]);
    setSelectedSlug(slug);
  };

  const handleRemoveProject = (slug: string, title: string) => {
    if (!window.confirm(`Remove "${title}" from your projects list?`)) {
      return;
    }
    const remaining = projects.filter((p) => p.slug !== slug);
    setProjects(remaining);
    if (selectedSlug === slug) {
      setSelectedSlug(remaining[0]?.slug ?? '');
    }
    setStatusMessage({
      type: 'success',
      text: `Removed "${title}". Click "Save Changes" to update your portfolio.`,
    });
  };

  return (
    <main className="min-h-screen bg-[#111113] py-8 text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </button>
            <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Portfolio Content &amp; Media Editor
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Upload screenshots, videos, and your resume PDF, or edit text and links directly.
            </p>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleSaveAll}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 disabled:opacity-60"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>

        {/* Status banner */}
        {statusMessage && (
          <div
            className={`mt-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${
              statusMessage.type === 'success'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/40 bg-red-500/10 text-red-300'
            }`}
          >
            {statusMessage.type === 'success' && (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-zinc-800 pb-4">
          {[
            { id: 'projects' as const, label: 'Projects & Media' },
            { id: 'profile' as const, label: 'Profile, Resume & Socials' },
            { id: 'resume-details' as const, label: 'Experience, Skills & Education' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40'
                  : 'border border-zinc-800 bg-[#17171b] text-zinc-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Projects & Media */}
        {activeTab === 'projects' && (
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Project selector sidebar */}
            <aside className="space-y-2 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400">
                  Projects ({projects.length})
                </h2>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-700 bg-[#17171b] px-2.5 py-1 text-xs font-medium text-zinc-200 hover:border-amber-500/50 hover:text-amber-300"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>

              <div className="space-y-2">
                {projects.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setSelectedSlug(p.slug)}
                    className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                      selectedProject?.slug === p.slug
                        ? 'border-amber-500/50 bg-[#1c1c22]'
                        : 'border-zinc-800 bg-[#17171b] hover:border-zinc-700'
                    }`}
                  >
                    <p className="font-display text-sm font-semibold text-white">
                      {p.title}
                    </p>
                    <p className="mt-0.5 text-xs text-amber-400">{p.category}</p>
                  </button>
                ))}
              </div>
            </aside>

            {/* Selected project editor */}
            {selectedProject ? (
              <div className="space-y-6 rounded-xl border border-zinc-800 bg-[#17171b] p-6 lg:col-span-8">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <h3 className="font-display text-base font-semibold text-white">
                    Editing: {selectedProject.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveProject(selectedProject.slug, selectedProject.title)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition-colors hover:bg-red-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove Project</span>
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-zinc-400">
                      Project Name
                    </label>
                    <input
                      type="text"
                      value={selectedProject.title}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          title: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-400">
                      Category
                    </label>
                    <input
                      type="text"
                      value={selectedProject.category}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400">
                    Short Description (Card)
                  </label>
                  <textarea
                    rows={2}
                    value={selectedProject.shortDescription}
                    onChange={(e) =>
                      updateProject(selectedProject.slug, (p) => ({
                        ...p,
                        shortDescription: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400">
                    Overview (Details Page)
                  </label>
                  <textarea
                    rows={3}
                    value={selectedProject.overview}
                    onChange={(e) =>
                      updateProject(selectedProject.slug, (p) => ({
                        ...p,
                        overview: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                {/* Thumbnail upload */}
                <div className="rounded-lg border border-zinc-800 bg-[#111113] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                      <ImageIcon className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      <span>Thumbnail Image</span>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20">
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {uploadingKey === 'thumb' ? 'Uploading...' : 'Upload Thumbnail'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleAssetUpload(
                            'thumb',
                            'projects',
                            e.target.files?.[0],
                            (url) =>
                              updateProject(selectedProject.slug, (p) => ({
                                ...p,
                                thumbnailUrl: url,
                              }))
                          )
                        }
                      />
                    </label>
                  </div>
                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <img
                      src={selectedProject.thumbnailUrl}
                      alt={selectedProject.title}
                      className="h-20 w-36 rounded-md border border-zinc-800 object-cover"
                    />
                    <input
                      type="text"
                      value={selectedProject.thumbnailUrl}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          thumbnailUrl: e.target.value,
                        }))
                      }
                      className="flex-1 rounded-lg border border-zinc-700 bg-[#17171b] px-3 py-2 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Gameplay Video */}
                <div className="rounded-lg border border-zinc-800 bg-[#111113] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                      <Film className="h-4 w-4 text-amber-400" aria-hidden="true" />
                      <span>Gameplay Video (YouTube URL, Vimeo URL, or MP4)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedProject.videoUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(selectedProject.slug, (p) => ({
                              ...p,
                              videoUrl: '',
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-500/40 bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-300 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove Video</span>
                        </button>
                      )}
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {uploadingKey === 'video' ? 'Uploading...' : 'Upload MP4'}
                        </span>
                        <input
                          type="file"
                          accept="video/mp4,video/webm"
                          className="hidden"
                          onChange={(e) =>
                            handleAssetUpload(
                              'video',
                              'videos',
                              e.target.files?.[0],
                              (url) =>
                                updateProject(selectedProject.slug, (p) => ({
                                  ...p,
                                  videoUrl: url,
                                }))
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Leave empty to hide the Gameplay Video section"
                    value={selectedProject.videoUrl}
                    onChange={(e) =>
                      updateProject(selectedProject.slug, (p) => ({
                        ...p,
                        videoUrl: e.target.value,
                      }))
                    }
                    className="mt-3 w-full rounded-lg border border-zinc-700 bg-[#17171b] px-3 py-2 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                {/* Screenshots */}
                <div className="rounded-lg border border-zinc-800 bg-[#111113] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-medium text-white">
                        Gameplay Screenshots
                      </span>
                      <p className="text-xs text-zinc-500">
                        Remove all screenshots to hide this section on the project page.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedProject.screenshots.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(selectedProject.slug, (p) => ({
                              ...p,
                              screenshots: [],
                            }))
                          }
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-300 hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove All</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          updateProject(selectedProject.slug, (p) => ({
                            ...p,
                            screenshots: [
                              ...p.screenshots,
                              {
                                url: p.thumbnailUrl,
                                caption: 'Gameplay screenshot',
                              },
                            ],
                          }))
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-zinc-700 bg-[#17171b] px-2.5 py-1 text-xs text-zinc-200 hover:border-amber-500/50"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Screenshot</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-3">
                    {selectedProject.screenshots.map((shot, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-3 rounded-lg border border-zinc-800 bg-[#17171b] p-3 sm:flex-row sm:items-center"
                      >
                        <img
                          src={shot.url}
                          alt={shot.caption}
                          className="h-16 w-28 shrink-0 rounded border border-zinc-800 object-cover"
                        />
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={shot.caption}
                            placeholder="Screenshot caption"
                            onChange={(e) =>
                              updateProject(selectedProject.slug, (p) => ({
                                ...p,
                                screenshots: p.screenshots.map((s, sIdx) =>
                                  sIdx === idx ? { ...s, caption: e.target.value } : s
                                ),
                              }))
                            }
                            className="w-full rounded border border-zinc-700 bg-[#111113] px-2.5 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-300 hover:bg-amber-500/20">
                              <Upload className="h-3 w-3" aria-hidden="true" />
                              <span>
                                {uploadingKey === `shot-${idx}`
                                  ? 'Uploading...'
                                  : 'Upload Image'}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleAssetUpload(
                                    `shot-${idx}`,
                                    'projects',
                                    e.target.files?.[0],
                                    (url) =>
                                      updateProject(selectedProject.slug, (p) => ({
                                        ...p,
                                        screenshots: p.screenshots.map((s, sIdx) =>
                                          sIdx === idx ? { ...s, url } : s
                                        ),
                                      }))
                                  )
                                }
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updateProject(selectedProject.slug, (p) => ({
                                  ...p,
                                  screenshots: p.screenshots.filter(
                                    (_, sIdx) => sIdx !== idx
                                  ),
                                }))
                              }
                              className="inline-flex cursor-pointer items-center gap-1 rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-400 hover:border-red-500/50 hover:text-red-300"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contributions */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-zinc-400">
                      My Development Contributions
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          contributions: [...p.contributions, ''],
                        }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-amber-300 hover:text-amber-200"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add Bullet</span>
                    </button>
                  </div>
                  <div className="mt-2 space-y-2">
                    {selectedProject.contributions.map((c, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          value={c}
                          onChange={(e) =>
                            updateProject(selectedProject.slug, (p) => ({
                              ...p,
                              contributions: p.contributions.map((item, i) =>
                                i === idx ? e.target.value : item
                              ),
                            }))
                          }
                          className="flex-1 rounded-lg border border-zinc-700 bg-[#111113] px-3 py-1.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          aria-label="Remove contribution"
                          onClick={() =>
                            updateProject(selectedProject.slug, (p) => ({
                              ...p,
                              contributions: p.contributions.filter((_, i) => i !== idx),
                            }))
                          }
                          className="cursor-pointer rounded-lg border border-zinc-800 px-2.5 text-zinc-400 hover:border-red-500/40 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-400">
                      Demo / Build URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://..."
                      value={selectedProject.links.demoUrl ?? ''}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          links: { ...p.links, demoUrl: e.target.value },
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400">
                      Store Page URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://..."
                      value={selectedProject.links.storeUrl ?? ''}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          links: { ...p.links, storeUrl: e.target.value },
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400">
                      GitHub Repo URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://github.com/..."
                      value={selectedProject.links.repoUrl ?? ''}
                      onChange={(e) =>
                        updateProject(selectedProject.slug, (p) => ({
                          ...p,
                          links: { ...p.links, repoUrl: e.target.value },
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-1.5 text-xs text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-[#17171b] p-12 text-center lg:col-span-8">
                <p className="text-sm text-zinc-400">No projects in the list.</p>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Profile, Resume & Socials */}
        {activeTab === 'profile' && (
          <div className="mt-6 space-y-6 rounded-xl border border-zinc-800 bg-[#17171b] p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-400">Name</label>
                <input
                  type="text"
                  value={siteConfig.name}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">Role</label>
                <input
                  type="text"
                  value={siteConfig.role}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({ ...prev, role: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">Email</label>
                <input
                  type="email"
                  value={siteConfig.email}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">
                  Location
                </label>
                <input
                  type="text"
                  value={siteConfig.location}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({ ...prev, location: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={siteConfig.socials.linkedin}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({
                      ...prev,
                      socials: { ...prev.socials, linkedin: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={siteConfig.socials.github}
                  onChange={(e) =>
                    setSiteConfig((prev) => ({
                      ...prev,
                      socials: { ...prev.socials, github: e.target.value },
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Resume PDF upload */}
            <div className="rounded-lg border border-zinc-800 bg-[#111113] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <FileText className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>Resume PDF</span>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {uploadingKey === 'resume' ? 'Uploading...' : 'Upload Resume PDF'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={(e) =>
                      handleAssetUpload(
                        'resume',
                        'resume',
                        e.target.files?.[0],
                        (url) => setSiteConfig((prev) => ({ ...prev, resumeUrl: url }))
                      )
                    }
                  />
                </label>
              </div>
              <p className="mt-2 text-xs text-zinc-400">
                Current file: <code className="text-zinc-200">{siteConfig.resumeUrl}</code>
              </p>
            </div>

            {/* About Paragraphs */}
            <div className="space-y-3">
              <label className="block text-xs font-medium text-zinc-400">
                About Me Paragraphs
              </label>
              {aboutParagraphs.map((para, idx) => (
                <textarea
                  key={idx}
                  rows={2}
                  value={para}
                  onChange={(e) =>
                    setAboutParagraphs((prev) =>
                      prev.map((p, i) => (i === idx ? e.target.value : p))
                    )
                  }
                  className="w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Experience, Skills & Education */}
        {activeTab === 'resume-details' && (
          <div className="mt-6 space-y-6">
            {/* Experience */}
            <div className="rounded-xl border border-zinc-800 bg-[#17171b] p-6">
              <h2 className="font-display text-lg font-semibold text-white">
                Experience
              </h2>
              {experience.map((exp, expIdx) => (
                <div key={expIdx} className="mt-4 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) =>
                        setExperience((prev) =>
                          prev.map((item, i) =>
                            i === expIdx ? { ...item, role: e.target.value } : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        setExperience((prev) =>
                          prev.map((item, i) =>
                            i === expIdx ? { ...item, company: e.target.value } : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) =>
                        setExperience((prev) =>
                          prev.map((item, i) =>
                            i === expIdx ? { ...item, period: e.target.value } : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    {exp.highlights.map((h, hIdx) => (
                      <input
                        key={hIdx}
                        type="text"
                        value={h}
                        onChange={(e) =>
                          setExperience((prev) =>
                            prev.map((item, i) =>
                              i === expIdx
                                ? {
                                    ...item,
                                    highlights: item.highlights.map((line, li) =>
                                      li === hIdx ? e.target.value : line
                                    ),
                                  }
                                : item
                            )
                          )
                        }
                        className="w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-1.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="rounded-xl border border-zinc-800 bg-[#17171b] p-6">
              <h2 className="font-display text-lg font-semibold text-white">
                Skills (comma-separated per category)
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {skills.map((cat, cIdx) => (
                  <div key={cat.title}>
                    <label className="block text-xs font-medium text-amber-300">
                      {cat.title}
                    </label>
                    <textarea
                      rows={4}
                      value={cat.skills.join(', ')}
                      onChange={(e) =>
                        setSkills((prev) =>
                          prev.map((item, i) =>
                            i === cIdx
                              ? {
                                  ...item,
                                  skills: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                }
                              : item
                          )
                        )
                      }
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-xl border border-zinc-800 bg-[#17171b] p-6">
              <h2 className="font-display text-lg font-semibold text-white">
                Education
              </h2>
              <div className="mt-4 space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) =>
                        setEducation((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, degree: e.target.value } : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        setEducation((prev) =>
                          prev.map((item, i) =>
                            i === idx
                              ? { ...item, institution: e.target.value }
                              : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) =>
                        setEducation((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, period: e.target.value } : item
                          )
                        )
                      }
                      className="rounded-lg border border-zinc-700 bg-[#111113] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
