'use client';

import { useState } from 'react';
import Link from 'next/link';

interface CorporateHeaderProps {
  activePath?: '/' | '/web' | '/legal';
}

export default function CorporateHeader({ activePath = '/' }: CorporateHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const contactHref = activePath === '/web' ? '#contact' : '/#contact';

  return (
    <header className="studio-header">
      <div className="studio-container">
        <div className="studio-header-inner">
          <Link href="/" className="studio-wordmark" onClick={closeMenu}>
            H2works
          </Link>

          <nav className="studio-nav-desktop" aria-label="メインナビゲーション">
            <Link href="/#services" className="studio-nav-link">
              事業領域
            </Link>
            <Link href="/#strengths" className="studio-nav-link">
              設計思想
            </Link>
            <Link href="/#works" className="studio-nav-link">
              実績
            </Link>
            <Link href="/#company" className="studio-nav-link">
              概要
            </Link>
            <Link
              href="/web"
              className={`studio-nav-link ${activePath === '/web' ? 'is-active' : ''}`}
            >
              静的化LP
            </Link>
          </nav>

          <div className="studio-header-cta">
            <a href={contactHref} className="studio-btn studio-btn-primary">
              相談する
            </a>
          </div>

          <button
            type="button"
            className="studio-menu-toggle"
            onClick={toggleMenu}
            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
              </svg>
            )}
          </button>
        </div>

        {isOpen && (
          <nav className="studio-nav-mobile" aria-label="モバイルナビゲーション">
            <Link href="/#services" className="studio-nav-link" onClick={closeMenu}>
              事業領域
            </Link>
            <Link href="/#strengths" className="studio-nav-link" onClick={closeMenu}>
              設計思想
            </Link>
            <Link href="/#works" className="studio-nav-link" onClick={closeMenu}>
              実績
            </Link>
            <Link href="/#company" className="studio-nav-link" onClick={closeMenu}>
              概要
            </Link>
            <Link href="/web" className="studio-nav-link" onClick={closeMenu}>
              Web制作・静的化LP
            </Link>
            <a href={contactHref} className="studio-btn studio-btn-primary mt-3" onClick={closeMenu}>
              相談・お問い合わせ
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
