import React, { useState, useEffect } from 'react';

const LECTURE_SERIES = [
  {
    id: 'lec-1',
    subject: 'Physics',
    chapter: 'Ch 04: Laws of Motion',
    title: "Newton's Laws of Motion & Friction One-Shot",
    instructor: 'Class 11 Physics',
    duration: '1h 24m',
    embedId: 'glDU96h8A48',
    timestamps: [
      { time: '00:47', seconds: 47, label: 'What Causes Motion?' },
      { time: '14:20', seconds: 860, label: 'First Law of Motion & Inertia' },
      { time: '32:10', seconds: 1930, label: 'Second Law: Momentum & Force Equation' },
      { time: '52:15', seconds: 3135, label: 'Third Law & Free Body Diagrams' },
      { time: '1:08:40', seconds: 4120, label: 'Friction: Static vs Limiting Threshold' }
    ]
  },
  {
    id: 'lec-2',
    subject: 'Chemistry',
    chapter: 'Ch 08: Hydrocarbons',
    title: 'Organic Chemistry IUPAC & Functional Groups',
    instructor: 'Class 11 Chemistry',
    duration: '52m',
    embedId: 'TSG30btSrnA',
    timestamps: [
      { time: '01:10', seconds: 70, label: 'Classification of Functional Groups' },
      { time: '12:40', seconds: 760, label: 'Hydrocarbon Skeleton Analysis' },
      { time: '25:15', seconds: 1515, label: 'IUPAC Priority Rules' },
      { time: '41:30', seconds: 2490, label: 'Common JEE Misconceptions' }
    ]
  },
  {
    id: 'lec-3',
    subject: 'Mathematics',
    chapter: 'Ch 12: Calculus Fundamentals',
    title: 'Essence of Calculus: Derivatives & Limits',
    instructor: '3Blue1Brown',
    duration: '17m',
    embedId: 'WUvTyaaNkzM',
    timestamps: [
      { time: '00:00', seconds: 0, label: 'Intuition Behind Calculus' },
      { time: '03:15', seconds: 195, label: 'Geometry of Changing Areas' },
      { time: '08:40', seconds: 520, label: 'The Derivative Formula' },
      { time: '13:20', seconds: 800, label: 'Approximations and Limits' }
    ]
  }
];

const DARK_COLORS = {
  surface: '#0f0f0f', panel: '#1f1f1f', field: '#121212', control: '#272727',
  border: '#3f3f3f', text: '#f1f1f1', muted: '#aaaaaa', accent: '#3ea6ff',
  accentText: '#0f0f0f', link: '#a5f3bd', error: '#fca5a5',
  pin: '#2b2313', pinBorder: '#5a431c', pinText: '#fef08a',
};

const DASHBOARD_COLORS = {
  surface: 'var(--bg-card)', panel: 'var(--night-panel,#f5f5f1)', field: 'var(--bg-card)', control: 'var(--bg-card)',
  border: '#d9e1d8', text: 'var(--slate-900)', muted: 'var(--slate-600)', accent: 'var(--emerald-800)',
  accentText: '#fff', link: 'var(--night-link,var(--emerald-800))', error: 'var(--night-error,#991b1b)',
  pin: '#edf5ee', pinBorder: '#c9decc', pinText: 'var(--emerald-900)',
};

export default function VideoTunnel({ isFullScreen: fullscreenProp, onToggleFullScreen, lectures = LECTURE_SERIES, onSaveNote, dashboardTheme = false }) {
  const colors = dashboardTheme ? DASHBOARD_COLORS : DARK_COLORS;
  const [selectedLecture, setSelectedLecture] = useState(lectures[0]);
  const [fullscreen, setFullscreen] = useState(false);
  const isFullScreen = fullscreenProp ?? fullscreen;
  const [activeSeconds, setActiveSeconds] = useState(0);
  const [customUrl, setCustomUrl] = useState('');
  const [linkError, setLinkError] = useState('');
  const [lectureNotes, setLectureNotes] = useState('');
  const [noteStatus, setNoteStatus] = useState('');
  const [pinnedTimestamps, setPinnedTimestamps] = useState([]);
  const [showBottomNotes, setShowBottomNotes] = useState(true);

  // Sync state with native browser fullscreen events
  useEffect(() => {
    const handleFsChange = () => {
      const isCurrentlyFs = Boolean(document.fullscreenElement);
      setFullscreen(isCurrentlyFs);
      if (isCurrentlyFs !== isFullScreen && onToggleFullScreen) {
        onToggleFullScreen();
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, [isFullScreen, onToggleFullScreen]);

  const handleFullScreenToggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleLoadCustomUrl = (e) => {
    e.preventDefault();
    let videoId = customUrl.trim();
    if (!/^[\w-]{11}$/.test(videoId)) {
      try {
        const url = new URL(/^https?:\/\//i.test(videoId) ? videoId : `https://${videoId}`);
        const [, section, id] = url.pathname.split('/');
        if (url.hostname === 'youtu.be') videoId = section;
        else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
          videoId = section === 'watch' ? url.searchParams.get('v') : ['embed', 'live', 'shorts'].includes(section) ? id : null;
        }
      } catch {
        videoId = null;
      }
    }
    if (videoId && /^[\w-]{11}$/.test(videoId)) {
      setSelectedLecture({
        id: `custom-${Date.now()}`,
        subject: 'Custom',
        chapter: 'Pasted Stream',
        title: 'Custom YouTube Lecture',
        embedId: videoId,
        timestamps: [
          { time: '00:00', seconds: 0, label: 'Start of Lecture' }
        ]
      });
      setActiveSeconds(0);
      setCustomUrl('');
      setLinkError('');
      setPinnedTimestamps([]);
    } else {
      setLinkError('Enter a valid YouTube video link or ID.');
    }
  };

  const handleTimestampJump = (seconds) => {
    setActiveSeconds(seconds);
  };

  const handlePinCurrentTime = (label, timeStr) => {
    const entry = {
      id: `ts-${Date.now()}`,
      time: timeStr,
      label
    };
    setPinnedTimestamps((prev) => [entry, ...prev]);
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      backgroundColor: colors.surface,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      borderRadius: isFullScreen ? '0px' : '20px',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      fontFamily: 'var(--font-body)',
      boxSizing: 'border-box'
    }}>
      
      {/* ================= 1. HEADER CONTROL BAR ================= */}
      <div style={{
        padding: '12px 24px',
        backgroundColor: colors.panel,
        borderBottom: `1px solid ${colors.border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        flexShrink: 0
      }}>
        {/* Left: Active Chapter Info */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '10px', fontWeight: 900, backgroundColor: colors.accent, color: colors.accentText, padding: '2px 8px', borderRadius: '999px' }}>
              {selectedLecture.subject}
            </span>
            <span style={{ fontSize: '11px', color: colors.muted }}>{selectedLecture.chapter}</span>
          </div>
          <h2 style={{ fontSize: '16px', fontWeight: 800, margin: '4px 0 0', color: colors.text }}>
            {selectedLecture.title}
          </h2>
        </div>

        {/* Right: Controls & Fullscreen Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <form onSubmit={handleLoadCustomUrl} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <input
              type="text"
              value={customUrl}
              onChange={(e) => { setCustomUrl(e.target.value); setLinkError(''); }}
              aria-label="YouTube lecture link or video ID"
              placeholder="Paste YouTube Link / ID..."
              style={{
                backgroundColor: colors.field,
                border: `1px solid ${colors.border}`,
                borderRadius: '6px',
                padding: '5px 10px',
                color: colors.text,
                fontSize: '11px',
                width: '170px'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: colors.control,
                border: `1px solid ${colors.border}`,
                color: colors.text,
                padding: '5px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Load
            </button>
          </form>

          {(lectures.length > 1 || selectedLecture.id.startsWith('custom-')) && <select
            aria-label="Choose a lecture"
            value={selectedLecture.id}
            onChange={(e) => {
              const lec = lectures.find((l) => l.id === e.target.value);
              if (lec) {
                setSelectedLecture(lec);
                setActiveSeconds(0);
                setPinnedTimestamps([]);
              }
            }}
            style={{
              backgroundColor: colors.control,
              border: `1px solid ${colors.border}`,
              color: colors.text,
              borderRadius: '6px',
              padding: '5px 8px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {selectedLecture.id.startsWith('custom-') && <option value={selectedLecture.id}>Custom lecture</option>}
            {lectures.map((l) => (
              <option key={l.id} value={l.id}>
                {l.subject} · {l.chapter}
              </option>
            ))}
          </select>}

          <button
            onClick={() => setShowBottomNotes((v) => !v)}
            style={{
              backgroundColor: showBottomNotes ? colors.accent : colors.control,
              border: `1px solid ${colors.border}`,
              color: showBottomNotes ? colors.accentText : colors.text,
              padding: '5px 12px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {showBottomNotes ? 'Hide Notes' : 'Show Notes'}
          </button>

          {/* Native Fullscreen Trigger */}
          <button
            onClick={handleFullScreenToggle}
            style={{
              backgroundColor: isFullScreen ? colors.accent : colors.control,
              border: `1px solid ${colors.border}`,
              color: isFullScreen ? colors.accentText : colors.text,
              padding: '5px 14px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
          </button>
        </div>
      </div>
      {linkError && <p role="alert" style={{ padding: '8px 20px', color: colors.error }}>{linkError}</p>}

      {/* ================= 2. UPPER VIDEO PLAYER ================= */}
      <div style={{
        flex: 'none',
        width: '100%',
        backgroundColor: '#000000',
        position: 'relative',
        aspectRatio: '16 / 9',
        overflow: 'hidden'
      }}>
        <iframe
          key={`${selectedLecture.embedId}-${activeSeconds}`}
          src={`https://www.youtube.com/embed/${selectedLecture.embedId}?autoplay=1&start=${activeSeconds}&rel=0&modestbranding=1&playsinline=1`}
          title={selectedLecture.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block'
          }}
        />
      </div>
      <a href={`https://www.youtube.com/watch?v=${selectedLecture.embedId}`} target="_blank" rel="noreferrer" style={{ alignSelf: 'flex-end', padding: '8px 20px', color: colors.link, fontSize: '12px' }}>Watch on YouTube</a>

      {/* ================= 3. LOWER NOTES & TIMESTAMPS CONSOLE ================= */}
      {showBottomNotes && (
        <div style={{
          minHeight: '240px',
          backgroundColor: colors.panel,
          borderTop: `1px solid ${colors.border}`,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))',
          gap: '16px',
          padding: '14px 20px',
          boxSizing: 'border-box',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          
          {/* Bottom Left: Chapters & Pinned Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '215px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: colors.muted, textTransform: 'uppercase' }}>
                Interactive Timestamps (Click to Jump)
              </span>
              <span style={{ fontSize: '10.5px', color: colors.muted }}>{selectedLecture.duration}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {selectedLecture.timestamps.map((ts, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    backgroundColor: colors.control,
                    border: `1px solid ${colors.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px'
                  }}
                >
                  <button type="button"
                    onClick={() => handleTimestampJump(ts.seconds)}
                    style={{ background: 'none', border: 0, textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}
                  >
                    <span style={{ fontSize: '11px', fontFamily: 'monospace', color: colors.link, fontWeight: 800 }}>
                      {ts.time}
                    </span>
                    <span style={{ fontSize: '11px', color: colors.text, fontWeight: 500 }}>
                      {ts.label}
                    </span>
                  </button>

                  <button
                    onClick={() => handlePinCurrentTime(ts.label, ts.time)}
                    style={{
                      background: 'none',
                      border: `1px solid ${colors.border}`,
                      borderRadius: '4px',
                      color: colors.muted,
                      fontSize: '9.5px',
                      padding: '2px 6px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    + Pin
                  </button>
                </div>
              ))}
            </div>

            {pinnedTimestamps.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                {pinnedTimestamps.map((item) => (
                  <span
                    key={item.id}
                    style={{
                      fontSize: '10px',
                      backgroundColor: colors.pin,
                      border: `1px solid ${colors.pinBorder}`,
                      color: colors.pinText,
                      padding: '2px 6px',
                      borderRadius: '4px'
                    }}
                  >
                    [{item.time}] {item.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Right: In-Lecture Formula Scratchpad */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{ fontSize: '11px', fontWeight: 800, color: colors.muted, textTransform: 'uppercase' }}>
                In-Lecture Formula Scratchpad
              </span>
              {noteStatus && <span role="status" style={{ fontSize: '10px', color: colors.link }}>{noteStatus}</span>}
            </div>

            <textarea
              value={lectureNotes}
              onChange={(e) => { setLectureNotes(e.target.value); setNoteStatus(''); }}
              placeholder="Write derivations, formulas, or key insights while watching..."
              style={{
                flex: 1,
                width: '100%',
                minHeight: '100px',
                backgroundColor: colors.field,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                padding: '8px 10px',
                fontSize: '12px',
                color: colors.text,
                resize: 'none',
                fontFamily: 'var(--font-body)',
                lineHeight: 1.5,
                boxSizing: 'border-box'
              }}
            />

            <button
              disabled={!lectureNotes.trim()}
              onClick={() => {
                if (!lectureNotes.trim()) return;
                try {
                  if (onSaveNote) {
                    onSaveNote(selectedLecture, lectureNotes.trim());
                    setNoteStatus('Added to Keep Notes');
                    setLectureNotes('');
                    return;
                  }
                  const existing = JSON.parse(localStorage.getItem('gnosis_keep_notes') || '[]');
                  const newNote = {
                    id: `note-${Date.now()}`,
                    subject: selectedLecture.subject,
                    chapterNum: selectedLecture.chapter.split(':')[0] || 'Ch --',
                    chapterName: selectedLecture.title,
                    title: `Lecture Notes: ${selectedLecture.chapter}`,
                    content: lectureNotes.trim(),
                    color: '#FFFFFF',
                    font: 'Roboto',
                    isPinned: false,
                    updatedAt: 'Just now'
                  };
                  localStorage.setItem('gnosis_keep_notes', JSON.stringify([newNote, ...existing]));
                  setNoteStatus('Saved in this browser');
                  setLectureNotes('');
                } catch {
                  setNoteStatus('Could not save this note');
                }
              }}
              style={{
                marginTop: '6px',
                width: '100%',
                padding: '7px',
                borderRadius: '6px',
                backgroundColor: colors.accent,
                color: colors.accentText,
                border: 'none',
                fontSize: '11.5px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {onSaveNote ? 'Save to Keep Notes' : 'Save note'}
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
