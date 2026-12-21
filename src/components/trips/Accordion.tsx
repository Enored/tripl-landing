import { useState, type ReactNode } from "react";
import { Ico } from "./icons";

type AccItemProps = {
  id: string;
  title: ReactNode;
  children: ReactNode;
  open: boolean;
  onToggle: () => void;
};

export function AccItem({ id, title, children, open, onToggle }: AccItemProps) {
  return (
    <div className="acc">
      <h3>
        <button
          className="acc__btn"
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span>{title}</span>
          {Ico.chevron}
        </button>
      </h3>
      {open ? (
        <div className="acc__panel" id={id}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function useAccordion(ids: string[], startOpen: string[] = []) {
  const [open, setOpen] = useState<Set<string>>(() => new Set(startOpen));

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function setAll(value: boolean) {
    setOpen(value ? new Set(ids) : new Set());
  }

  const allOpen = ids.length > 0 && ids.every((id) => open.has(id));
  return { open, toggle, setAll, allOpen };
}
