import React, { useEffect, useRef, useState } from 'react';
import { Check, Eraser, Palette, Plus, Refrigerator, Send, Smartphone } from 'lucide-react';
import { MOODS } from '../../data/catalog';
import { sfx } from '../../lib/sound';
import { useCouple } from '../../store/coupleStore';

const INK_COLORS = ['#3B2F2F', '#E88D67', '#5E8A63', '#5265A8', '#D15B78', '#E5A324'];
const STICKERS = ['💛', '🐾', '🧋', '🌙', '✈️', '🌸'];

export const DoodleWidgetFridge: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    saveDoodle,
    addMagnet,
    toggleMagnet,
  } = useCouple();

  const [tab, setTab] = useState<'draw' | 'widget' | 'fridge'>('draw');
  const [ink, setInk] = useState(INK_COLORS[0]);
  const [brushSize, setBrushSize] = useState(4);
  const [caption, setCaption] = useState('');
  const [sticker, setSticker] = useState('💛');
  const [hasDrawn, setHasDrawn] = useState(false);

  const [magnetText, setMagnetText] = useState('');
  const [magnetCat, setMagnetCat] = useState<'date' | 'countdown' | 'todo'>('date');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  const partner = state.partners[otherPartner];
  const partnerMoodMeta = MOODS.find((m) => m.id === partner.currentMood) ?? MOODS[0];
  const latestDoodle = state.doodles[0] ?? null;

  useEffect(() => {
    if (tab !== 'draw' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  }, [tab]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = ink;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    sfx.pop();
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handlePublishDoodle = () => {
    const dataUrl = hasDrawn && canvasRef.current ? canvasRef.current.toDataURL('image/png') : null;
    saveDoodle(dataUrl, caption, sticker);
    setCaption('');
    setTab('widget');
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Sub-navigation */}
      <div className="grid grid-cols-3 gap-1 rounded-2xl border border-[#EAE0D3] bg-[#F2E8DC] p-1">
        {[
          { id: 'draw' as const, label: 'Doodle', icon: Palette },
          { id: 'widget' as const, label: 'iOS Widget', icon: Smartphone },
          { id: 'fridge' as const, label: 'Fridge', icon: Refrigerator },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                sfx.pop();
                setTab(item.id);
              }}
              className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-extrabold transition ${
                active ? 'bg-[#FFFDF9] text-[#3B2F2F] shadow-xs' : 'text-[#7C685E]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: TOUCH DOODLE PAD */}
      {tab === 'draw' && (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-2xl border-2 border-[#E4D4C2] bg-[#FFFDF9] shadow-xs">
            <canvas
              ref={canvasRef}
              width={320}
              height={190}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="block w-full h-[190px] touch-none cursor-crosshair"
            />
            <div className="flex items-center justify-between border-t border-[#EFE5D8] bg-[#FAF6F0] px-3 py-2">
              <div className="flex items-center gap-1.5">
                {INK_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => {
                      sfx.tick();
                      setInk(color);
                    }}
                    style={{ backgroundColor: color }}
                    className={`h-6 w-6 rounded-full border-2 transition ${
                      ink === color ? 'border-[#3B2F2F] scale-115' : 'border-white'
                    }`}
                    aria-label={`Ink ${color}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setBrushSize((s) => (s === 4 ? 9 : 4))}
                  className="rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-[#5C4942] border border-[#E5D7C6]"
                >
                  {brushSize === 4 ? 'Fine' : 'Bold'}
                </button>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#7D6A62] border border-[#E5D7C6]"
                  aria-label="Clear canvas"
                >
                  <Eraser className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Stickers + Caption */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {STICKERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  sfx.pop();
                  setSticker(st);
                }}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-base transition ${
                  sticker === st
                    ? 'border-[#E88D67] bg-[#FFF2E8] scale-105'
                    : 'border-[#EAE0D3] bg-[#FFFDF9]'
                }`}
              >
                {st}
              </button>
            ))}
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={`Sticky note for ${partner.name}...`}
              className="min-w-0 flex-1 rounded-xl border border-[#E5D7C6] bg-[#FFFDF9] px-3 py-1.5 text-xs text-[#3B2F2F] focus:border-[#E88D67] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={handlePublishDoodle}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#E88D67] py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#D27049] active:scale-[0.98]"
          >
            <Send className="h-3.5 w-3.5" />
            Push to {partner.name}’s Lock Screen & Fridge!
          </button>
        </div>
      )}

      {/* TAB 2: LIVE iOS LOCK-SCREEN WIDGET PREVIEW */}
      {tab === 'widget' && (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-[32px] border-4 border-[#27242A] bg-gradient-to-b from-[#2A3359] via-[#534A75] to-[#C88474] p-5 text-white shadow-xl">
            {/* Lock screen date & clock */}
            <div className="text-center">
              <p className="text-[11px] font-bold opacity-85">
                Tuesday, Dec 8 • Day {state.daysTogether} Together
              </p>
              <p className="mt-0.5 text-5xl font-extrabold tracking-tight">9:41</p>
            </div>

            {/* Live Nook Lock-Screen Widget */}
            <div className="mt-5 rounded-3xl border border-white/25 bg-white/18 p-3.5 backdrop-blur-md shadow-lg">
              <div className="flex items-center justify-between text-[10px] font-extrabold text-[#FFF3DE]">
                <span>NOOK • {partner.name.toUpperCase()}</span>
                <span>✈️ {state.nextMeetDays}d countdown</span>
              </div>

              <div className="mt-2.5 flex items-center gap-3">
                {/* Latest Doodle Polaroid */}
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/40 bg-[#FFFDF9] flex items-center justify-center shadow-xs">
                  {latestDoodle?.imageDataUrl ? (
                    <img
                      src={latestDoodle.imageDataUrl}
                      alt="Doodle widget"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl">{latestDoodle?.sticker ?? '💛'}</span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-xs font-extrabold text-white">
                    “{latestDoodle?.caption ?? 'Miss you!'}”
                  </p>
                  <p className="text-[10.5px] font-bold text-[#FFE9D4]">
                    Mood: {partnerMoodMeta.emoji} {partnerMoodMeta.label}
                  </p>
                  <p className="text-[10px] font-semibold text-white/80">
                    {state.goodnight.lightsOff
                      ? '🌙 Both tucked in • Starry night'
                      : state.goodnight.tuckedIn[otherPartner]
                        ? `🛏️ Half the bed is waiting for you`
                        : `☀️ ${state.streakCount}-day streak glowing`}
                  </p>
                </div>
              </div>
            </div>

            {/* Small lock screen accessory pill */}
            <div className="mt-3 flex items-center justify-center gap-2 text-[10px] font-bold text-white/80">
              <span>Live synced from {state.partners[latestDoodle?.author ?? activePartner].name}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTab('draw')}
            className="w-full rounded-xl border border-[#E5D7C6] bg-[#FFFDF9] py-2.5 text-xs font-extrabold text-[#5C4942]"
          >
            Draw a New Doodle for This Widget 🎨
          </button>
        </div>
      )}

      {/* TAB 3: KITCHEN FRIDGE MAGNETS */}
      {tab === 'fridge' && (
        <div className="space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!magnetText.trim()) return;
              addMagnet(magnetText, magnetCat);
              setMagnetText('');
            }}
            className="flex gap-1.5"
          >
            <select
              value={magnetCat}
              onChange={(e) => setMagnetCat(e.target.value as 'date' | 'countdown' | 'todo')}
              className="rounded-xl border border-[#E5D7C6] bg-[#FFFDF9] px-2 text-xs font-bold text-[#5C4942]"
            >
              <option value="date">🍷 Date</option>
              <option value="countdown">⏳ Count</option>
              <option value="todo">📝 To-do</option>
            </select>
            <input
              type="text"
              value={magnetText}
              onChange={(e) => setMagnetText(e.target.value)}
              placeholder="Pin a date idea or countdown..."
              className="min-w-0 flex-1 rounded-xl border border-[#E5D7C6] bg-[#FFFDF9] px-3 py-2 text-xs text-[#3B2F2F] focus:border-[#E88D67] focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E88D67] text-white shadow-xs"
              aria-label="Pin magnet"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          {/* Cream Fridge Door Surface */}
          <div className="rounded-[26px] border-2 border-[#E5D9CA] bg-gradient-to-b from-[#FFFDF9] to-[#F7EFE5] p-3.5 shadow-inner space-y-2">
            {state.fridgeMagnets.map((mag, i) => (
              <button
                key={mag.id}
                type="button"
                onClick={() => toggleMagnet(mag.id)}
                style={{
                  backgroundColor: mag.color,
                  transform: `rotate(${i % 2 === 0 ? '-0.8deg' : '0.8deg'})`,
                }}
                className={`flex w-full items-center justify-between gap-2.5 rounded-2xl border border-black/8 px-3.5 py-2.5 text-left shadow-xs transition hover:scale-[1.01] ${
                  mag.done ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/80 text-[10px]">
                    {mag.done ? <Check className="h-3 w-3 text-[#4F7551]" /> : mag.category === 'countdown' ? '⏳' : mag.category === 'date' ? '🍷' : '📌'}
                  </span>
                  <span
                    className={`text-xs font-extrabold text-[#3B2F2F] ${
                      mag.done ? 'line-through' : ''
                    }`}
                  >
                    {mag.text}
                  </span>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold uppercase text-[#7C665B]">
                  {state.partners[mag.author].name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
