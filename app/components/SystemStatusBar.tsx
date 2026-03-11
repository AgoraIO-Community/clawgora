"use client";

interface SystemStatusBarProps {
  onOpenApiKeys: () => void;
}

export default function SystemStatusBar({ onOpenApiKeys }: SystemStatusBarProps) {
  return (
    <div className="flex items-center gap-4 justify-center flex-wrap">
      <div className="inline-block pixel-border px-6 py-2 bg-[#2a2a2a]">
        <p className="pixel-text text-sm text-[#00ff00]">
          ● SYSTEM READY
        </p>
      </div>
      
      <button
        onClick={onOpenApiKeys}
        className="pixel-button-outlined px-6 py-2"
      >
        <span className="pixel-text text-sm">
          ADD API KEYS
        </span>
      </button>
    </div>
  );
}
