import Link from 'next/link';

export default function CorporateFooter() {
  return (
    <footer className="studio-footer">
      <div className="studio-container">
        <div className="studio-footer-grid">
          <div>
            <div className="studio-footer-brand">H2works</div>
            <p className="mb-3" style={{ maxWidth: '34ch', color: '#b4bcc7', fontSize: '0.9375rem', lineHeight: 1.75 }}>
              DX推進・生成AI活用支援から、Webサイト制作・静的HTML移行までを一貫して手掛けるエンジニアリングスタジオです。
            </p>
            <div style={{ fontSize: '0.9375rem', color: '#fafafa' }}>
              info@h2works.xyz
            </div>
          </div>

          <div>
            <div className="studio-footer-heading">ページ構成</div>
            <ul className="studio-footer-links">
              <li>
                <Link href="/">トップページ</Link>
              </li>
              <li>
                <Link href="/#services">事業領域</Link>
              </li>
              <li>
                <Link href="/#works">開発実績</Link>
              </li>
              <li>
                <Link href="/#company">事業者概要</Link>
              </li>
              <li>
                <Link href="/web">Web制作・静的化LP</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="studio-footer-heading">ご相談・法務</div>
            <ul className="studio-footer-links">
              <li>
                <Link href="/#contact">お問い合わせ</Link>
              </li>
              <li>
                <Link href="/web#contact">静的化サイト診断</Link>
              </li>
              <li>
                <Link href="/legal">特定商取引法に基づく表記</Link>
              </li>
              <li>
                <a href="https://x.com/h2works_xyz" target="_blank" rel="noopener noreferrer">
                  X (@h2works_xyz)
                </a>
              </li>
              <li>
                <a href="https://github.com/H2works/" target="_blank" rel="noopener noreferrer">
                  GitHub (H2works)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="studio-footer-bottom">
          <div>
            フォームよりお預かりした個人情報は、お問い合わせへの回答・連絡のみに利用します。
          </div>
          <div>© {new Date().getFullYear()} H2works</div>
        </div>
      </div>
    </footer>
  );
}
