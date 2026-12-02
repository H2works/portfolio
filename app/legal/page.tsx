import type { Metadata } from 'next';
import Link from 'next/link';
import CorporateLayout from '@/components/corporate/CorporateLayout';

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記 | H2works',
  description: 'H2worksの特定商取引法に基づく表記について記載しています。',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/legal',
  },
};

export default function Legal() {
  return (
    <CorporateLayout activePath="/legal">
      <section className="corp-section is-surface">
        <div className="corp-container">
          <div className="corp-legal-wrap corp-reveal">
            <div className="corp-section-head">
              <h1 className="corp-hero-title">特定商取引法に基づく表記</h1>
              <p className="corp-hero-lead mb-0">
                H2works が提供するWeb制作・開発サービスに関する特定商取引法に基づく表記です。
              </p>
            </div>

            <div className="corp-company-table-wrap" style={{ backgroundColor: '#ffffff' }}>
              <table className="corp-company-table" style={{ fontSize: '1rem' }}>
                <tbody>
                  <tr>
                    <th style={{ width: '240px' }}>販売業者の名称</th>
                    <td>H2works</td>
                  </tr>
                  <tr>
                    <th>販売業者の氏名、住所、電話番号</th>
                    <td>ご請求があった場合、遅滞なく開示いたします。</td>
                  </tr>
                  <tr>
                    <th>メールアドレス</th>
                    <td>info@h2works.xyz</td>
                  </tr>
                  <tr>
                    <th>販売価格</th>
                    <td>サービス案内ページ記載の金額、またはお客様との個別お見積りにより決定いたします。</td>
                  </tr>
                  <tr>
                    <th>商品代金以外の必要料金</th>
                    <td>銀行振込手数料、ドメイン更新料等の実費（該当する場合）。</td>
                  </tr>
                  <tr>
                    <th>お支払い方法</th>
                    <td>銀行振込（請求書払い）／ クレジットカード</td>
                  </tr>
                  <tr>
                    <th>お支払い時期</th>
                    <td>個別契約・ご請求書に記載の期日、または決済手続き時に処理されます。</td>
                  </tr>
                  <tr>
                    <th>役務の提供時期・引渡時期</th>
                    <td>お客様とのご相談・お打ち合わせの上で決定いたします。</td>
                  </tr>
                  <tr>
                    <th>キャンセル・返品について</th>
                    <td>デジタルコンテンツおよび制作役務の性質上、制作着手後・納品後の返品・返金は原則として承っておりません。</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 d-flex flex-wrap gap-3">
              <Link href="/" className="corp-btn corp-btn-ghost" style={{ backgroundColor: '#ffffff' }}>
                トップページへ戻る
              </Link>
              <Link href="/web" className="corp-btn corp-btn-primary">
                Web制作・静的化LPを見る
              </Link>
            </div>
          </div>
        </div>
      </section>
    </CorporateLayout>
  );
}
