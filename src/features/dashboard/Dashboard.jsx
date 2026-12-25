import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  LayoutGrid, 
  FileEdit, 
  HelpCircle, 
  BrainCircuit, 
  BookOpen, 
  PlaySquare, 
  LogOut, 
  Search, 
  Binary, 
  PanelLeftClose, 
  PanelLeftOpen, 
  User, 
  Plus,
  Folder,
  FolderPlus,
  Edit3,
  Clock,
  FileCode,
  Download,
  X,
  Check,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading2,
  ArrowLeft,
  Atom
} from 'lucide-react';
import Profile from '../profile/Profile';
import '../../styles/tokens.css';
import StudyOverview from './StudyOverview';
import { Moon, Sun } from 'lucide-react';
import './night.css';
const NcertHub = React.lazy(() => import('../ncert/NcertHub'));
const Quiz = React.lazy(() => import('../quiz/Quiz'));
const HindiVideoLibrary = React.lazy(() => import('../player/HindiVideoLibrary'));

const COLOR_PRESETS = [
  { id: 'yellow', label: 'Buttercup', bg: '#fef9c3', border: '#fde047', text: '#854d0e', iconBg: '#fef08a' },
  { id: 'coral', label: 'Coral Peach', bg: '#ffe4e6', border: '#fecdd3', text: '#9f1239', iconBg: '#fecdd3' },
  { id: 'blue', label: 'Sky Mist', bg: '#e0f2fe', border: '#bae6fd', text: '#0369a1', iconBg: '#bae6fd' },
  { id: 'mint', label: 'Sage Mint', bg: '#dcfce7', border: '#bbf7d0', text: '#15803d', iconBg: '#bbf7d0' },
  { id: 'lavender', label: 'Lilac Purple', bg: '#f3e8ff', border: '#e9d5ff', text: '#7e22ce', iconBg: '#e9d5ff' },
  { id: 'pink', label: 'Bubblegum', bg: '#fce7f3', border: '#fbcfe8', text: '#be185d', iconBg: '#fbcfe8' },
  { id: 'tangerine', label: 'Sunburst', bg: '#ffedd5', border: '#fed7aa', text: '#c2410c', iconBg: '#fed7aa' },
  { id: 'matcha', label: 'Matcha Green', bg: '#ecfccb', border: '#d9f99d', text: '#4d7c0f', iconBg: '#d9f99d' },
  { id: 'slate', label: 'Cool Smoke', bg: '#f1f5f9', border: '#cbd5e1', text: '#334155', iconBg: '#e2e8f0' },
  { id: 'forest', label: 'Emerald Deep', bg: '#d1fae5', border: '#a7f3d0', text: '#065f46', iconBg: '#a7f3d0' }
];

// Rich, high-yield folders preloaded across subjects
const INITIAL_FOLDERS = [
  { id: 'f-1', name: 'Wave Optics & Mechanics', subject: 'Physics', color: 'blue', date: '26/10/2026', pdfTitle: 'NCERT Ch 10 Optics Derivations' },
  { id: 'f-2', name: 'Organic Reaction Mechanisms', subject: 'Chemistry', color: 'coral', date: '24/10/2026', pdfTitle: 'Aldehydes & Ketones Reaction Handout' },
  { id: 'f-3', name: 'Integral Calculus & Vectors', subject: 'Mathematics', color: 'yellow', date: '21/10/2026', pdfTitle: 'Definite Integrals & 3D Vectors' },
  { id: 'f-4', name: 'Molecular Genetics & Inheritance', subject: 'Biology', color: 'mint', date: '19/10/2026', pdfTitle: 'DNA Replication & Central Dogma' },
  { id: 'f-5', name: 'Data Structures & Algorithms', subject: 'Comp Science', color: 'slate', date: '15/10/2026', pdfTitle: 'Recursion, Stacks & Complexity Classes' },
  { id: 'f-6', name: 'Modern Physics & Dual Nature', subject: 'Physics', color: 'lavender', date: '12/10/2026', pdfTitle: 'Photoelectric Effect & Bohr Atom' }
];

// Rich, preloaded formula sheets & study notes
const INITIAL_NOTES = [
  {
    id: 'n-1',
    folderId: 'f-1',
    title: 'YDSE Fringe Width Derivation',
    subject: 'Physics',
    chapter: 'Ch 10: Wave Optics',
    font: 'var(--font-heading)',
    color: 'yellow',
    date: '26/10/2026',
    time: '11:30 AM, Monday',
    content: `• Path difference: Δx = d·sin(θ) ≈ d·(y/D)\n• Bright fringe: Δx = n·λ\n• Dark fringe: Δx = (2n - 1)·(λ/2)\n• Fringe width: β = (λ·D)/d\n*Note*: Immersing apparatus in medium of index μ contracts fringe width: β' = β/μ.`
  },
  {
    id: 'n-2',
    folderId: 'f-1',
    title: "Brewster's Law & Polarization",
    subject: 'Physics',
    chapter: 'Ch 10: Wave Optics',
    font: 'var(--font-body)',
    color: 'blue',
    date: '25/10/2026',
    time: '02:15 PM, Sunday',
    content: `When light is incident at polarizing angle i_p, reflected and refracted rays are mutually perpendicular.\n\n1. Formula: μ = tan(i_p)\n2. Reflected light is completely plane polarized perpendicular to incidence plane.\n3. Refracted light remains partially polarized.`
  },
  {
    id: 'n-3',
    folderId: 'f-2',
    title: 'Aldol vs Cannizzaro Reaction',
    subject: 'Chemistry',
    chapter: 'Ch 12: Aldehydes & Ketones',
    font: 'var(--font-body)',
    color: 'coral',
    date: '24/10/2026',
    time: '04:15 PM, Saturday',
    content: `• Aldol Condensation:\n  - Requires at least one α-hydrogen atom.\n  - Reagent: Dilute NaOH.\n  - Product: β-hydroxy aldehyde, dehydrates to α,β-unsaturated enal.\n\n• Cannizzaro Reaction:\n  - Requires zero α-hydrogen (HCHO, PhCHO).\n  - Reagent: 50% Concentrated KOH.\n  - Disproportionation into carboxylic acid salt + primary alcohol.`
  },
  {
    id: 'n-4',
    folderId: 'f-2',
    title: 'Markovnikov vs Anti-Markovnikov Rule',
    subject: 'Chemistry',
    chapter: 'Ch 13: Hydrocarbons',
    font: 'var(--font-mono)',
    color: 'pink',
    date: '23/10/2026',
    time: '05:30 PM, Friday',
    content: `• Markovnikov Addition: Electrophile H+ attaches to carbon with more hydrogens to form the more stable carbocation (3° > 2° > 1°).\n• Peroxide Effect (Kharasch): HBr in presence of organic peroxides yields free radical Anti-Markovnikov addition. Only works with HBr, not HCl or HI.`
  },
  {
    id: 'n-5',
    folderId: 'f-3',
    title: 'Integration by Parts (ILATE)',
    subject: 'Mathematics',
    chapter: 'Ch 7: Integrals',
    font: 'var(--font-mono)',
    color: 'lavender',
    date: '22/10/2026',
    time: '08:45 PM, Thursday',
    content: `∫ u·v dx = u·∫ v dx - ∫ [ (du/dx) · ∫ v dx ] dx\n\nPriority: I (Inverse) > L (Log) > A (Algebraic) > T (Trig) > E (Exp)\nKing's Property: ∫_0^a f(x)dx = ∫_0^a f(a - x)dx.\nOdd/Even Property: If f(-x) = -f(x), integral from -a to a is 0.`
  },
  {
    id: 'n-6',
    folderId: 'f-3',
    title: 'Shortest Distance Between Skew Lines',
    subject: 'Mathematics',
    chapter: 'Ch 11: 3D Geometry',
    font: 'var(--font-body)',
    color: 'yellow',
    date: '20/10/2026',
    time: '07:20 PM, Tuesday',
    content: `Lines: r = a1 + λ·b1 and r = a2 + μ·b2\n\nFormula: d = |(b1 × b2) · (a2 - a1)| / |b1 × b2|\nIf lines intersect, d = 0, meaning (b1 × b2) · (a2 - a1) = 0.`
  },
  {
    id: 'n-7',
    folderId: 'f-4',
    title: 'DNA Replication Machinery',
    subject: 'Biology',
    chapter: 'Ch 6: Molecular Inheritance',
    font: 'var(--font-body)',
    color: 'mint',
    date: '19/10/2026',
    time: '03:10 PM, Monday',
    content: `1. Helicase: Unwinds double helix at replication origin.\n2. Primase: Synthesizes short RNA starter primers.\n3. DNA Polymerase III: Elongates continuous leading strand and Okazaki fragments in 5' to 3' polarity.\n4. DNA Ligase: Forms phosphodiester bonds sealing discontinuous lagging fragments.`
  },
  {
    id: 'n-8',
    folderId: 'f-5',
    title: 'Asymptotic Analysis & Big O',
    subject: 'Comp Science',
    chapter: 'Unit 2: Computational Complexity',
    font: 'var(--font-mono)',
    color: 'slate',
    date: '15/10/2026',
    time: '06:30 PM, Wednesday',
    content: `• Hierarchy: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)\n• Binary Search: O(log n)\n• MergeSort: Always O(n log n)\n• QuickSort: Average O(n log n), Worst-case O(n²)\n• Hash Table Lookup: O(1) expected average`
  }
];

const DEFAULT_SUBJECTS = [
  { id: 'all', name: 'All Subjects' },
  { id: 'phy', name: 'Physics' },
  { id: 'chem', name: 'Chemistry' },
  { id: 'math', name: 'Mathematics' },
  { id: 'bio', name: 'Biology' },
  { id: 'cs', name: 'Comp Science' }
];

export default function Dashboard({ onNavigate, user, onLogout, initialView = 'dashboard' }) {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('gnosis.dashboard.theme');
      if (saved) return saved === 'dark';
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  function switchTheme() {
    setDark(!dark);
    try { localStorage.setItem('gnosis.dashboard.theme', dark ? 'light' : 'dark'); } catch {}
  }
  const baseUrl = import.meta.env.BASE_URL || '/';

  // Navigation state
  const [lecture, setLecture] = useState(null);
  const [practiceConfig, setPracticeConfig] = useState(null);
  const [resume, setResume] = useState(null);
  const readingKey = 'gnosis.reading.' + (user?.uid ? 'user.' + user.uid : 'guest');
  let bookmark;
  try { bookmark = JSON.parse(localStorage.getItem(readingKey)); } catch {}
  function practice(config) { setPracticeConfig(config); setActiveView('quiz'); }
  const [activeView, setActiveView] = useState(initialView);
  useEffect(() => {
    if (activeView !== 'player') setLecture(null);
    if (activeView !== 'quiz') setPracticeConfig(null);
    if (activeView !== 'ncert') setResume(null);
  }, [activeView]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth > 760);

  // Dynamic Avatar State
  const [currentAvatar, setCurrentAvatar] = useState(() => {
    return (
      localStorage.getItem('gnosis_active_avatar') ||
      user?.photoURL ||
      `${baseUrl}avatar/avatar1.jpg`
    );
  });

  useEffect(() => {
    const syncAvatar = () => {
      const saved = localStorage.getItem('gnosis_active_avatar');
      if (saved) setCurrentAvatar(saved);
      else if (user?.photoURL) setCurrentAvatar(user.photoURL);
    };

    window.addEventListener('gnosis_profile_updated', syncAvatar);
    window.addEventListener('storage', syncAvatar);

    return () => {
      window.removeEventListener('gnosis_profile_updated', syncAvatar);
      window.removeEventListener('storage', syncAvatar);
    };
  }, [user]);


  // Subjects Filter
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS);
  const [selectedSubject, setSelectedSubject] = useState('all');


  // Notes & Folders State with fallback persistence
  const [folders, setFolders] = useState(() => {
    try {
      const s = localStorage.getItem('gnosis_folders_v3');
      return s ? JSON.parse(s) : INITIAL_FOLDERS;
    } catch {
      return INITIAL_FOLDERS;
    }
  });

  const [notes, setNotes] = useState(() => {
    try {
      const s = localStorage.getItem('gnosis_notes_v3');
      return s ? JSON.parse(s) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  useEffect(() => {
    localStorage.setItem('gnosis_folders_v3', JSON.stringify(folders));
  }, [folders]);

  useEffect(() => {
    localStorage.setItem('gnosis_notes_v3', JSON.stringify(notes));
  }, [notes]);

  // Upload/Sync preloaded notes & folders to Cloud Firestore if logged in
  const [cloudProfile, setCloudProfile] = useState(null);
  useEffect(() => {
    if (!user?.uid) return;

    const syncCloudNotes = async () => {
      try {
        const { db } = await import('../../styles/lib/firebase');
        const { doc, getDoc, setDoc } = await import('firebase/firestore');
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        setCloudProfile({ uid: user.uid, name: snap.data()?.profile?.name });

        if (snap.exists() && snap.data().notes && snap.data().notes.length > 0) {
          setNotes(snap.data().notes);
          if (snap.data().folders && snap.data().folders.length > 0) {
            setFolders(snap.data().folders);
          }
        } else {
          // Initialize user document with rich preloaded folders & notes
          await setDoc(userRef, { notes, folders }, { merge: true });
        }
      } catch (e) {
        console.warn('Cloud notes sync fallback:', e);
      }
    };

    syncCloudNotes();
  }, [user?.uid]);

  const [activeFolderId, setActiveFolderId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  // Modal Inputs
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState('Physics');
  const [noteChapter, setNoteChapter] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteFont, setNoteFont] = useState('var(--font-body)');
  const [noteColor, setNoteColor] = useState('yellow');
  const [noteFolderId, setNoteFolderId] = useState('f-1');

  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderSubject, setNewFolderSubject] = useState('Physics');
  const [newFolderColor, setNewFolderColor] = useState('mint');


  const handleAddBooklet = () => {
    const name = window.prompt('Enter new subject / booklet title:');
    if (name && name.trim()) {
      const clean = name.trim();
      const newSub = { id: `sub_${Date.now()}`, name: clean };
      setSubjects(prev => [...prev, newSub]);
      setSelectedSubject(newSub.id);

      const newF = {
        id: `f_${Date.now()}`,
        name: `${clean} High-Yield Notes`,
        subject: clean,
        color: 'mint',
        date: 'Today',
        pdfTitle: `${clean} Reference Handout`
      };
      setFolders(prev => [newF, ...prev]);

      const newN = {
        id: `n_${Date.now()}`,
        folderId: newF.id,
        title: `${clean} Core Formulas`,
        subject: clean,
        chapter: 'Unit 1: Foundations',
        font: 'var(--font-body)',
        color: 'mint',
        date: 'Today',
        time: 'Just now',
        content: `Foundational study notes, key formulas, and derivations for ${clean}.`
      };
      setNotes(prev => [newN, ...prev]);
    }
  };

  const openNewNoteModal = () => {
    setEditingNote(null);
    setNoteTitle('');
    const curSubObj = subjects.find(s => s.id === selectedSubject);
    setNoteSubject(curSubObj && curSubObj.id !== 'all' ? curSubObj.name : 'Physics');
    setNoteChapter('');
    setNoteContent('');
    setNoteFont('var(--font-body)');
    setNoteColor('yellow');
    setNoteFolderId(activeFolderId || folders[0]?.id || 'f-1');
    setIsNoteModalOpen(true);
  };

  const openEditNote = (note) => {
    setEditingNote(note);
    setNoteTitle(note.title);
    setNoteSubject(note.subject || 'Physics');
    setNoteChapter(note.chapter || '');
    setNoteContent(note.content || '');
    setNoteFont(note.font || 'var(--font-body)');
    setNoteColor(note.color || 'yellow');
    setNoteFolderId(note.folderId || 'f-1');
    setIsNoteModalOpen(true);
  };

  const insertFormatting = (prefix, suffix = '') => {
    const textarea = document.getElementById('note-editor-box');
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const sel = noteContent.substring(start, end);
    const updated = noteContent.substring(0, start) + prefix + (sel || 'text') + suffix + noteContent.substring(end);
    setNoteContent(updated);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length + (sel ? 0 : 4));
    }, 10);
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
    const timeStr = `${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}, ${now.toLocaleDateString([], { weekday: 'long' })}`;

    if (editingNote) {
      setNotes(prev => prev.map(n => n.id === editingNote.id ? {
        ...n,
        title: noteTitle.trim(),
        subject: noteSubject,
        chapter: noteChapter.trim(),
        content: noteContent.trim(),
        font: noteFont,
        color: noteColor,
        folderId: noteFolderId
      } : n));
    } else {
      const newN = {
        id: `note_${Date.now()}`,
        folderId: noteFolderId,
        title: noteTitle.trim(),
        subject: noteSubject,
        chapter: noteChapter.trim(),
        font: noteFont,
        color: noteColor,
        date: dateStr,
        time: timeStr,
        content: noteContent.trim()
      };
      setNotes(prev => [newN, ...prev]);
    }
    setIsNoteModalOpen(false);
  };

  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

    const newF = {
      id: `f_${Date.now()}`,
      name: newFolderName.trim(),
      subject: newFolderSubject,
      color: newFolderColor,
      date: dateStr,
      pdfTitle: `${newFolderName.trim()} High-Yield Notes`
    };
    setFolders(prev => [newF, ...prev]);
    setNewFolderName('');
    setIsFolderModalOpen(false);
  };

  const currentFolder = folders.find(f => f.id === activeFolderId);
  const activeSubjectName = subjects.find(s => s.id === selectedSubject)?.name || 'All Subjects';

  const filteredFolders = folders.filter(f => {
    if (selectedSubject === 'all') return true;
    return f.subject.toLowerCase() === activeSubjectName.toLowerCase();
  });

  const displayedNotes = notes.filter(n => {
    const matchesSearch = (
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.chapter && n.chapter.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (n.subject && n.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesSubject = (selectedSubject === 'all') || (n.subject.toLowerCase() === activeSubjectName.toLowerCase());

    if (activeFolderId) return matchesSearch && n.folderId === activeFolderId;
    return matchesSearch && matchesSubject;
  });


  if (activeView === 'profile') {
    return (
      <div data-study-theme={dark ? 'dark' : 'light'}><Profile 
        user={user} 
        onBackToDashboard={() => setActiveView('dashboard')} 
        onLogout={onLogout} 
      /></div>
    );
  }

  return (
    <div data-study-theme={dark ? 'dark' : 'light'} className={activeView === 'ncert' ? 'ncert-dashboard' : activeView === 'quiz' ? 'quiz-dashboard' : activeView === 'dashboard' ? 'study-shell' : undefined} style={{
      backgroundColor: '#e9ede9', 
      width: '100vw',
      minHeight: '100vh',
      padding: '16px 18px', 
      margin: '0',
      display: 'flex', 
      flexDirection: 'row',
      gap: '18px',
      boxSizing: 'border-box',
      overflowX: 'hidden'
    }}>
      
      {/* ================= 1. SIDEBAR ================= */}
      {isSidebarOpen ? (
        <aside style={{ 
          width: '240px', 
          flexShrink: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'space-between',
          backgroundColor: '#ffffff', 
          borderRadius: '28px',
          border: '1px solid rgba(0,0,0,0.04)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          padding: '22px 16px',
          boxSizing: 'border-box',
          minHeight: 'calc(100vh - 32px)',
          transition: 'all 0.25s ease'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px', marginBottom: '24px' }}>
              <div 
                onClick={() => { setActiveView('dashboard'); onNavigate && onNavigate('home'); }} 
                style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
              >
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '14px',
                  backgroundColor: 'var(--emerald-800)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 14px rgba(20, 83, 45, 0.25)'
                }}>
                  <GraduationCap size={22} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '20px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', letterSpacing: '-0.5px' }}>
                    Gnosis
                  </span>
                  <span className="study-sidebar-badge" style={{ fontSize: '10px', fontWeight: 800, padding: '2px 7px', borderRadius: '9999px' }}>
                    EDU
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsSidebarOpen(false)}
                title="Collapse sidebar"
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '10px',
                  backgroundColor: '#f5f5f1',
                  border: 'none',
                  color: '#71717a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <PanelLeftClose size={16} />
              </button>
            </div>

            {[
              ['Workspace', [['dashboard', 'Dashboard', LayoutGrid]]],
              ['Study tools', [['ncert', 'NCERT Hub', BookOpen], ['player', 'Videos', PlaySquare], ['quiz', 'Quiz', HelpCircle], ['notes', 'Keep notes', FileEdit], ['socratic', 'Socratic AI', BrainCircuit]]],
              ['Account', [['profile', 'Profile', User], ['logout', 'Logout', LogOut]]]
            ].map(([group, links]) => <nav className="gn-sidebar-group" aria-label={group} key={group}>
              <h2>{group}</h2>
              {links.map(([view, label, Icon]) => <button key={view} aria-current={activeView === view ? 'page' : undefined}
                onClick={() => {
                  if (view === 'logout') { if (onLogout) onLogout(); else onNavigate?.('home'); return; }
                  setActiveView(view);
                  if (view === 'notes' || view === 'dashboard') setActiveFolderId(null);
                  if (window.innerWidth <= 760) setIsSidebarOpen(false);
                }}>
                <Icon size={18} aria-hidden="true"/><span>{label}</span>
                {view === 'notes' && <small className="study-sidebar-badge">{notes.length}</small>}
                {view === 'socratic' && <small className="gn-soon">Soon</small>}
              </button>)}
            </nav>)}

          </div>


        </aside>
      ) : (
        <button
          onClick={() => setIsSidebarOpen(true)}
          title="Open sidebar"
          style={{
            position: 'fixed',
            top: '20px',
            left: '20px',
            zIndex: 40,
            width: '40px',
            height: '40px',
            borderRadius: '14px',
            backgroundColor: '#ffffff',
            border: 'none',
            color: '#18181b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0,0,0,0.08)'
          }}
        >
          <PanelLeftOpen size={18} />
        </button>
      )}

      {/* ================= 2. MAIN VIEW AREA ================= */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        minWidth: 0,
        boxSizing: 'border-box'
      }}>
        
        {/* UNIVERSAL TOP HEADER */}
        <header className={isSidebarOpen ? undefined : "study-collapsed"} style={{
          backgroundColor: '#ffffff',
          borderRadius: '26px',
          border: '1px solid rgba(0,0,0,0.04)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          padding: '12px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          boxSizing: 'border-box',
          width: '100%',
          position: 'relative'
        }}>
          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: 900, 
            fontFamily: 'var(--font-heading)', 
            color: '#18181b', 
            letterSpacing: '-0.5px', 
            margin: 0,
            flexShrink: 0
          }}>
            {activeView === 'dashboard' ? 'Dashboard' : activeView === 'notes' ? (activeFolderId ? currentFolder?.name : 'Keep Notes') : activeView === 'ncert' ? 'NCERT Hub' : activeView === 'quiz' ? 'Quiz' : activeView === 'socratic' ? 'Socratic AI Engine' : 'Hindi & Hinglish Videos'}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {activeView === 'notes' ? <div style={{ position: 'relative', width: 'min(280px, 35vw)', display: 'flex', alignItems: 'center' }}>
              <Search size={16} color="#18181b" style={{ position: 'absolute', left: '16px', pointerEvents: 'none' }} />
              <input 
                type="text" 
                placeholder="Search notes or formulas..."
                aria-label="Search notes"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 18px 9px 42px',
                  backgroundColor: '#f5f5f1',
                  border: 'none',
                  borderRadius: '9999px',
                  outline: 'none',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#18181b'
                }}
              />
            </div>

            : <span className="study-date">{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>}
            <button className="study-theme-switch" aria-label="Dark mode" aria-pressed={dark}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={switchTheme}>
              {dark ? <Sun size={18}/> : <Moon size={18}/>}
            </button>
            <img
              onClick={() => setActiveView('profile')}
              src={currentAvatar} 
              alt="User Profile" 
              title="View Candidate Profile"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `${baseUrl}avatar/avatar1.jpg`;
              }}
              style={{ 
                width: '38px', 
                height: '38px', 
                borderRadius: '50%', 
                objectFit: 'cover',
                border: '2px solid #ffffff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                cursor: 'pointer'
              }}
            />
          </div>
        </header>

        {/* ================= 3. ACTIVE VIEW CONTENT ================= */}
        {activeView === 'dashboard' ? (
          <StudyOverview bookmark={bookmark} continueReading={() => { setResume(bookmark); setActiveView('ncert'); }} key={user?.uid || 'guest'} uid={user?.uid}
            accountName={(cloudProfile?.uid === user?.uid && cloudProfile?.name) || user?.displayName}
            notes={notes} open={view => {
            setActiveFolderId(null);
            setSelectedSubject('all');
            setSearchQuery('');
            setActiveView(view);
          }} />
        ) : activeView === 'notes' ? (
          /* ================= SINGLE NATIVE NOTES VIEW ================= */
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '30px',
            border: '1px solid rgba(0,0,0,0.04)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            boxSizing: 'border-box',
            width: '100%',
            minHeight: '620px'
          }}>
            {activeFolderId && currentFolder ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    onClick={() => setActiveFolderId(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      borderRadius: '12px',
                      backgroundColor: '#f5f5f1',
                      border: 'none',
                      color: '#18181b',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    <ArrowLeft size={16} />
                    <span>Back to All Folders</span>
                  </button>

                  <button
                    onClick={openNewNoteModal}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '9px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--emerald-800)',
                      color: '#ffffff',
                      border: 'none',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <Plus size={15} />
                    <span>New Note in Folder</span>
                  </button>
                </div>

                <div style={{
                  padding: '22px',
                  borderRadius: '24px',
                  backgroundColor: `var(--night-panel, ${COLOR_PRESETS.find(c => c.id === currentFolder.color)?.bg || '#fefce8'})`,
                  border: `1px solid ${COLOR_PRESETS.find(c => c.id === currentFolder.color)?.border || '#fef08a'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 800, backgroundColor: '#ffffff', color: '#18181b', padding: '2px 8px', borderRadius: '9999px' }}>
                        {currentFolder.subject}
                      </span>
                      <span style={{ fontSize: '11px', color: '#71717a' }}>Updated {currentFolder.date}</span>
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                      {currentFolder.name}
                    </h3>
                  </div>
                </div>

                <div style={{
                  padding: '16px 20px',
                  borderRadius: '18px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #ebece6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', backgroundColor: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FileCode size={20} />
                    </div>
                    <div>
                      <h5 style={{ fontSize: '13px', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                        {currentFolder.pdfTitle || 'Official Chapter Resource Book (PDF)'}
                      </h5>
                      <p style={{ fontSize: '11px', color: '#71717a', margin: '2px 0 0 0' }}>Official NCERT Module • High-yield summaries</p>
                    </div>
                  </div>

                  <span style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    backgroundColor: '#fef3c7',
                    border: '1px solid #fde68a',
                    color: '#92400e',
                    fontSize: '11px',
                    fontWeight: 800,
                    fontFamily: 'var(--font-heading)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Download size={13} />
                    <span>Coming Soon</span>
                  </span>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                    {selectedSubject === 'all' ? 'All Subject Folders' : `${activeSubjectName} Folders`}
                  </h3>
                  <select aria-label="Filter notes by subject" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}>
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  <button className="study-add" onClick={handleAddBooklet}>+ Add booklet</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
                  {filteredFolders.map(folder => {
                    const colorConfig = COLOR_PRESETS.find(c => c.id === folder.color) || COLOR_PRESETS[0];

                    return (
                      <div
                        key={folder.id}
                        onClick={() => setActiveFolderId(folder.id)}
                        style={{
                          backgroundColor: `var(--night-panel, ${colorConfig.bg})`,
                          border: `1px solid ${colorConfig.border}`,
                          borderRadius: '20px',
                          padding: '18px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          minHeight: '125px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                          cursor: 'pointer',
                          transition: 'transform 0.15s ease'
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '12px',
                            backgroundColor: colorConfig.iconBg,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: colorConfig.text
                          }}>
                            <Folder size={18} />
                          </div>

                          <span style={{ fontSize: '10px', fontWeight: 800, backgroundColor: 'rgba(255,255,255,0.7)', color: colorConfig.text, padding: '2px 8px', borderRadius: '9999px' }}>
                            {folder.subject}
                          </span>
                        </div>

                        <div>
                          <h4 style={{ fontSize: '14px', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#18181b', margin: '0 0 2px 0' }}>
                            {folder.name}
                          </h4>
                          <span style={{ fontSize: '11px', color: '#71717a' }}>{folder.date}</span>
                        </div>
                      </div>
                    );
                  })}

                  <button
                    onClick={() => setIsFolderModalOpen(true)}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '2px dashed #d4d4d8',
                      borderRadius: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      minHeight: '125px',
                      cursor: 'pointer',
                      color: '#18181b'
                    }}
                  >
                    <div style={{ width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--night-raised, #f4f4f5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FolderPlus size={18} />
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>New folder</span>
                  </button>
                </div>
              </div>
            )}

            {/* NOTES GRID */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                  {activeFolderId ? `Notes in ${currentFolder?.name}` : (selectedSubject === 'all' ? 'All Study Notes' : `${activeSubjectName} Study Notes`)}
                </h3>

                <button
                  onClick={openNewNoteModal}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--emerald-800)',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  <Plus size={14} />
                  <span>New Note</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
                {displayedNotes.map(note => {
                  const colorConfig = COLOR_PRESETS.find(c => c.id === note.color) || COLOR_PRESETS[1];

                  return (
                    <div
                      key={note.id}
                      onClick={() => openEditNote(note)}
                      style={{
                        backgroundColor: `var(--night-panel, ${colorConfig.bg})`,
                        border: `1px solid ${colorConfig.border}`,
                        borderRadius: '22px',
                        padding: '18px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '220px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                        cursor: 'pointer',
                        transition: 'transform 0.15s ease'
                      }}
                      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                          <span style={{ fontSize: '10.5px', color: '#71717a', fontWeight: 600 }}>{note.date}</span>
                          <div style={{ width: '24px', height: '24px', borderRadius: '7px', backgroundColor: '#18181b', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Edit3 size={12} />
                          </div>
                        </div>

                        <h4 style={{ fontSize: '14.5px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: '0 0 6px 0', lineHeight: 1.3 }}>
                          {note.title}
                        </h4>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '9.5px', fontWeight: 800, backgroundColor: '#ffffff', color: `var(--night-text, ${colorConfig.text})`, padding: '2px 7px', borderRadius: '9999px' }}>
                            {note.subject}
                          </span>
                          {note.chapter && (
                            <span style={{ fontSize: '9.5px', fontWeight: 600, backgroundColor: 'rgba(255,255,255,0.7)', color: '#52525b', padding: '2px 7px', borderRadius: '9999px' }}>
                              {note.chapter}
                            </span>
                          )}
                        </div>

                        <p style={{
                          fontSize: '11.5px',
                          lineHeight: 1.5,
                          color: '#52525b',
                          fontFamily: note.font || 'var(--font-body)',
                          margin: 0,
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          whiteSpace: 'pre-line'
                        }}>
                          {note.content}
                        </p>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', paddingTop: '10px', borderTop: '1px solid rgba(0,0,0,0.05)', color: '#71717a', fontSize: '10px' }}>
                        <Clock size={11} />
                        <span>{note.time}</span>
                      </div>
                    </div>
                  );
                })}

                <button
                  onClick={openNewNoteModal}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '2px dashed #d4d4d8',
                    borderRadius: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    minHeight: '220px',
                    cursor: 'pointer',
                    color: '#18181b'
                  }}
                >
                  <div style={{ width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--night-raised, #f4f4f5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Plus size={18} />
                  </div>
                  <span style={{ fontSize: '12.5px', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Add note</span>
                </button>
              </div>
            </div>
          </div>
        ) : activeView === 'ncert' ? (
          <React.Suspense fallback={<p role="status">Opening library...</p>}><NcertHub watch={item => { setLecture(item); setActiveView('player'); }} practice={practice} resume={resume} readingKey={readingKey}/></React.Suspense>
        ) : activeView === 'quiz' ? (
          <React.Suspense fallback={<p role="status">Loading quiz...</p>}>
            <Quiz practiceConfig={practiceConfig} key={user?.uid || 'guest'} uid={user?.uid} />
          </React.Suspense>
        ) : activeView === 'player' ? (
          <React.Suspense fallback={<p role="status">Loading videos…</p>}>
            <HindiVideoLibrary initialLecture={lecture} onSaveNote={(lecture, content) => {
              const now = new Date();
              const folder = folders.find(item => item.subject === lecture.subject);
              const note = {
                id: crypto.randomUUID(),
                folderId: folder?.id || null,
                title: `Lecture Notes: ${lecture.title}`,
                subject: lecture.subject,
                chapter: lecture.chapter,
                content,
                color: 'mint',
                font: 'var(--font-body)',
                date: now.toLocaleDateString('en-GB'),
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              };
              setNotes(previous => [note, ...previous]);
            }} />
          </React.Suspense>
        ) : (
          /* ================= COMING SOON SCREENS FOR THE 3 FEATURES ================= */
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '30px',
            padding: '24px',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            {/* 2. Socratic AI Coming Soon Screen */}
            {activeView === 'socratic' && (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                maxWidth: '600px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  backgroundColor: '#eef9f2',
                  color: '#15803d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <BrainCircuit size={32} />
                </div>
                <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.08em', color: '#b45309', backgroundColor: '#fef3c7', padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase' }}>
                  Feature In Active Development
                </span>
                <h2 style={{ fontSize: '24px', fontWeight: 900, color: 'var(--night-text, #0f172a)', margin: 0 }}>
                  Socratic AI Hint Engine
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--night-muted, #64748b)', lineHeight: 1.6, margin: 0 }}>
                  Our real-time Socratic hint generator guides aspirants step-by-step through complex numerical roadblocks without immediately revealing answers. This feature will be added soon.
                </p>
                <button
                  onClick={() => setActiveView('dashboard')}
                  style={{
                    marginTop: '8px',
                    padding: '10px 22px',
                    borderRadius: '14px',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  Back to Dashboard
                </button>
              </div>
            )}

          </div>
        )}

      </div>

      {/* MODAL: RICH NOTE CREATOR & EDITOR */}
      {isNoteModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(5px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="study-editor" style={{
            width: '100%',
            maxWidth: '620px',
            backgroundColor: '#ffffff',
            borderRadius: '26px',
            padding: '24px 28px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.18)',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                {editingNote ? 'Edit Study Note' : 'Create New Note'}
              </h3>
              <button onClick={() => setIsNoteModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#71717a' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveNote} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Note Title *
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Wave Optics Formulae" 
                  value={noteTitle}
                  onChange={e => setNoteTitle(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid #e4e4e7',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                    Subject
                  </label>
                  <select 
                    value={noteSubject}
                    onChange={e => setNoteSubject(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '12px',
                      border: '1px solid #e4e4e7',
                      fontSize: '12px',
                      outline: 'none',
                      backgroundColor: '#ffffff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {subjects.filter(s => s.id !== 'all').map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                    Chapter (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ch 10" 
                    value={noteChapter}
                    onChange={e => setNoteChapter(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '12px',
                      border: '1px solid #e4e4e7',
                      fontSize: '12px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                    Folder
                  </label>
                  <select 
                    value={noteFolderId}
                    onChange={e => setNoteFolderId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '9px 12px',
                      borderRadius: '12px',
                      border: '1px solid #e4e4e7',
                      fontSize: '12px',
                      outline: 'none',
                      backgroundColor: '#ffffff',
                      boxSizing: 'border-box'
                    }}
                  >
                    {folders.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Font Style
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                  {[
                    { label: 'Inter (Clean)', value: 'var(--font-body)' },
                    { label: 'Jakarta (Display)', value: 'var(--font-heading)' },
                    { label: 'JetBrains (Formulas)', value: 'var(--font-mono)' }
                  ].map(f => (
                    <button
                      type="button"
                      key={f.value}
                      aria-pressed={noteFont === f.value}
                      onClick={() => setNoteFont(f.value)}
                      style={{
                        padding: '7px 10px',
                        borderRadius: '10px',
                        border: noteFont === f.value ? '2px solid var(--emerald-800)' : '1px solid #e4e4e7',
                        backgroundColor: noteFont === f.value ? 'var(--editor-selected, #eef9f2)' : '#ffffff',
                        color: noteFont === f.value ? '#14532d' : '#18181b',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Color Theme ({COLOR_PRESETS.length} colors)
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {COLOR_PRESETS.map(c => (
                    <button
                      type="button"
                      key={c.id}
                      onClick={() => setNoteColor(c.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '9999px',
                        backgroundColor: c.bg,
                        border: noteColor === c.id ? `2px solid ${c.text}` : `1px solid ${c.border}`,
                        color: c.text,
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {noteColor === c.id && <Check size={12} />}
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a' }}>
                    Note Content
                  </label>

                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button type="button" title="Bold" onClick={() => insertFormatting('**', '**')} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #e4e4e7', background: 'var(--night-raised, #f4f4f5)', cursor: 'pointer' }}>
                      <Bold size={13} />
                    </button>
                    <button type="button" title="Italic" onClick={() => insertFormatting('*', '*')} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #e4e4e7', background: 'var(--night-raised, #f4f4f5)', cursor: 'pointer' }}>
                      <Italic size={13} />
                    </button>
                    <button type="button" title="Heading" onClick={() => insertFormatting('## ')} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #e4e4e7', background: 'var(--night-raised, #f4f4f5)', cursor: 'pointer' }}>
                      <Heading2 size={13} />
                    </button>
                    <button type="button" title="Bullet List" onClick={() => insertFormatting('• ')} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #e4e4e7', background: 'var(--night-raised, #f4f4f5)', cursor: 'pointer' }}>
                      <List size={13} />
                    </button>
                    <button type="button" title="Numbered List" onClick={() => insertFormatting('1. ')} style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #e4e4e7', background: 'var(--night-raised, #f4f4f5)', cursor: 'pointer' }}>
                      <ListOrdered size={13} />
                    </button>
                  </div>
                </div>

                <textarea 
                  id="note-editor-box"
                  rows={6}
                  placeholder="Type derivations, concepts, definitions..."
                  value={noteContent}
                  onChange={e => setNoteContent(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    border: '1px solid #e4e4e7',
                    fontSize: '13px',
                    fontFamily: noteFont,
                    outline: 'none',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: editingNote ? 'space-between' : 'flex-end', alignItems: 'center', marginTop: '6px' }}>
                {editingNote && (
                  <button
                    type="button"
                    onClick={() => {
                      setNotes(prev => prev.filter(n => n.id !== editingNote.id));
                      setIsNoteModalOpen(false);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      fontSize: '12px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    Delete Note
                  </button>
                )}

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setIsNoteModalOpen(false)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--night-raised, #f4f4f5)',
                      border: 'none',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{
                      padding: '8px 20px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--emerald-800)',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {editingNote ? 'Save Changes' : 'Create Note'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE FOLDER */}
      {isFolderModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(5px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="study-editor" style={{
            width: '100%',
            maxWidth: '440px',
            backgroundColor: '#ffffff',
            borderRadius: '26px',
            padding: '24px 26px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.18)',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 900, fontFamily: 'var(--font-heading)', color: '#18181b', margin: 0 }}>
                Create New Folder
              </h3>
              <button onClick={() => setIsFolderModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#71717a' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateFolder} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Folder Name
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Modern Physics PYQs" 
                  value={newFolderName}
                  onChange={e => setNewFolderName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid #e4e4e7',
                    fontSize: '13px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Associated Subject
                </label>
                <select 
                  value={newFolderSubject}
                  onChange={e => setNewFolderSubject(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid #e4e4e7',
                    fontSize: '13px',
                    outline: 'none',
                    backgroundColor: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                >
                  {subjects.filter(s => s.id !== 'all').map(s => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                  <option value="General">General</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', color: '#71717a', display: 'block', marginBottom: '6px' }}>
                  Theme Color
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {COLOR_PRESETS.slice(0, 6).map(c => (
                    <button
                      type="button"
                      key={c.id}
                      onClick={() => setNewFolderColor(c.id)}
                      style={{
                        padding: '5px 10px',
                        borderRadius: '9999px',
                        backgroundColor: c.bg,
                        border: newFolderColor === c.id ? `2px solid ${c.text}` : `1px solid ${c.border}`,
                        color: c.text,
                        fontSize: '11px',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsFolderModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--night-raised, #f4f4f5)',
                    border: 'none',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 20px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--emerald-800)',
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  Create Folder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
