// lib/useClickSound.ts
import { useCallback, useEffect, useRef } from "react";

export function useClickSound(url: string = "/sounds/click.mp3") {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(url);
  }, [url]);

  const playClick = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error: unknown) => {
        console.warn("Unable to play the click sound.", error);
      });
    }
  }, []);

  return playClick;
}
