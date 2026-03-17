import { useMemo, useState } from "react";
import { adminCategories } from "../data/defaultProfile";
import { CheckCircle2, PencilLine, Plus, Save, Trash2, Upload } from "lucide-react";

const emptyProject = {
  name: "",
  description: "",
  techStack: "",
  githubUrl: "",
  liveDemo: "",
};

export default function AdminPanel({
  portfolio,
  onLogout,
  onUpdatePersonal,
  onUpdateCurrentStatus,
  onUpdateSummary,
  onUpdateSocial,
  onUpdateGithub,
  onImageUpload,
  onResumeUpload,
  onAddSkill,
  onUpdateSkill,
  onRemoveSkill,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
  onReset,
}) {
  const [newSkill, setNewSkill] = useState({
    category: adminCategories[0],
    name: "",
    level: 70,
  });
  const [projectDraft, setProjectDraft] = useState(emptyProject);

  const editableProjects = useMemo(() => portfolio.customProjects || [], [portfolio.customProjects]);

  function readFileAsDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
  }

  return (
    <section id="admin" className="py-24">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em]" style={{ color: "var(--brand)" }}>
              Admin Dashboard
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Update your portfolio anytime</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Changes are saved in your browser locally. For multi-device sync later, we can connect this to Supabase or Firebase.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={onReset} className="rounded-2xl border px-4 py-2 text-sm font-semibold" style={{ borderColor: "var(--line)" }}>
              Reset Defaults
            </button>
            <button onClick={onLogout} className="rounded-2xl px-4 py-2 text-sm font-semibold text-slate-950" style={{ background: "linear-gradient(135deg, var(--brand), #7dd3fc)" }}>
              Logout
            </button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="surface rounded-[2rem] p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">Editing is active</p>
                  <p className="mt-1 text-sm text-muted">
                    Every change updates immediately in this browser session.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                  <CheckCircle2 size={16} />
                  Draft saved locally
                </div>
              </div>
            </div>

            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">Profile Settings</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <input className="input" value={portfolio.personal.name} onChange={(e) => onUpdatePersonal("name", e.target.value)} placeholder="Name" />
                <input className="input" value={portfolio.personal.title} onChange={(e) => onUpdatePersonal("title", e.target.value)} placeholder="Title" />
                <input className="input md:col-span-2" value={portfolio.personal.shortIntro} onChange={(e) => onUpdatePersonal("shortIntro", e.target.value)} placeholder="Short introduction" />
                <textarea className="input md:col-span-2 min-h-28" value={portfolio.personal.summary} onChange={(e) => onUpdateSummary("summary", e.target.value)} placeholder="Professional summary" />
                <textarea className="input md:col-span-2 min-h-24" value={portfolio.personal.careerObjective} onChange={(e) => onUpdateSummary("careerObjective", e.target.value)} placeholder="Career objective" />
                <input className="input" value={portfolio.personal.location} onChange={(e) => onUpdatePersonal("location", e.target.value)} placeholder="Location" />
                <input className="input" value={portfolio.personal.phone} onChange={(e) => onUpdatePersonal("phone", e.target.value)} placeholder="Phone" />
                <input className="input" value={portfolio.personal.email} onChange={(e) => onUpdatePersonal("email", e.target.value)} placeholder="Email" />
                <input className="input" value={portfolio.github.username} onChange={(e) => onUpdateGithub(e.target.value)} placeholder="GitHub username" />
                <input className="input" value={portfolio.social.linkedin} onChange={(e) => onUpdateSocial("linkedin", e.target.value)} placeholder="LinkedIn URL" />
                <input className="input" value={portfolio.social.twitter} onChange={(e) => onUpdateSocial("twitter", e.target.value)} placeholder="Twitter/X URL" />
              </div>
            </div>

            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">Current Status</h3>
              <div className="grid gap-4">
                <input
                  className="input"
                  value={portfolio.currentStatus.title}
                  onChange={(e) => onUpdateCurrentStatus("title", e.target.value)}
                  placeholder="Status title"
                />
                <textarea
                  className="input min-h-24"
                  value={portfolio.currentStatus.description}
                  onChange={(e) => onUpdateCurrentStatus("description", e.target.value)}
                  placeholder="Status description"
                />
                <input
                  className="input"
                  value={portfolio.currentStatus.tags.join(", ")}
                  onChange={(e) => onUpdateCurrentStatus("tags", e.target.value)}
                  placeholder="Status tags (comma separated)"
                />
              </div>
            </div>

            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">Skills Manager</h3>
              <div className="mb-5 grid gap-3 md:grid-cols-[1fr_1fr_120px_120px]">
                <select className="input" value={newSkill.category} onChange={(e) => setNewSkill((current) => ({ ...current, category: e.target.value }))}>
                  {adminCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <input className="input" placeholder="Skill name" value={newSkill.name} onChange={(e) => setNewSkill((current) => ({ ...current, name: e.target.value }))} />
                <input className="input" type="number" min="1" max="100" value={newSkill.level} onChange={(e) => setNewSkill((current) => ({ ...current, level: Number(e.target.value) }))} />
                <button
                  onClick={() => {
                    if (!newSkill.name.trim()) return;
                    onAddSkill(newSkill.category, { name: newSkill.name.trim(), level: newSkill.level });
                    setNewSkill((current) => ({ ...current, name: "", level: 70 }));
                  }}
                  className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-semibold text-slate-950"
                  style={{ background: "linear-gradient(135deg, var(--brand), #7dd3fc)" }}
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <div className="space-y-4">
                {Object.entries(portfolio.skills).map(([category, skills]) => (
                  <div key={category} className="rounded-3xl border p-4" style={{ borderColor: "var(--line)" }}>
                    <p className="mb-3 font-semibold">{category}</p>
                    <div className="space-y-3">
                      {skills.map((skill, index) => (
                        <div key={`${category}-${skill.name}-${index}`} className="grid gap-3 md:grid-cols-[1fr_110px_120px]">
                          <input className="input" value={skill.name} onChange={(e) => onUpdateSkill(category, index, { ...skill, name: e.target.value })} />
                          <input className="input" type="number" min="1" max="100" value={skill.level} onChange={(e) => onUpdateSkill(category, index, { ...skill, level: Number(e.target.value) })} />
                          <button onClick={() => onRemoveSkill(category, index)} className="flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-semibold text-rose-400" style={{ borderColor: "rgba(251, 113, 133, 0.25)" }}>
                            <Trash2 size={16} />
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">Assets</h3>
              <div className="grid gap-4">
                <label className="rounded-3xl border border-dashed p-4" style={{ borderColor: "var(--line)" }}>
                  <span className="mb-2 flex items-center gap-2 font-semibold"><Upload size={16} /> Upload Profile Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-2 block text-sm"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      readFileAsDataUrl(file, onImageUpload);
                    }}
                  />
                </label>
                <label className="rounded-3xl border border-dashed p-4" style={{ borderColor: "var(--line)" }}>
                  <span className="mb-2 flex items-center gap-2 font-semibold"><Upload size={16} /> Upload Resume</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="mt-2 block text-sm"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      readFileAsDataUrl(file, (result) =>
                        onResumeUpload({
                          fileName: file.name,
                          fileType: file.type || "application/octet-stream",
                          fileUrl: result,
                        })
                      );
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">Custom Projects</h3>
              <div className="grid gap-3">
                <input className="input" placeholder="Project name" value={projectDraft.name} onChange={(e) => setProjectDraft((current) => ({ ...current, name: e.target.value }))} />
                <textarea className="input min-h-24" placeholder="Description" value={projectDraft.description} onChange={(e) => setProjectDraft((current) => ({ ...current, description: e.target.value }))} />
                <input className="input" placeholder="Tech stack (comma separated)" value={projectDraft.techStack} onChange={(e) => setProjectDraft((current) => ({ ...current, techStack: e.target.value }))} />
                <input className="input" placeholder="GitHub URL" value={projectDraft.githubUrl} onChange={(e) => setProjectDraft((current) => ({ ...current, githubUrl: e.target.value }))} />
                <input className="input" placeholder="Live demo URL" value={projectDraft.liveDemo} onChange={(e) => setProjectDraft((current) => ({ ...current, liveDemo: e.target.value }))} />
                <button
                  onClick={() => {
                    if (!projectDraft.name.trim()) return;
                    onAddProject(projectDraft);
                    setProjectDraft(emptyProject);
                  }}
                  className="flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-semibold text-slate-950"
                  style={{ background: "linear-gradient(135deg, var(--brand), #7dd3fc)" }}
                >
                  <Plus size={18} />
                  Add Project
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {editableProjects.map((project) => (
                  <div key={project.id} className="rounded-3xl border p-4" style={{ borderColor: "var(--line)" }}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="font-semibold">{project.name}</p>
                      <button onClick={() => onRemoveProject(project.id)} className="rounded-full border p-2 text-rose-400" style={{ borderColor: "rgba(251, 113, 133, 0.25)" }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="grid gap-3">
                      <input className="input" value={project.name} onChange={(e) => onUpdateProject(project.id, { ...project, name: e.target.value })} />
                      <textarea className="input min-h-24" value={project.description} onChange={(e) => onUpdateProject(project.id, { ...project, description: e.target.value })} />
                      <input className="input" value={project.techStack.join(", ")} onChange={(e) => onUpdateProject(project.id, { ...project, techStack: e.target.value })} />
                      <input className="input" value={project.githubUrl} onChange={(e) => onUpdateProject(project.id, { ...project, githubUrl: e.target.value })} />
                      <input className="input" value={project.liveDemo} onChange={(e) => onUpdateProject(project.id, { ...project, liveDemo: e.target.value })} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface rounded-[2rem] p-6">
              <h3 className="mb-5 text-xl font-semibold">How editing works</h3>
              <div className="space-y-3 text-sm leading-7 text-muted">
                <p className="flex items-start gap-3"><PencilLine size={16} className="mt-1 shrink-0" /> The admin dashboard saves changes in your browser storage immediately.</p>
                <p className="flex items-start gap-3"><Save size={16} className="mt-1 shrink-0" /> To share updates online, deploy again after changing your content or connect a backend later.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
