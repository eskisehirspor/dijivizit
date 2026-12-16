"use client";

import { MessageCircle, Mic, Sparkles, Square } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import { recordOpenedAction } from "@/app/actions/contacts";
import { analyzeVoiceNoteAction, applyVoiceNoteAction } from "@/app/actions/voice-note";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { VoiceNoteSuggestion } from "@/lib/contacts/voice-note";

// Minimal typing for the Web Speech API (not in TypeScript's DOM lib everywhere).
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((e: {
        resultIndex: number;
        results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
      }) => void)
    | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function createRecognition(): Recognition | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

export function VoiceNotePanel({
  contactId,
  phone,
  locked,
}: {
  contactId: string;
  phone: string | null;
  locked: boolean;
}) {
  const t = useTranslations("voice");
  const tRoot = useTranslations();
  const tStages = useTranslations("contacts.stages");
  const router = useRouter();
  const [isPending, start] = useTransition();
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const [suggestion, setSuggestion] = useState<VoiceNoteSuggestion | null>(null);
  const [note, setNote] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [useFollowUp, setUseFollowUp] = useState(true);
  const [dueOn, setDueOn] = useState("");
  const [task, setTask] = useState("");
  const [useStage, setUseStage] = useState(true);
  const [draft, setDraft] = useState("");
  const rec = useRef<Recognition | null>(null);

  // Support is found out on the first tap (no setState in an effect).
  useEffect(() => () => rec.current?.stop(), []);

  if (locked) {
    return (
      <section className="flex flex-col gap-2 rounded-lg border border-border/60 p-6">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <Mic aria-hidden="true" className="size-4" />
          {t("title")}
        </h2>
        <p className="text-xs text-pretty text-muted-foreground">{t("intro")}</p>
        <p className="text-xs text-muted-foreground">{tRoot("plan.errors.proRequired")}</p>
      </section>
    );
  }

  const toggle = () => {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const r = createRecognition();
    if (!r) {
      setSupported(false);
      return;
    }
    r.lang = "tr-TR";
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (e) => {
      let added = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]!;
        if (res.isFinal) added += res[0]!.transcript;
      }
      if (added) setTranscript((prev) => `${prev}${prev ? " " : ""}${added.trim()}`);
    };
    r.onend = () => setListening(false);
    r.onerror = () => {
      setListening(false);
      toast.error(t("errors.mic"));
    };
    rec.current = r;
    r.start();
    setListening(true);
  };

  const analyze = () =>
    start(async () => {
      const result = await analyzeVoiceNoteAction(contactId, transcript);
      if (!result.ok) {
        toast.error(tRoot(result.code as never));
        return;
      }
      const s = result.data;
      setSuggestion(s);
      setNote([s.summary, ...s.details.map((d) => `• ${d}`)].join("\n"));
      setTags(s.tags);
      setDueOn(s.followUp?.dueOn ?? "");
      setTask(s.followUp?.task ?? "");
      setUseFollowUp(Boolean(s.followUp));
      setUseStage(Boolean(s.stage));
      setDraft(s.whatsappDraft);
    });

  const save = () =>
    start(async () => {
      const result = await applyVoiceNoteAction(contactId, {
        note,
        tags,
        followUp: useFollowUp && dueOn ? { dueOn, task } : null,
        stage: useStage ? (suggestion?.stage ?? null) : null,
      });
      if (!result.ok) {
        toast.error(tRoot(result.code as never));
        return;
      }
      toast.success(t("saved"));
      setSuggestion(null);
      setTranscript("");
      router.refresh();
    });

  const digits = (phone ?? "").replace(/[^\d]/g, "");

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border/60 p-6">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <Mic aria-hidden="true" className="size-4" />
          {t("title")}
        </h2>
        <p className="text-xs text-pretty text-muted-foreground">{t("intro")}</p>
      </div>

      {!suggestion ? (
        <div className="flex flex-col gap-3">
          <Textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder={t("placeholder")}
            aria-label={t("placeholder")}
            rows={4}
            maxLength={4000}
          />
          {!supported ? <p className="text-xs text-muted-foreground">{t("keyboardHint")}</p> : null}
          <div className="flex flex-wrap gap-2">
            {supported ? (
              <Button
                type="button"
                variant={listening ? "default" : "outline"}
                className="h-10"
                onClick={toggle}
              >
                {listening ? (
                  <Square aria-hidden="true" className="size-4" />
                ) : (
                  <Mic aria-hidden="true" className="size-4" />
                )}
                {listening ? t("stop") : t("record")}
              </Button>
            ) : null}
            <Button
              type="button"
              className="h-10"
              disabled={isPending || listening || transcript.trim().length < 5}
              onClick={analyze}
            >
              <Sparkles aria-hidden="true" className="size-4" />
              {isPending ? t("analyzing") : t("analyze")}
            </Button>
          </div>
          <p className="text-xs text-pretty text-muted-foreground">{t("privacy")}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <p className="text-xs text-muted-foreground">{t("review")}</p>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="vn-note">{t("note")}</Label>
            <Textarea
              id="vn-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
              maxLength={2000}
            />
          </div>

          {suggestion.tags.length > 0 ? (
            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">{t("tags")}</legend>
              <div className="flex flex-wrap gap-2">
                {suggestion.tags.map((tag) => {
                  const on = tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setTags(on ? tags.filter((x) => x !== tag) : [...tags, tag])}
                      className={
                        on
                          ? "rounded-full border border-foreground bg-foreground px-3 py-1 text-xs text-background"
                          : "rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
                      }
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <fieldset className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={useFollowUp}
                onChange={(e) => setUseFollowUp(e.target.checked)}
              />
              {t("followUp")}
            </label>
            {useFollowUp ? (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  type="date"
                  className="h-10 sm:w-44"
                  value={dueOn}
                  onChange={(e) => setDueOn(e.target.value)}
                  aria-label={t("followUpDate")}
                />
                <Input
                  className="h-10"
                  value={task}
                  maxLength={200}
                  onChange={(e) => setTask(e.target.value)}
                  aria-label={t("followUpTask")}
                  placeholder={t("followUpTask")}
                />
              </div>
            ) : null}
          </fieldset>

          {suggestion.stage ? (
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={useStage}
                onChange={(e) => setUseStage(e.target.checked)}
              />
              {t("stage", { stage: tStages(suggestion.stage as never) })}
            </label>
          ) : null}

          {draft && digits.length >= 8 ? (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="vn-wa">{t("whatsapp")}</Label>
              <Textarea
                id="vn-wa"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                maxLength={1500}
              />
              <Button asChild variant="outline" className="h-9 w-fit">
                <a
                  href={`https://wa.me/${digits}?text=${encodeURIComponent(draft)}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => void recordOpenedAction(contactId, "whatsapp_opened", t("title"))}
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  {t("openWhatsapp")}
                </a>
              </Button>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className="h-10"
              disabled={isPending || !note.trim()}
              onClick={save}
            >
              {t("save")}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="h-10"
              onClick={() => setSuggestion(null)}
            >
              {t("back")}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
