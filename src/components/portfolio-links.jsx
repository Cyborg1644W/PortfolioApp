import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { site } from '../data';
import { PlatformIcon } from './icons';

function accountAccessibleName(account) {
  const handle = account.handle ? `, ${account.handle}` : '';
  return `${account.label}${handle}, ${site.copy.opensInNewTab}`;
}

function externalAccountProps(account) {
  return {
    href: account.url,
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-label': accountAccessibleName(account),
  };
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const timer = useRef(null);
  const [local, domain] = site.email.split('@');

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setError(false);
    } catch {
      setCopied(false);
      setError(true);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setCopied(false); setError(false); }, 2400);
  };

  return <span className="email-action">
    <a className="email-link" href={`mailto:${site.email}`}>
      <span className="email-address">{local}@<wbr />{domain}</span>
    </a>
    <button className="copy-button" type="button" onClick={copy} aria-label={site.copy.copyEmail}>
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
    <span className="copy-status" role="status" aria-live="polite">{copied ? site.copy.copied : error ? site.copy.copyFailed : ''}</span>
  </span>;
}

export function AccountIconRow() {
  const accounts = site.accounts.filter((account) => account.url);
  if (!accounts.length) return null;

  return <div className="account-icon-row" aria-label={site.copy.accountsTitle}>
    {accounts.map((account) => <a
      className="account-icon-button"
      key={account.platform + account.url}
      data-tooltip={account.label}
      title={account.label}
      {...externalAccountProps(account)}
    >
      <PlatformIcon platform={account.platform} />
    </a>)}
  </div>;
}

export function AccountRows({ className = '' }) {
  const accounts = site.accounts.filter((account) => account.url);
  if (!accounts.length) return null;

  return <div className={`account-rows ${className}`.trim()}>
    {accounts.map((account) => <a className="account-row" key={account.platform + account.url} {...externalAccountProps(account)}>
      <span className="account-row-icon"><PlatformIcon platform={account.platform} /></span>
      <span className="account-row-copy">
        <strong>{account.label}</strong>
        {account.handle && <span>{account.handle}</span>}
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>)}
  </div>;
}

export function ResumeLink() {
  if (!site.resume?.url) return null;
  return <a className="text-link resume-link" href={site.resume.url}>{site.resume.label || site.copy.resume} <ArrowUpRight size={18} aria-hidden="true" /></a>;
}
