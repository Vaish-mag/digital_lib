import React, { useState } from 'react';
import { ListTodo, Plus, Flame } from 'lucide-react';

export default function StudyPlanner({ goals, streak, lang, theme, onToggle, onAddGoal }) {
  const { panelStyle, subStyle, innerRowStyle, mutedText } = theme;
  const [newGoal, setNewGoal] = useState('');

  const completed = goals.filter((g) => g.done).length;
  const pct = goals.length ? Math.round((completed / goals.length) * 100) : 0;

  const t = {
    heading: lang === 'mr' ? "आजची अभ्यास उद्दिष्टे" : "Today's Study Goals",
    add: lang === 'mr' ? 'नवीन उद्दिष्ट जोडा' : 'Add a goal',
    streak: lang === 'mr' ? 'दिवसांची सलगता' : 'day streak',
  };

  const handleAdd = () => {
    if (!newGoal.trim()) return;
    onAddGoal(newGoal.trim());
    setNewGoal('');
  };

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 shadow-sm text-xs">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold flex items-center gap-2">
          <ListTodo className="w-4 h-4" style={{ color: 'var(--edb-terracotta)' }} />
          {t.heading}
        </h2>
        {streak > 0 && (
          <span className="flex items-center gap-1 font-bold" style={{ color: 'var(--edb-gold)' }}>
            <Flame className="w-3.5 h-3.5" />
            {streak} {t.streak}
          </span>
        )}
      </div>

      <div className="edb-progress-track">
        <div className="edb-progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div style={{ color: mutedText }} className="font-bold text-right">
        {completed}/{goals.length} ({pct}%)
      </div>

      <div className="space-y-1.5">
        {goals.map((g) => (
          <label
            key={g.id}
            style={subStyle}
            className="flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer"
          >
            <input type="checkbox" checked={g.done} onChange={() => onToggle(g.id)} className="w-4 h-4 accent-[#9C4A32]" />
            <span className={g.done ? 'line-through opacity-60' : 'font-semibold'}>{g.label}</span>
          </label>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder={t.add}
          style={innerRowStyle}
          className="flex-1 p-2 rounded-xl border text-xs"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="p-2 rounded-xl bg-[#3D3019] hover:bg-[#524123] text-[#FFF8E9]"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
