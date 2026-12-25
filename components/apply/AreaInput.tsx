"use client";

import { useId, useRef, useState } from "react";
import { Check } from "lucide-react";
import { ambiguousArea, areaSuggestions, inferCountry } from "./area";
import extras from "./answers.module.css";
import s from "./guided.module.css";
import a from "./area.module.css";

type Props = {
  city: string;
  country: string;
  onChange: (city: string, country: string) => void;
  error?: string;
};

export function AreaInput({ city, country, onChange, error }: Props) {
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(-1);
  const results = areaSuggestions(city);
  const open = expanded && results.length > 0;
  const selected = (name: string, market: string) =>
    market === country && name.trim().toLowerCase() === city.trim().toLowerCase();
  const input = useRef<HTMLInputElement>(null);
  const ambiguous = ambiguousArea(city);

  function toggle(show: boolean) {
    setExpanded(show);
    setActive(-1);
  }

  function pick(index: number) {
    const area = results[index];
    if (!area) return;
    onChange(area.city, area.country);
    toggle(false);
  }

  return <div className={s.field}>
    <label htmlFor={id}>Your area</label>
    <input id={id} ref={input} name="city" required type="text" maxLength={80} className="bg-transparent"
      value={city} placeholder="e.g. Lahore or Manchester" autoComplete="off" spellCheck={false}
      role="combobox" aria-controls={id + "-areas"} aria-expanded={open} aria-autocomplete="list"
      aria-activedescendant={open && active >= 0 ? id + "-place-" + active : undefined}
      aria-invalid={!!error} aria-describedby={error ? id + "-error" : id + "-match"}
      onFocus={() => toggle(true)} onBlur={() => toggle(false)} onClick={() => toggle(true)}
      onChange={e => {
        const value = e.target.value;
        onChange(value, selected(value, country) ? country : inferCountry(value));
        toggle(true);
      }}
      onKeyDown={e => {
        if (e.nativeEvent.isComposing || !results.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setExpanded(true);
          setActive(e.key === "ArrowDown" ? (active + 1) % results.length :
            active <= 0 ? results.length - 1 : active - 1);
        } else if (open && e.key === "Escape") {
          e.preventDefault();
          toggle(false);
        } else if (open && active >= 0 && e.key === "Enter") {
          e.preventDefault();
          pick(active);
        }
      }} />
    {error && <p id={id + "-error"} className={s.error}>{error}</p>}
    <ul role="listbox" id={id + "-areas"} className={a.list} aria-label="Matching areas" hidden={!open}>
      {results.map(({ city: name, country: market }, i) => {
        const current = selected(name, market);
        return <li id={id + "-place-" + i} key={name + market} role="option"
          aria-selected={current} data-active={i === active}
          onMouseDown={event => event.preventDefault()} onClick={() => pick(i)}>
          <strong>{name}</strong>
          {market !== name && <span>{market}</span>}
          {current && <Check size={18} strokeWidth={2.5} aria-hidden="true"/>}
        </li>;
      })}
    </ul>
    <p id={id + "-match"} className={a.match + " " + extras.match}>
      <span role="status">{!error && (country ? country : ambiguous ? "Choose a match or add a country to your area." :
        city.trim() && !open ? "We’ll use your area as entered and reply by email." : "")}</span>
      {city.trim() && !error && <button className={s.link} type="button" onClick={() => {
        input.current?.focus();
        toggle(true);
        if (!ambiguous && !country && !city.endsWith(", ") && city.length < 78) onChange(city.trim() + ", ", "");
        else if (!ambiguous) input.current?.select();
      }}>{country ? "Change" : ambiguous ? "Show matches" : "Add country"}</button>}
    </p>
  </div>;
}
