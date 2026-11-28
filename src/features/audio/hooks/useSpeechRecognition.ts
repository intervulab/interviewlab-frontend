"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type SpeechRecognitionResultItem = {
  transcript?: string;
};

type SpeechRecognitionResultEntry = {
  isFinal: boolean;
  0?: SpeechRecognitionResultItem;
};

type SpeechRecognitionEventLike = {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultEntry>;
};

type SpeechRecognitionErrorEventLike = {
  error?: string;
};

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const noopSubscribe = () => () => {};

/**
 * Browser speech-to-text while the user records an answer (Chromium / Brave).
 */
export function useSpeechRecognition() {
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => getSpeechRecognitionCtor() != null,
    () => false
  );
  const [listening, setListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [sttError, setSttError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalPartsRef = useRef<string[]>([]);
  const wantListenRef = useRef(false);

  const syncFinalState = useCallback(() => {
    setFinalTranscript(finalPartsRef.current.join(" ").trim());
  }, []);

  const resetTranscript = useCallback(() => {
    finalPartsRef.current = [];
    setInterimTranscript("");
    setFinalTranscript("");
    setSttError(null);
  }, []);

  const stopListening = useCallback(() => {
    wantListenRef.current = false;
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        try {
          rec.abort();
        } catch {
          /* ignore */
        }
      }
      recognitionRef.current = null;
    }
    setListening(false);
    setInterimTranscript("");
    syncFinalState();
  }, [syncFinalState]);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSttError("Speech recognition is not supported in this browser.");
      return false;
    }

    resetTranscript();
    wantListenRef.current = true;

    const attachHandlers = (recognition: SpeechRecognitionLike) => {
      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0]?.transcript ?? "";
          if (event.results[i].isFinal) {
            if (piece.trim()) finalPartsRef.current.push(piece.trim());
          } else {
            interim += piece;
          }
        }
        setInterimTranscript(interim.trim());
        syncFinalState();
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        const code = event.error || "unknown";
        if (code === "no-speech" || code === "aborted") return;
        if (code === "network") {
          setSttError(
            "Browser captions need internet (Brave/Google). Keep recording — we transcribe on the server when you submit.",
          );
        } else {
          setSttError(`Speech recognition error: ${code}`);
        }
        wantListenRef.current = false;
        setListening(false);
      };

      recognition.onend = () => {
        setInterimTranscript("");
        syncFinalState();
        if (!wantListenRef.current) {
          setListening(false);
          return;
        }
        try {
          recognition.start();
          setListening(true);
        } catch {
          setListening(false);
        }
      };
    };

    const recognition = new Ctor();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    attachHandlers(recognition);

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setListening(true);
      setSttError(null);
      return true;
    } catch {
      setSttError("Could not start speech recognition (mic may be in use).");
      wantListenRef.current = false;
      return false;
    }
  }, [resetTranscript, syncFinalState]);

  const combinedTranscript = [finalTranscript, interimTranscript]
    .filter(Boolean)
    .join(" ")
    .trim();

  useEffect(() => {
    return () => stopListening();
  }, [stopListening]);

  return {
    supported,
    listening,
    interimTranscript,
    finalTranscript,
    combinedTranscript,
    sttError,
    startListening,
    stopListening,
    resetTranscript,
  };
}
