"use client";

import { useState, type RefObject } from "react";
import { Icon } from "@/components/system/Icon";
import { MIN_PASSWORD } from "./authShared";

/** A password box with the lock in front, Show/Hide at the end, and the length rule while choosing a new one. */
export function PasswordField({ id, label, value, onChange, fresh = false, invalid = false, describedBy, inputRef }: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Choosing a new password: shows the rule and lets password managers suggest one. */
  fresh?: boolean;
  invalid?: boolean;
  describedBy?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
}) {
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const enough = value.length >= MIN_PASSWORD;
  return (
    <div className="jd-f">
      <label htmlFor={id}>{label}</label>
      <div>
        <Icon name="lock" size={20} className="ico" />
        <input
          id={id}
          ref={inputRef}
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyUp={(event) => setCaps(event.getModifierState?.("CapsLock") ?? false)}
          onBlur={() => setCaps(false)}
          autoComplete={fresh ? "new-password" : "current-password"}
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={invalid || undefined}
          aria-describedby={[fresh ? `${id}-rule` : "", describedBy].filter(Boolean).join(" ") || undefined}
        />
        <button type="button" className="in" aria-pressed={show} aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((s) => !s)}>
          <Icon name={show ? "eyeOff" : "eye"} size={20} />
        </button>
      </div>
      {fresh ? (
        <p id={`${id}-rule`} className="jd-rule" data-ok={enough || undefined}>
          <i aria-hidden="true">{enough ? <Icon name="check" size={11} /> : null}</i>
          At least {MIN_PASSWORD} characters
        </p>
      ) : null}
      {caps ? <p role="status" className="jd-note">Caps Lock is on.</p> : null}
    </div>
  );
}
