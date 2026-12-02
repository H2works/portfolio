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
    <header className="corp-header">
      <div className="corp-container">
        <div className="corp-header-inner">
          <Link href="/" className="corp-wordmark" onClick={closeMenu}>
            <span>H2works</span>
          </Link>

          <nav className="corp-nav-desktop" aria-label="メインナビゲーション">
            <Link href="/#services" className="corp-nav-link">
              事業内容
            </Link>
            <Link href="/#strengths" className="corp-nav-link">
              強み
            </Link>
            <Link href="/#works" className="corp-nav-link">
              実績
            </Link>
            <Link href="/#company" className="corp-nav-link">
              事業者概要
            </Link>
            <Link
              href="/web"
              className={`corp-nav-link ${activePath === '/web' ? 'is-active' : ''}`}
            >
              Web静的化LP
            </Link>
          </nav>

          <div className="corp-header-actions">
            <a href={contactHref} className="corp-btn corp-btn-primary">
              <span>お問い合わせ</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            className="corp-menu-toggle"
            onClick={toggleMenu}
            aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
              </svg>
            )}
          </button>
        </div>

        {isOpen && (
          <nav className="corp-nav-mobile" aria-label="モバイルナビゲーション">
            <Link href="/#services" className="corp-nav-link" onClick={closeMenu}>
              事業内容
            </Link>
            <Link href="/#strengths" className="corp-nav-link" onClick={closeMenu}>
              強み
            </Link>
            <Link href="/#works" className="corp-nav-link" onClick={closeMenu}>
              実績
            </Link>
            <Link href="/#company" className="corp-nav-link" onClick={closeMenu}>
              事業者概要
            </Link>
            <Link href="/web" className="corp-nav-link" onClick={closeMenu}>
              Web制作・静的化LP
            </Link>
            <a href={contactHref} className="corp-btn corp-btn-primary mt-2" onClick={closeMenu}>
              お問い合わせ・無料相談
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
