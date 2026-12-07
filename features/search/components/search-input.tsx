
"use client";

import type {
  KeyboardEventHandler,
  Ref,
} from "react";

import { Search, X } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  inputRef?: Ref<HTMLInputElement>;
  placeholder?: string;
  activeDescendant?: string;
  controlsId?: string;
  expanded?: boolean;
}

export function SearchInput({
  value,
  onChange,
  onSubmit,
  onKeyDown,
  inputRef,
  placeholder = "Discover your next creation...",
  activeDescendant,
  controlsId,
  expanded,
}: SearchInputProps) {
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex items-center gap-3 border border-secondary/40 bg-surface px-4"
    >
      <Search
        aria-hidden="true"
        className="size-5 shrink-0 text-secondary"
      />

      <input
        ref={inputRef}
        type="search"
        role={controlsId ? "combobox" : undefined}
        aria-autocomplete={
          controlsId ? "list" : undefined
        }
        aria-controls={controlsId}
        aria-expanded={expanded}
        aria-activedescendant={activeDescendant}
        aria-label="Search products"
        autoComplete="off"
        maxLength={150}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent py-4 text-sm text-primary outline-none"
      />

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="text-on-surface-variant transition-colors hover:text-primary"
        >
          <X className="size-4" />
        </button>
      )}

      <button
        type="submit"
        disabled={!value.trim()}
        className="text-xs font-semibold uppercase tracking-wider text-primary disabled:opacity-40"
      >
        Search
      </button>
    </form>
  );
}
