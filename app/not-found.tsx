import Link from 'next/link';
import CorporateLayout from '@/components/corporate/CorporateLayout';

export default function NotFound() {
  return (
    <CorporateLayout activePath="/">
      <section className="studio-section is-base">
        <div className="studio-container">
          <div style={{ maxWidth: '40rem' }}>
            <h1 className="studio-h2 mb-3">ページが見つかりません</h1>
            <p className="studio-lead mb-5">
              お探しのページは移動または削除された可能性があります。URLをご確認いただくか、トップページ・サービスページよりご覧ください。
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/" className="studio-btn studio-btn-primary">
                トップページへ戻る
              </Link>
              <Link href="/web" className="studio-btn studio-btn-outline">
                Web静的化LPを見る
              </Link>
            </div>
          </div>
        </div>
      </section>
    </CorporateLayout>
  );
}
