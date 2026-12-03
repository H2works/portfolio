'use client';

import { useState } from 'react';

export default function NoteLpHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="note-lp-header">
      <div className="studio-container">
        <div className="note-header-inner">
          <div className="note-brand-group">
            <a href="#" className="note-brand-title" onClick={closeMenu}>
              H2works
            </a>
            <span className="note-brand-sep" aria-hidden="true">/</span>
            <span className="note-brand-sub">Web静的化サービス</span>
          </div>

          <nav className="note-nav-desktop" aria-label="静的化LPナビゲーション">
            <a href="#problem" className="note-nav-link">お悩み</a>
            <a href="#security" className="note-nav-link">安全性の仕組み</a>
            <a href="#comparison" className="note-nav-link">他社比較</a>
            <a href="#pricing" className="note-nav-link">料金プラン</a>
            <a href="#flow" className="note-nav-link">流れ</a>
            <a href="#faq" className="note-nav-link">FAQ</a>
          </nav>

          <div className="note-header-cta">
            <a href="#contact" className="studio-btn studio-btn-primary note-header-btn">
              無料診断を相談する
            </a>
          </div>

          <button
            type="button"
            className="note-menu-toggle"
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
          <nav className="note-nav-mobile" aria-label="モバイルナビゲーション">
            <a href="#problem" className="note-nav-link" onClick={closeMenu}>01 よくあるお悩み</a>
            <a href="#security" className="note-nav-link" onClick={closeMenu}>02 安全性の仕組み</a>
            <a href="#comparison" className="note-nav-link" onClick={closeMenu}>03 他社ツール比較</a>
            <a href="#pricing" className="note-nav-link" onClick={closeMenu}>05 料金プラン</a>
            <a href="#flow" className="note-nav-link" onClick={closeMenu}>06 導入の流れ</a>
            <a href="#faq" className="note-nav-link" onClick={closeMenu}>07 よくあるご質問</a>
            <a href="#contact" className="studio-btn studio-btn-primary mt-3" onClick={closeMenu}>
              無料相談・デモ作成を依頼する
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
