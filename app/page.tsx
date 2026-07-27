 "use client";

import { useMemo, useState } from "react";

type Project = {
  name: string;
  subject: string;
  grade: string;
  phase: string;
  topic: string;
  progress: number;
};

const initialProjects: Project[] = [
  { name: "DHCP Server", subject: "Teknologi Layanan Jaringan", grade: "XII", phase: "F", topic: "Konfigurasi DHCP Server", progress: 65 },
  { name: "Routing & Switching", subject: "Administrasi Infrastruktur Jaringan", grade: "XII", phase: "F", topic: "Routing Dasar", progress: 35 }
];

export default function Home() {
  const [projects, setProjects] = useState(initialProjects);
  const [active, setActive] = useState<Project | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [cp, setCp] = useState("");
  const [status, setStatus] = useState("Belum dibuat");

  const [form, setForm] = useState({
    name: "", school: "SMK Plus Wali Songo", teacher: "", subject: "",
    grade: "XII", phase: "F", semester: "Ganjil", year: "2026/2027",
    topic: "", duration: "12 JP", model: "Project Based Learning",
    competency: "", context: ""
  });

  const progressLabel = useMemo(() => active ? `${active.progress}% selesai` : "Pilih project untuk mulai", [active]);

  function createProject() {
    const p: Project = {
      name: form.name || "Project Baru",
      subject: form.subject || "Mata Pelajaran",
      grade: form.grade,
      phase: form.phase,
      topic: form.topic || "Topik Pembelajaran",
      progress: 10
    };
    setProjects([p, ...projects]);
    setActive(p);
    setShowCreate(false);
    setStatus("Draft");
  }

  function generateCP() {
    setStatus("Sedang diproses");
    setTimeout(() => {
      setCp(`Peserta didik mampu memahami konsep dan fungsi ${active?.topic || form.topic || "materi pembelajaran"}, menganalisis kebutuhan penerapannya, serta menerapkan keterampilan yang relevan melalui kegiatan praktik dan pemecahan masalah kontekstual sesuai karakteristik pembelajaran vokasi.`);
      setStatus("Perlu Review");
    }, 700);
  }

  function approveCP() {
    setStatus("Approved");
    if (active) {
      const updated = {...active, progress: Math.max(active.progress, 25)};
      setActive(updated);
      setProjects(projects.map(p => p.name === active.name ? updated : p));
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brandMark">A</div><div><strong>AjarAI</strong><span>Generator Perangkat Ajar</span></div></div>
        <nav>
          <button className="nav active">⌂ <span>Dashboard</span></button>
          <button className="nav" onClick={() => setShowCreate(true)}>＋ <span>Project Baru</span></button>
          <button className="nav">▣ <span>Project Saya</span></button>
          <button className="nav">✦ <span>Generator AI</span></button>
          <button className="nav">✓ <span>Quality Check</span></button>
          <button className="nav">⇩ <span>Export Center</span></button>
        </nav>
        <div className="sidebarBottom"><button className="nav">⚙ <span>Pengaturan</span></button></div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div><p className="eyebrow">WORKSPACE GURU</p><h1>Selamat datang kembali 👋</h1><p className="muted">Bangun perangkat ajar terintegrasi tanpa mulai dari nol.</p></div>
          <button className="primary" onClick={() => setShowCreate(true)}>＋ Buat Project Baru</button>
        </header>

        <section className="hero">
          <div><span className="pill">✨ AI Copilot</span><h2>Apa yang ingin Anda buat hari ini?</h2><p>Mulai dari CP, lanjutkan sampai perangkat ajar lengkap dalam satu alur.</p></div>
          <div className="quickGrid">
            {["CP","ATP","Modul Ajar","LKPD","Asesmen","PowerPoint"].map(x => <button key={x} onClick={() => setShowCreate(true)}>{x}<span>→</span></button>)}
          </div>
        </section>

        <div className="sectionTitle"><div><h2>Project Anda</h2><p className="muted">Lanjutkan pekerjaan terakhir Anda.</p></div><button className="ghost">Lihat semua →</button></div>

        <div className="cards">
          {projects.map(p => <article className="projectCard" key={p.name}>
            <div className="cardTop"><div className="iconBox">✦</div><span className="status">Berjalan</span></div>
            <h3>{p.name}</h3><p>{p.subject} · {p.grade} · Fase {p.phase}</p><div className="topic">{p.topic}</div>
            <div className="progressRow"><span>Progress</span><strong>{p.progress}%</strong></div><div className="progress"><i style={{width:`${p.progress}%`}} /></div>
            <button className="cardButton" onClick={() => {setActive(p); setStatus("Draft")}}>Lanjutkan Project →</button>
          </article>)}
        </div>

        {active && <section className="workspace">
          <div className="workspaceHeader"><div><span className="pill">PROJECT AKTIF</span><h2>{active.name}</h2><p className="muted">{active.subject} · {active.grade} · Fase {active.phase} · {active.topic}</p></div><span className="workspaceProgress">{progressLabel}</span></div>
          <div className="pipeline">
            {["Data Dasar","CP","Analisis CP","ATP","KKTP","Modul Ajar","LKPD","Asesmen","Rubrik","PowerPoint"].map((x,i) =>
              <div className={`step ${i === 1 ? "current" : i === 0 ? "done" : ""}`} key={x}><span>{i===0?"✓":i+1}</span><small>{x}</small></div>
            )}
          </div>
          <div className="generator">
            <div className="generatorMain">
              <div className="generatorTitle"><div><span className="pill">TAHAP 01</span><h3>Generator Capaian Pembelajaran</h3></div><span className={`reviewStatus ${status.replaceAll(" ","-").toLowerCase()}`}>{status}</span></div>
              <div className="sourceBox"><strong>Sumber konteks</strong><div className="checks"><span>✓ Mata Pelajaran</span><span>✓ Fase & Kelas</span><span>✓ Topik</span><span>✓ Konteks Kejuruan</span></div></div>
              <textarea value={cp} onChange={e=>setCp(e.target.value)} placeholder="Hasil CP akan muncul di sini. Anda dapat mengeditnya sebelum menyetujui." />
              <div className="actions"><button className="secondary" onClick={generateCP}>✨ Generate CP</button><button className="ghost" onClick={generateCP}>↻ Regenerate</button><button className="primary" disabled={!cp} onClick={approveCP}>✓ Approve CP</button></div>
            </div>
            <aside className="copilot"><div className="copilotHead"><span className="sparkle">✦</span><div><strong>AI Copilot</strong><small>Asisten penyempurna dokumen</small></div></div><p>Gunakan bantuan AI untuk menyempurnakan CP tanpa membuat ulang seluruh dokumen.</p>{["Perjelas CP","Sesuaikan dengan SMK","Hubungkan dengan dunia kerja","Periksa kesesuaian fase"].map(x=><button key={x} onClick={()=>setCp((cp||"CP draft").replace(/\.$/,"")+". "+x+" diterapkan secara kontekstual.")}>{x}<span>→</span></button>)}</aside>
          </div>
        </section>}

        <footer>© 2026 AjarAI · MVP 0.1 · Dibangun untuk membantu guru membuat perangkat ajar terintegrasi.</footer>
      </section>

      {showCreate && <div className="modalBackdrop" onClick={()=>setShowCreate(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modalHead"><div><span className="pill">PROJECT BARU</span><h2>Mulai perangkat ajar</h2><p className="muted">Isi data inti. Detail lainnya bisa dilengkapi nanti.</p></div><button className="close" onClick={()=>setShowCreate(false)}>×</button></div>
        <div className="formGrid">
          {[
            ["name","Nama Project"],["teacher","Nama Guru"],["subject","Mata Pelajaran"],["topic","Topik / Materi"],
            ["school","Nama Sekolah"],["duration","Alokasi Waktu"],["competency","Kompetensi Awal"],["context","Konteks Dunia Kerja"]
          ].map(([key,label])=><label key={key}>{label}<input value={(form as any)[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={label}/></label>)}
        </div>
        <div className="formRow"><label>Kelas<select value={form.grade} onChange={e=>setForm({...form,grade:e.target.value})}><option>X</option><option>XI</option><option>XII</option></select></label><label>Fase<select value={form.phase} onChange={e=>setForm({...form,phase:e.target.value})}><option>E</option><option>F</option></select></label><label>Model Pembelajaran<select value={form.model} onChange={e=>setForm({...form,model:e.target.value})}><option>Project Based Learning</option><option>Problem Based Learning</option><option>Discovery Learning</option></select></label></div>
        <div className="modalActions"><button className="ghost" onClick={()=>setShowCreate(false)}>Batal</button><button className="primary" onClick={createProject}>Simpan & Buka Workspace →</button></div>
      </div></div>}
    </main>
  );
}