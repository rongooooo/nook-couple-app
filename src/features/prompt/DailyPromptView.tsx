import React, { useState } from 'react';
import { EyeOff, Lock, RefreshCw, Send, Sparkles, Sun } from 'lucide-react';
import { useCouple } from '../../store/coupleStore';

const QUICK_STARTERS = [
  'Walking past that cozy bakery in the rain and wishing we could split a warm croissant.',
  'Hearing our song in a coffee shop and smiling like an idiot by myself.',
  'Making late-night noodles and automatically grabbing two bowls out of habit.',
];

export const DailyPromptView: React.FC = () => {
  const {
    state,
    activePartner,
    otherPartner,
    submitPromptAnswer,
    cycleNextPrompt,
  } = useCouple();

  const [draft, setDraft] = useState('');

  const prompt = state.prompts[state.activePromptIndex];
  const me = state.partners[activePartner];
  const partner = state.partners[otherPartner];

  const myAnswer = prompt.answers[activePartner];
  const partnerAnswer = prompt.answers[otherPartner];
  const bothAnswered = Boolean(myAnswer && partnerAnswer);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    submitPromptAnswer(draft);
    setDraft('');
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A8174]">
            Daily AI Prompt • Day {prompt.dayNumber}
          </p>
          <h1 className="font-serif-display text-xl font-semibold text-[#3B2F2F]">
            Blind Reveal
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            cycleNextPrompt();
            setDraft('');
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D7C6] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-bold text-[#6D5B55] transition hover:bg-[#F5ECE2]"
          title="Cycle to another sample daily prompt"
        >
          <RefreshCw className="h-3 w-3" />
          Next Prompt
        </button>
      </div>

      {/* Prompt Card */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#EADBC9] bg-gradient-to-br from-[#FFF9F1] via-[#FDF2E6] to-[#F9E7D7] p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-extrabold text-[#B55C38]">
            <Sparkles className="h-3 w-3" />
            {prompt.theme}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFDF9] px-2.5 py-1 text-[10px] font-extrabold text-[#9A6814]">
            <Sun className="h-3 w-3 fill-[#F4B942] text-[#F4B942]" />
            +30 Sunlight
          </span>
        </div>

        <p className="mt-4 font-serif-display text-[19px] leading-snug font-semibold text-[#3B2F2F]">
          “{prompt.question}”
        </p>

        <p className="mt-3 text-[11px] font-semibold text-[#856B5E]">
          Takes under 45 seconds • Answers stay frosted until both of you reply.
        </p>
      </div>

      {/* Partner's Card (Blind Reveal Frosted State vs Unlocked) */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-[#3B2F2F]"
              style={{ backgroundColor: partner.avatarBg }}
            >
              {partner.name[0]}
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#3B2F2F]">
                {partner.name}’s Answer
              </p>
              <p className="text-[10px] text-[#8E776C]">
                {partnerAnswer ? `Submitted at ${partnerAnswer.submittedAt}` : 'Waiting for reply'}
              </p>
            </div>
          </div>
          {partnerAnswer && !myAnswer && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5ECE2] px-2.5 py-1 text-[10px] font-extrabold text-[#7A5E50]">
              <EyeOff className="h-3 w-3" />
              Frosted
            </span>
          )}
        </div>

        {!partnerAnswer ? (
          <div className="mt-3 rounded-xl border border-dashed border-[#E3D5C5] bg-[#FAF6F0] p-4 text-center">
            <p className="text-xs font-bold text-[#8E776C]">
              {partner.name} hasn’t answered yet today.
            </p>
            <p className="mt-0.5 text-[11px] text-[#A28D82]">
              {myAnswer
                ? `Switch to ${partner.name}'s phone above to test the Blind Reveal!`
                : 'Answer first and yours will stay blurred until they reply.'}
            </p>
          </div>
        ) : !myAnswer ? (
          /* FROSTED BLIND REVEAL STATE */
          <div className="relative mt-3 overflow-hidden rounded-xl border border-[#EADBC9] bg-[#F8F1E7] p-4">
            <p
              aria-hidden="true"
              className="select-none text-sm leading-relaxed text-[#5C4942] blur-[7px]"
            >
              {partnerAnswer.text}
            </p>
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF6F0]/60 px-4 text-center backdrop-blur-[2px]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#D27049] shadow-xs">
                <Lock className="h-4 w-4" />
              </span>
              <p className="mt-1.5 text-xs font-extrabold text-[#3B2F2F]">
                No peeking! Answer to unblur {partner.name}’s reply
              </p>
            </div>
          </div>
        ) : (
          /* REVEALED ANSWER */
          <div className="mt-3 rounded-xl border border-[#E8D8C6] bg-[#FFF8EF] p-3.5">
            <p className="text-sm leading-relaxed font-medium text-[#3B2F2F]">
              “{partnerAnswer.text}”
            </p>
          </div>
        )}
      </div>

      {/* My Answer Section */}
      <div className="rounded-2xl border border-[#EAE0D3] bg-[#FFFDF9] p-4 shadow-xs">
        <div className="flex items-center gap-2">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold text-[#3B2F2F]"
            style={{ backgroundColor: me.avatarBg }}
          >
            {me.name[0]}
          </span>
          <p className="text-xs font-extrabold text-[#3B2F2F]">Your Answer ({me.name})</p>
        </div>

        {myAnswer ? (
          <div className="mt-3 space-y-2">
            <div className="rounded-xl border border-[#E5D7C6] bg-[#FAF6F0] p-3.5">
              <p className="text-sm leading-relaxed font-medium text-[#3B2F2F]">
                “{myAnswer.text}”
              </p>
              <p className="mt-1.5 text-[10px] font-bold text-[#8E776C]">
                Sent at {myAnswer.submittedAt}
              </p>
            </div>

            {bothAnswered ? (
              <div className="flex items-center justify-between rounded-xl bg-[#E3ECE1] px-3.5 py-2.5 text-xs font-extrabold text-[#3F6141]">
                <span>✨ Blind Reveal complete! +30 Sunlight earned</span>
                <span>Keepsake saved</span>
              </div>
            ) : (
              <div className="rounded-xl bg-[#FDF2E6] px-3.5 py-2.5 text-[11px] font-bold text-[#A15633]">
                Your reply is sealed & frosted on {partner.name}’s phone. Switch phones in the top bar to playtest the reveal!
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={3}
              placeholder={`Write something honest for ${partner.name}...`}
              className="w-full resize-none rounded-xl border border-[#E5D7C6] bg-[#FAF6F0] p-3 text-sm text-[#3B2F2F] placeholder:text-[#A59287] focus:border-[#E88D67] focus:bg-white focus:outline-none"
            />

            {/* Quick 1-tap playtest starter chips */}
            <div className="flex flex-wrap gap-1.5">
              {QUICK_STARTERS.map((starter, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDraft(starter)}
                  className="rounded-full border border-[#EAE0D3] bg-[#FAF6F0] px-2.5 py-1 text-[10px] font-bold text-[#7A665C] transition hover:bg-[#F3E9DE]"
                >
                  Quick fill #{idx + 1}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={!draft.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E88D67] py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#D27049] disabled:opacity-45"
            >
              <Send className="h-3.5 w-3.5" />
              {partnerAnswer
                ? `Seal & Unblur ${partner.name}’s Answer ✨`
                : 'Seal My Answer'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
