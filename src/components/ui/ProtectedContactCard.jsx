import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Eye, EyeOff } from 'lucide-react';

export default function ProtectedContactCard({
  label,
  icon: Icon,
  maskedValue,
  revealLabel,
  actionLabel,
  copyLabel,
  decodeValue,
  formatDisplay = (value) => value,
  buildHref,
}) {
  const [revealedValue, setRevealedValue] = useState('');
  const [copied, setCopied] = useState(false);

  const isRevealed = Boolean(revealedValue);
  const actionHref = isRevealed ? buildHref(revealedValue) : '';
  const isExternal = actionHref.startsWith('http');

  function handleToggleReveal() {
    if (isRevealed) {
      setRevealedValue('');
      setCopied(false);
      return;
    }
    setRevealedValue(decodeValue());
  }

  async function handleCopy() {
    if (!revealedValue || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(revealedValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-ink-primary/8 bg-white p-4 shadow-[0_4px_18px_rgba(20,24,16,0.03)] transition hover:border-olive-primary/25">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-tint text-olive-primary">
            <Icon size={19} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-medium tracking-wider text-ink-muted uppercase">
              {label}
            </span>
            <span className="block truncate font-mono text-sm font-semibold text-ink-primary">
              {isRevealed ? formatDisplay(revealedValue) : maskedValue}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleReveal}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-olive-primary/20 bg-sage-tint/75 px-3 py-2 text-xs font-semibold text-olive-hover transition hover:bg-olive-primary hover:text-white"
        >
          {isRevealed ? (
            <>
              <EyeOff size={14} aria-hidden="true" />
              <span>Sembunyikan</span>
            </>
          ) : (
            <>
              <Eye size={14} aria-hidden="true" />
              <span>{revealLabel}</span>
            </>
          )}
        </button>
      </div>

      {isRevealed ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-primary/8 pt-3">
          <a
            href={actionHref}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-olive-primary px-3 py-2 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-olive-hover"
          >
            <span>{actionLabel}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-ink-primary/12 bg-canvas px-3 py-2 text-xs font-semibold whitespace-nowrap text-ink-primary transition hover:border-olive-primary hover:text-olive-primary"
          >
            {copied ? (
              <>
                <Check size={14} className="text-olive-primary" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>{copyLabel}</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <p className="mt-2 text-xs text-ink-muted">
          Disembunyikan untuk mengurangi risiko bot scraper. Klik tombol untuk melihat atau
          menghubungi.
        </p>
      )}
    </div>
  );
}
