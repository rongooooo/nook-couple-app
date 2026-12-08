import React from 'react';
import {
  Flame,
  Gift,
  Heart,
  Lock,
  Moon,
  Shield,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CHAPTERS, getMochiStage, MOCHI_STAGES, MOODS } from '../../data/catalog';
import { useCouple } from '../../store/coupleStore';
import type { MemoryKeepsake, PlacedGift } from '../../types/nook';
import { CozyRoomScene } from '../../components/room/CozyRoomScene';

interface LivingRoomViewProps {
  onOpenGift: (gift: PlacedGift) => void;
  onOpenKeepsake: (keepsake: MemoryKeepsake) => void;
  onOpenPlusPaywall: () => void;
  onJumpToSurpriseShop: () => void;
}

export const LivingRoomView: React.FC<LivingRoomViewProps> = ({
  onOpenGift,
  onOpenKeepsake,
  onOpenPlusPaywall,
  onJumpToSurpriseShop,
}) => {
  const {
    state,
    activePartner,
    otherPartner,
    feedMochi,
    setMood,
    selectChapter,
    toggleGoodnightLamp,
  } = useCouple();

  const me = state.partners[activePartner];
  const partner = state.partners[otherPartner];
  const stageMeta = getMochiStage(state.bondXp);
  const nextStage = MOCHI_STAGES.find((s) => s.stage === stageMeta.stage + 1) ?? null;

  const xpProgressPct = nextStage
    ? Math.min(
        100,
        Math.round(
          ((state.bondXp - stageMeta.minXp) / (nextStage.minXp - stageMeta.minXp)) * 100
        )
      )
    : 100;

  const unopenedGiftForMe =
    state.gifts.find((g) => g.toPartner === activePartner && !g.openedAt) ?? null;

  const partnerMoodMeta = MOODS.find((m) => m.id === partner.currentMood) ?? MOODS[0];
  const partnerIsStormy = Boolean(partnerMoodMeta.isStormy);

  const myFed = state.mochi.fedBy[activePartner];
  const partnerFed = state.mochi.fedBy[otherPartner];
  const carePct = (myFed ? 50 : 0) + (partnerFed ? 50 : 0);

  return (
    <div className="space-y-4 pb-6">
      {/* Top Warm Status Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full bg-[#FFFDF9] px-3 py-1.5 text-xs font-extrabold text-[#3B2F2F] shadow-xs border border-[#EADCCB]">
            <Flame className="h-3.5 w-3.5 text-[#E88D67] fill-[#E88D67]" />
            <span>{state.streakCount}d</span>
            {state.couplePlus.isPro && (
              <span
                title="Couple Plus Streak Shield active"
                className="ml-0.5 inline-flex items-center gap-0.5 rounded-full bg-[#FBF0D9] px-1.5 py-0.5 text-[10px] text-[#B87C18]"
              >
                <Shield className="h-2.5 w-2.5 fill-[#F4B942] text-[#D49724]" />
                {state.couplePlus.streakShields}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[#FFFDF9] px-3 py-1.5 text-xs font-extrabold text-[#9A6814] shadow-xs border border-[#EADCCB]">
            <Sun className="h-3.5 w-3.5 text-[#F4B942] fill-[#F4B942]" />
            <span>{state.sunlightBalance}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPlusPaywall}
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition ${
            state.couplePlus.isPro
              ? 'bg-[#3B3F6B] text-[#FCE29C] shadow-xs'
              : 'bg-[#F9E3D7] text-[#B65632] hover:bg-[#F5D2BE]'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          {state.couplePlus.isPro ? 'Couple Plus ✨' : 'Gift Plus'}
        </button>
      </div>

      {/* Discreet Stormy Mood Nudge Banner (Dual-Audience thoughtful win!) */}
      {partnerIsStormy && (
        <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#DFC7D0] bg-gradient-to-r from-[#F9EDF1] to-[#FBF4EE] p-3 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-xs">
              {partnerMoodMeta.emoji}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-[#4E353E]">
                {partner.name} {partnerMoodMeta.partnerNudge}
              </p>
              <p className="text-[11px] text-[#7D5E67]">
                Send a warm note or a peace offering to cheer them up.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onJumpToSurpriseShop}
            className="shrink-0 rounded-xl bg-[#E88D67] px-3 py-1.5 text-[11px] font-extrabold text-white shadow-xs transition hover:bg-[#D27049] active:scale-95"
          >
            Cheer Up
          </button>
        </div>
      )}

      {/* Unopened Wrapped Gift Alert Banner (zero price!) */}
      {unopenedGiftForMe && (
        <button
          type="button"
          onClick={() => onOpenGift(unopenedGiftForMe)}
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#F0C3AB] bg-gradient-to-r from-[#FFF0E5] to-[#FFF8EE] p-3 text-left shadow-xs transition hover:brightness-[0.98]"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E88D67] text-white shadow-xs">
              <Gift className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#3B2F2F]">
                {state.partners[unopenedGiftForMe.fromPartner].name} left a wrapped gift!
              </p>
              <p className="text-[11px] text-[#7B5D50]">
                Tap here or tap the bouncing box in the room to untie the ribbon.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#E88D67] px-2.5 py-1 text-[10px] font-extrabold text-white">
            Unbox
          </span>
        </button>
      )}

      {/* Illustrated Interactive Living Room SVG */}
      <CozyRoomScene
        state={state}
        activePartner={activePartner}
        unopenedGiftForMe={unopenedGiftForMe}
        onTapMochi={feedMochi}
        onTapGift={onOpenGift}
        onTapKeepsake={onOpenKeepsake}
        onToggleGoodnight={toggleGoodnightLamp}
      />

      {/* Bond XP + Mochi Evolution Progress Card */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A8174]">
              Mochi • Stage {stageMeta.stage} of 4
            </p>
            <h2 className="font-serif-display text-base font-semibold text-[#3B2F2F]">
              {stageMeta.name}
            </h2>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F6ECE1] px-2.5 py-1 text-xs font-extrabold text-[#6D4D3D]">
              <Heart className="h-3 w-3 fill-[#E88D67] text-[#E88D67]" />
              {state.bondXp} XP
            </span>
            {state.couplePlus.isPro && (
              <p className="mt-0.5 text-[10px] font-bold text-[#6F8F72]">1.5× Plus Boost</p>
            )}
          </div>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE5D8]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E88D67] to-[#F4B942] transition-all duration-500"
            style={{ width: `${xpProgressPct}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-[#7D6A62]">
          {nextStage
            ? `${nextStage.minXp - state.bondXp} Bond XP until ${nextStage.name}`
            : 'Max evolution reached — Mochi glows over every chapter!'}
        </p>
      </div>

      {/* Dual-Care Co-op Ritual Card */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold text-[#3B2F2F]">
              Daily Co-op Care Ritual
            </p>
            <p className="text-[11px] text-[#7D6A62]">
              {state.mochi.synergyCompletedToday
                ? 'Synergy Burst complete! Both of you cared for Mochi today.'
                : myFed
                  ? `Your 50% is done! Switch to ${partner.name}'s phone to trigger Synergy.`
                  : partnerFed
                    ? `${partner.name} did 50% — finish the second half for Synergy Burst!`
                    : 'Each partner fills 50%. Together unlocks +40 XP & +25 Sunlight.'}
            </p>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
              carePct === 100
                ? 'bg-[#E3ECE1] text-[#4A6B4A]'
                : 'bg-[#FBF0E6] text-[#C56741]'
            }`}
          >
            {carePct}%
          </span>
        </div>

        {/* Split 50/50 Dual-Care Progress Bar */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <div
            className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
              state.mochi.fedBy.maya
                ? 'bg-[#F8D9C8] text-[#8F4224]'
                : 'bg-[#F4EDE4] text-[#9A877D]'
            }`}
          >
            <span>{state.mochi.fedBy.maya ? '✓' : '○'}</span>
            <span>Maya 50%</span>
          </div>
          <div
            className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
              state.mochi.fedBy.alex
                ? 'bg-[#DCE8D8] text-[#426444]'
                : 'bg-[#F4EDE4] text-[#9A877D]'
            }`}
          >
            <span>{state.mochi.fedBy.alex ? '✓' : '○'}</span>
            <span>Alex 50%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={feedMochi}
          disabled={myFed}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition ${
            state.mochi.synergyCompletedToday
              ? 'bg-[#E3ECE1] text-[#4A6B4A] cursor-default'
              : myFed
                ? 'bg-[#EFE6DB] text-[#948076] cursor-not-allowed'
                : partnerFed
                  ? 'bg-gradient-to-r from-[#E88D67] to-[#F4B942] text-white shadow-sm hover:brightness-105 active:scale-[0.98]'
                  : 'bg-[#E88D67] text-white shadow-xs hover:bg-[#D27049] active:scale-[0.98]'
          }`}
        >
          <Heart className="h-3.5 w-3.5 fill-current" />
          {state.mochi.synergyCompletedToday
            ? 'Co-op Synergy Complete Today ✨'
            : myFed
              ? `Waiting for ${partner.name}'s 50%...`
              : partnerFed
                ? 'Complete Co-op Synergy Burst (+40 XP & +25 ☀️)'
                : `Give Mochi Treats & Warmth (${me.name}'s 50%)`}
        </button>
      </div>

      {/* Expressive Mood Switcher & Partner Mood */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-[#3B2F2F]">How are you feeling, {me.name}?</p>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${partnerMoodMeta.tint} ${partnerMoodMeta.border}`}
          >
            {partner.name}: {partnerMoodMeta.emoji} {partnerMoodMeta.shortLabel}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {MOODS.map((mood) => {
            const active = me.currentMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => setMood(mood.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition ${
                  active
                    ? `${mood.tint} ${mood.border} ring-2 ring-[#E88D67]/35 scale-[1.02]`
                    : 'border-[#EAE0D3] bg-[#FAF6F0] text-[#6D5B55] hover:bg-[#F3EAE0]'
                }`}
              >
                <span>{mood.emoji}</span>
                <span>{mood.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Goodnight Lamp Micro-Ritual */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              state.goodnight.lightsOff
                ? 'bg-[#262947] text-[#FCE29C]'
                : 'bg-[#FBF0DC] text-[#C28522]'
            }`}
          >
            <Moon className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#3B2F2F]">The Goodnight Lamp</p>
            <p className="text-[11px] text-[#7D6A62]">
              {state.goodnight.lightsOff
                ? 'Both tucked in under starry skies.'
                : state.goodnight.tuckedIn[otherPartner] && !state.goodnight.tuckedIn[activePartner]
                  ? `${partner.name} dimmed the lamp — half the bed is waiting.`
                  : state.goodnight.tuckedIn[activePartner]
                    ? `You're tucked in. Waiting for ${partner.name} to turn off the light.`
                    : 'Dim your lamp when heading to bed together.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleGoodnightLamp}
          className={`shrink-0 rounded-xl px-3 py-2 text-[11px] font-extrabold transition active:scale-95 ${
            state.goodnight.lightsOff
              ? 'bg-[#EFE6DB] text-[#5C4942]'
              : state.goodnight.tuckedIn[otherPartner] && !state.goodnight.tuckedIn[activePartner]
                ? 'bg-[#262947] text-[#FCE29C] shadow-xs'
                : 'bg-[#F5E8D6] text-[#7D573A] hover:bg-[#EDD8BF]'
          }`}
        >
          {state.goodnight.lightsOff
            ? 'Wake Up'
            : state.goodnight.tuckedIn[otherPartner] && !state.goodnight.tuckedIn[activePartner]
              ? 'Climb In'
              : state.goodnight.tuckedIn[activePartner]
                ? 'Tucked ✓'
                : 'Dim Lamp'}
        </button>
      </div>

      {/* Room Chapters Switcher */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-[#3B2F2F]">Room Chapters</p>
          <span className="text-[10px] font-bold text-[#8E776C]">
            Shared home environment
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {CHAPTERS.map((ch) => {
            const isActive = state.activeChapter === ch.id;
            const lockedByPlus = Boolean(ch.requiresPlus && !state.couplePlus.isPro);
            const lockedByXp = state.bondXp < ch.minXp;
            const isLocked = lockedByPlus || lockedByXp;

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  if (lockedByPlus) {
                    onOpenPlusPaywall();
                  } else {
                    selectChapter(ch.id);
                  }
                }}
                className={`relative flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
                  isActive
                    ? 'border-[#E88D67] bg-[#FFF5EE] ring-2 ring-[#E88D67]/25'
                    : isLocked
                      ? 'border-[#EAE0D3] bg-[#F6F0E8]/80 opacity-85 hover:opacity-100'
                      : 'border-[#EAE0D3] bg-[#FAF6F0] hover:bg-[#F3EAE0]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ backgroundColor: ch.swatch }}
                  />
                  {isLocked && <Lock className="h-3 w-3 text-[#9B877D]" />}
                </div>
                <p className="mt-1.5 text-[11px] font-extrabold leading-tight text-[#3B2F2F]">
                  {ch.name}
                </p>
                <p className="mt-0.5 text-[9.5px] font-semibold text-[#8A766B]">
                  {ch.unlockRequirement}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clickable Memory Shelf Keepsakes Strip */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-3.5 shadow-xs">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-[#3B2F2F]">
            Wall Memory Shelf ({state.keepsakes.length})
          </p>
          <span className="text-[10px] font-bold text-[#8E776C]">Tap any keepsake</span>
        </div>
        <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
          {state.keepsakes.map((ks) => (
            <button
              key={ks.id}
              type="button"
              onClick={() => onOpenKeepsake(ks)}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-[#EAE0D3] bg-[#FAF6F0] px-2.5 py-2 text-left transition hover:border-[#E88D67] hover:bg-[#FFF6EF]"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg text-xs text-white"
                style={{ backgroundColor: ks.accent }}
              >
                {ks.icon === 'sprout'
                  ? '🌱'
                  : ks.icon === 'heart'
                    ? '💛'
                    : ks.icon === 'gift'
                      ? '🎁'
                      : ks.icon === 'prompt'
                        ? '💌'
                        : ks.icon === 'rose'
                          ? '🌹'
                          : '🌙'}
              </span>
              <div>
                <p className="text-[11px] font-extrabold text-[#3B2F2F] leading-tight">
                  {ks.title}
                </p>
                <p className="text-[10px] text-[#8E776C]">{ks.dateLabel}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
