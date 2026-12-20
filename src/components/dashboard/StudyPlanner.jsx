import React, { useState } from 'react';
import { ListTodo, Plus, Flame, Pencil, Trash2, Check, X } from 'lucide-react';

export default function StudyPlanner({ goals, streak, lang, theme, onToggle, onAddGoal, onDeleteGoal, onEditGoal }) {
  const { panelStyle, subStyle, innerRowStyle, mutedText } = theme;
  const [newGoal, setNewGoal] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const completed = goals.filter((g) => g.done).length;
  const pct = goals.length ? Math.round((completed / goals.length) * 100) : 0;

  const t = {
    heading: lang === 'hi' ? "आज के अध्ययन लक्ष्य" : "Today's Study Goals",
    add: lang === 'hi' ? 'नया लक्ष्य जोड़ें' : 'Add a goal',
    streak: lang === 'hi' ? 'दिनों की लगातार' : 'day streak',
    edit: lang === 'hi' ? 'संपादित करें' : 'Edit goal',
    delete: lang === 'hi' ? 'हटाएं' : 'Delete goal',
    noGoals: lang === 'hi' ? 'अभी कोई लक्ष्य नहीं — एक जोड़ें।' : 'No goals yet — add one below.',
    save: lang === 'hi' ? 'सहेजें' : 'Save',
    cancel: lang === 'hi' ? 'रद्द करें' : 'Cancel',
  };

  const handleAdd = () => {
    if (!newGoal.trim()) return;
    onAddGoal(newGoal.trim());
    setNewGoal('');
  };

  const startEdit = (goal) => {
    setEditingId(goal.id);
    setEditValue(goal.label);
  };

  const saveEdit = () => {
    if (editValue.trim() && onEditGoal) onEditGoal(editingId, editValue.trim());
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  return (
    <div style={panelStyle} className="rounded-3xl border p-5 space-y-3 text-xs">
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
        {goals.length === 0 && (
          <p style={{ color: mutedText }} className="font-medium p-2.5">
            {t.noGoals}
          </p>
        )}
        {goals.map((g) =>
          editingId === g.id ? (
            <div key={g.id} style={subStyle} className="flex items-center gap-2 p-2 rounded-xl border">
              <input
                autoFocus
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') saveEdit();
                  if (e.key === 'Escape') cancelEdit();
                }}
                style={innerRowStyle}
                className="flex-1 p-1.5 rounded-lg border text-xs"
              />
              <button
                type="button"
                onClick={saveEdit}
                className="p-1.5 rounded-lg bg-[#3D6350] hover:brightness-110 text-[#FFFFFF] shrink-0"
                title={t.save}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                style={innerRowStyle}
                className="p-1.5 rounded-lg border shrink-0"
                title={t.cancel}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div
              key={g.id}
              style={subStyle}
              className="group flex items-center gap-2.5 p-2.5 rounded-xl border"
            >
              <label className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer">
                <input
                  type="checkbox"
                  checked={g.done}
                  onChange={() => onToggle(g.id)}
                  className="w-4 h-4 accent-[#9C4A32] shrink-0"
                />
                <span className={`truncate ${g.done ? 'line-through opacity-60' : 'font-semibold'}`}>{g.label}</span>
              </label>
              <button
                type="button"
                onClick={() => startEdit(g)}
                className="p-1 opacity-60 hover:opacity-100 transition shrink-0"
                title={t.edit}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              {onDeleteGoal && (
                <button
                  type="button"
                  onClick={() => onDeleteGoal(g.id)}
                  className="p-1 opacity-60 hover:opacity-100 hover:text-[#991B1B] transition shrink-0"
                  title={t.delete}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )
        )}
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
