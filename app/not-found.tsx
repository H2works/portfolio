import Link from 'next/link';
import CorporateLayout from '@/components/corporate/CorporateLayout';

export default function NotFound() {
  return (
    <CorporateLayout activePath="/">
      <section className="corp-section is-surface">
        <div className="corp-container">
          <div style={{ maxWidth: '38rem' }}>
            <h1 className="corp-hero-title">ページが見つかりません</h1>
            <p className="corp-hero-lead">
              お探しのページは移動または削除された可能性があります。URLをご確認いただくか、トップページ・サービスページよりご覧ください。
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/" className="corp-btn corp-btn-primary">
                トップページへ戻る
              </Link>
              <Link href="/web" className="corp-btn corp-btn-ghost" style={{ backgroundColor: '#ffffff' }}>
                Web静的化LPを見る
              </Link>
            </div>
          </div>
        </div>
      </section>
    </CorporateLayout>
  );
}
