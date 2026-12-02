import Link from 'next/link';

export default function CorporateFooter() {
  return (
    <footer className="corp-footer">
      <div className="corp-container">
        <div className="corp-footer-grid">
          <div>
            <div className="corp-footer-brand">H2works</div>
            <p className="mb-3" style={{ maxWidth: '34ch', color: '#cbd5e1', fontSize: '0.9375rem', lineHeight: 1.7 }}>
              DX推進・生成AI活用支援から、Webサイト制作・静的化・フロントエンド開発までを一貫して支援する技術スタジオです。
            </p>
            <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              info@h2works.xyz
            </div>
          </div>

          <div>
            <div className="corp-footer-heading">コンテンツ</div>
            <ul className="corp-footer-links">
              <li>
                <Link href="/">トップページ</Link>
              </li>
              <li>
                <Link href="/#services">事業内容</Link>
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
            <div className="corp-footer-heading">お問い合わせ・法務</div>
            <ul className="corp-footer-links">
              <li>
                <Link href="/#contact">お問い合わせフォーム</Link>
              </li>
              <li>
                <Link href="/web#contact">サイト静的化の無料診断</Link>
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

        <div className="corp-footer-bottom">
          <div>
            お問い合わせフォームでご提供いただく個人情報は、回答およびご連絡の目的以外には使用いたしません。
          </div>
          <div>© {new Date().getFullYear()} H2works. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
