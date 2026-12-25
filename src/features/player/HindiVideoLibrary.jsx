import React, { useState } from 'react';
import { PlaySquare } from 'lucide-react';
import VideoTunnel from './VideoTunnel';
import { hindiLectures } from './hindiLectures';
import './video-library.css';

export default function HindiVideoLibrary({ onSaveNote, initialLecture }) {
  const [grade, setGrade] = useState(initialLecture?.grade || 11);
  const [subject, setSubject] = useState(initialLecture?.subject || '');
  const [chapterId, setChapterId] = useState(initialLecture?.id || '');
  const classLectures = hindiLectures.filter(lecture => lecture.grade === grade);
  const subjects = [...new Set(classLectures.map(lecture => lecture.subject))];
  const chapters = classLectures.filter(lecture => lecture.subject === subject);
  const selected = chapters.find(lecture => lecture.id === chapterId);

  return <section className="video-library" aria-label="Hindi and Hinglish lectures">
    <div className="video-library-controls">
      <div className="video-library-grades" role="group" aria-label="Class">
        {[11, 12].map(value => <button key={value} type="button" aria-pressed={grade === value} onClick={() => {
          if (grade === value) return;
          setGrade(value);
          setSubject('');
          setChapterId('');
        }}>Class {value}</button>)}
      </div>
      <div className="video-library-fields">
        <label>Subject
          <select value={subject} onChange={event => { setSubject(event.target.value); setChapterId(''); }}>
            <option value="">Select a subject</option>
            {subjects.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label>Chapter
          <select disabled={!subject} value={chapterId} onChange={event => setChapterId(event.target.value)}>
            <option value="">Select a chapter</option>
            {chapters.map(lecture => <option key={lecture.id} value={lecture.id}>{lecture.title}</option>)}
          </select>
        </label>
      </div>
    </div>
    {selected ? <VideoTunnel key={selected.id} dashboardTheme lectures={[selected]} onSaveNote={onSaveNote} /> :
      <div className="video-library-empty">
        <PlaySquare size={24} aria-hidden="true" />
        <p>{subject ? 'Select a chapter to open its lecture.' : 'Select a subject to browse available lectures.'}</p>
      </div>}
  </section>;
}
