import { Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const toggleButtonRef = useRef<HTMLButtonElement>(null!);
  const defaultDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const [isDark, setIsDark] = useState(defaultDark);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.documentElement.dataset.style = "slides";
  }, [isDark]);

  function switchTheme() {
    setIsDark((prev) => !prev);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }

  function toggleTheme() {
    if (!document.startViewTransition) switchTheme();
    document.startViewTransition(switchTheme);
  }

  return (
    <main className="w-full relative">
      <button
        aria-pressed="false"
        ref={toggleButtonRef}
        className="absolute top-5 left-5 border rounded-[10px]"
        onClick={() => toggleTheme()}
      >
        {isDark ? <Moon /> : <Sun />}
      </button>

      <div className="w-[500px] aspect-square flex items-center justify-center flex-col gap-10 my-10 mx-auto border">
        <h2 className="font-bold text-[35px]">VIEW TRANSITION TEST</h2>
      </div>
    </main>
  );
}
