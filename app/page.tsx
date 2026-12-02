import type { Metadata } from 'next';
import Link from 'next/link';
import CorporateLayout from '@/components/corporate/CorporateLayout';
import CapabilityPanelWidget from '@/components/corporate/CapabilityPanelWidget';
import CorporateContactForm from '@/components/corporate/CorporateContactForm';

export const metadata: Metadata = {
  title: 'H2works | DX推進・AI活用コンサルティング＆Webエンジニアリングスタジオ',
  description:
    'H2works（エイチツーワークス）は、業務DX推進・生成AI活用支援から、Next.js等を用いたコーポレートWeb制作、既存サイトの静的化（保守コスト見直し）までを一貫して支援する技術スタジオです。',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'H2works | DX推進・AI活用コンサルティング＆Webエンジニアリングスタジオ',
    description:
      '生成AIの業務導入・業務自動化（DX推進）から、堅牢で高速なWeb制作・静的サイト移行まで、エンジニアが設計から実装まで伴走します。',
    type: 'website',
    url: 'https://www.h2works.xyz/',
  },
};

export default function Home() {
  return (
    <CorporateLayout activePath="/">
      {/* ============================================================ */}
      {/* HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section className="corp-hero">
        <div className="corp-container">
          <div className="corp-hero-grid">
            <div className="corp-reveal">
              <h1 className="corp-hero-title">
                DX・AIとWeb技術で、
                <br />
                事業を前へ進める。
              </h1>
              <p className="corp-hero-lead">
                H2works（エイチツーワークス）は、企業のDX推進・生成AI活用コンサルティングから、モダンなWebサイト制作、既存Web資産の静的化までをエンジニアが一気通貫で支援する技術スタジオです。
              </p>

              <div className="corp-hero-cta">
                <a href="#contact" className="corp-btn corp-btn-primary">
                  <span>無料相談・お問い合わせ</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                  </svg>
                </a>
                <Link href="/web" className="corp-btn corp-btn-ghost">
                  <span>Web静的化LPを見る</span>
                </Link>
              </div>

              <div className="corp-hero-metrics">
                <div className="corp-metric-cell">
                  <div className="corp-metric-value">DX・AI支援</div>
                  <div className="corp-metric-label">課題整理から実装・定着まで</div>
                </div>
                <div className="corp-metric-cell">
                  <div className="corp-metric-value">Web開発</div>
                  <div className="corp-metric-label">Next.js・Headless CMS構築</div>
                </div>
                <div className="corp-metric-cell">
                  <div className="corp-metric-value">静的化移行</div>
                  <div className="corp-metric-label">初期5万円〜の保守見直し</div>
                </div>
              </div>
            </div>

            <div className="corp-reveal corp-delay-1">
              <CapabilityPanelWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SERVICES SECTION                                             */}
      {/* ============================================================ */}
      <section className="corp-section is-surface" id="services">
        <div className="corp-container">
          <div className="corp-section-head corp-reveal">
            <h2 className="corp-section-title">事業内容と支援領域</h2>
            <p className="corp-section-desc">
              業務課題の棚卸し・AI導入支援から、コーポレートサイト制作、既存Webサイトの保守コスト最適化まで、フェーズに応じて柔軟に対応します。
            </p>
          </div>

          <div className="corp-services-layout">
            <div className="corp-service-flagship corp-reveal">
              <div>
                <h3>
                  DX推進・生成AI活用
                  <br />
                  コンサルティング＆実装支援
                </h3>
                <div className="corp-service-meta mb-3" style={{ color: '#93c5fd' }}>
                  コンサルティング〜実装 ／ 個別お見積もり・スポット相談対応
                </div>
                <p>
                  「AIやデジタルツールを導入したいが何から手をつけるべきか分からない」という段階から伴走します。現行業務のボトルネック整理、生成AI（ChatGPT / Claude / Gemini等）の業務組み込み、API連携や自動化スクリプト構築まで、現場で実際に機能する仕組みをつくります。
                </p>
                <ul className="corp-service-list">
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#60a5fa" className="mt-1 flex-shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z" />
                    </svg>
                    <span>業務フローの棚卸し・ツール選定・PoC（小規模検証）設計</span>
                  </li>
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#60a5fa" className="mt-1 flex-shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z" />
                    </svg>
                    <span>生成AI活用ガイドライン・プロンプト標準化・社内向けワークフロー構築</span>
                  </li>
                  <li>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#60a5fa" className="mt-1 flex-shrink-0" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z" />
                    </svg>
                    <span>外部API連携・CI/CDを用いた定型作業の自動パイプライン開発</span>
                  </li>
                </ul>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <a href="#contact" className="corp-btn corp-btn-primary">
                  <span>DX・AI活用について相談する</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="corp-service-stack">
              <div className="corp-service-secondary corp-reveal corp-delay-1">
                <div>
                  <h3>コーポレートサイト制作・Headless CMS構築</h3>
                  <div className="corp-service-meta mb-2">新規制作・刷新 ／ 個別お見積もり</div>
                  <p>
                    Next.js / TypeScript を採用した企業サイトおよび microCMS 等の Headless CMS 連携を構築。表示速度・構造化SEO・更新のしやすさを備えた長期運用しやすいWeb基盤を設計します。
                  </p>
                </div>
                <div>
                  <a href="#contact" className="fw-bold text-decoration-none" style={{ color: '#2563eb' }}>
                    Web制作・CMS導入を相談する →
                  </a>
                </div>
              </div>

              <div className="corp-service-secondary corp-reveal corp-delay-2">
                <div>
                  <h3>既存Webサイト静的化・保守コスト見直し</h3>
                  <div className="corp-service-meta mb-2">専用パッケージ ／ 初期 50,000円〜・月額 0円〜</div>
                  <p>
                    放置されたWordPressの改ざん不安や、Wix・Jimdo等の毎月の固定費を解消する特化サービスです。既存構成を活かしたまま、攻撃対象のない安全な静的HTMLへ移行します。
                  </p>
                </div>
                <div>
                  <Link href="/web" className="fw-bold text-decoration-none" style={{ color: '#2563eb' }}>
                    静的化サービスLP（料金・比較表）を見る →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* STRENGTHS SECTION                                            */}
      {/* ============================================================ */}
      <section className="corp-section is-white" id="strengths">
        <div className="corp-container">
          <div className="corp-strengths-split">
            <div className="corp-strengths-aside corp-reveal">
              <h2 className="corp-section-title">H2worksが選ばれる4つの理由</h2>
              <p className="corp-section-desc mb-4">
                「作って終わり」「提案して終わり」にしない。ビジネスの実態に合った現実的な技術選定と、エンジニア直対応の機動力で価値を届けます。
              </p>
              <a href="#contact" className="corp-btn corp-btn-ghost">
                まずは課題を相談する
              </a>
            </div>

            <div className="corp-strengths-stack">
              <div className="corp-strength-block corp-reveal">
                <h3>課題整理から実装・自動化まで一気通貫</h3>
                <p>
                  企画書や提案資料を作るだけでなく、エンジニア自身がAIワークフローの試作、API連携、Webフロントエンドの実装まで直接担当します。意思決定から検証・本番稼働までのリードタイムを大幅に短縮できます。
                </p>
              </div>

              <div className="corp-strength-block corp-reveal corp-delay-1">
                <h3>現場で定着するシンプルな仕組みづくり</h3>
                <p>
                  過剰に複雑なシステムや、維持に専門人材が必要な構成は作りません。日々の業務フローに無理なく馴染み、公開後・導入後の保守手間やサブスクリプション固定費を抑えられる構成を設計します。
                </p>
              </div>

              <div className="corp-strength-block corp-reveal corp-delay-2">
                <h3>長期運用と安全性を重視した技術選定</h3>
                <p>
                  Next.js や Cloudflare Pages などのサーバーレス基盤を軸に、障害点が少なく高速で壊れにくいアーキテクチャを採用。セキュリティリスクと将来の運用コストを見据えた堅実な基盤を提供します。
                </p>
              </div>

              <div className="corp-strength-block corp-reveal corp-delay-3">
                <h3>スモールスタートと柔軟な法人取引対応</h3>
                <p>
                  「まずは1業務だけAIで自動化したい」「小規模なPoCから試したい」といったスモールスタートにも対応。秘密保持契約（NDA）締結、お見積書・請求書発行（銀行振込）など法人手続きにも柔軟に対応します。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WORKS & PRODUCTS SECTION                                     */}
      {/* ============================================================ */}
      <section className="corp-section is-dark" id="works">
        <div className="corp-container">
          <div className="corp-section-head corp-reveal">
            <h2 className="corp-section-title">開発実績・自社プロダクト</h2>
            <p className="corp-section-desc">
              自動化パイプラインの設計からモダンフロントエンド開発、企業のWeb運用コスト削減パッケージまで、実運用に基づく技術資産を公開しています。
            </p>
          </div>

          <div className="corp-works-list">
            <div className="corp-work-row corp-reveal">
              <div className="corp-work-preview" data-ui="true" aria-hidden="true">
                <div className="corp-work-preview-bar">
                  <span>News Archive CI</span>
                  <span style={{ color: '#60a5fa' }}>AUTOMATED</span>
                </div>
                <div className="corp-work-preview-cells">
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>更新方式</div>
                    <div className="fw-bold">API自動生成</div>
                  </div>
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>運用サーバー</div>
                    <div className="fw-bold">管理不要</div>
                  </div>
                </div>
              </div>

              <div className="corp-work-body">
                <h3>News Archive &amp; Automated Pipeline</h3>
                <p>
                  外部API連携とCI/CDを組み合わせた自動情報収集・静的アーカイブ生成システム。サーバー管理なしで定期更新が完結するサーバーレス業務自動化モデルとして構築・運用しています。
                </p>
                <div className="corp-work-tags">自動化システム ／ API連携・CI/CD</div>
              </div>

              <div>
                <a
                  href="https://news-archive.h2works.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn-ghost-dark"
                >
                  外部サイトを開く
                </a>
              </div>
            </div>

            <div className="corp-work-row corp-reveal corp-delay-1">
              <div className="corp-work-preview" data-ui="true" aria-hidden="true">
                <div className="corp-work-preview-bar">
                  <span>Template Library</span>
                  <span style={{ color: '#60a5fa' }}>PUBLIC</span>
                </div>
                <div className="corp-work-preview-cells">
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>構成基盤</div>
                    <div className="fw-bold">Next.js SSG</div>
                  </div>
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>品質基準</div>
                    <div className="fw-bold">レスポンシブ</div>
                  </div>
                </div>
              </div>

              <div className="corp-work-body">
                <h3>Template Library</h3>
                <p>
                  モダンフロントエンド技術を活用したWebテンプレート集。制作スピードとデザイン再現性、アクセシビリティ基準を高めるためのオープンリソースとして構築・運用しています。
                </p>
                <div className="corp-work-tags">自社プロダクト ／ Next.js・静的コンポーネント</div>
              </div>

              <div>
                <a
                  href="https://template-library.h2works.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-btn corp-btn-ghost-dark"
                >
                  外部サイトを開く
                </a>
              </div>
            </div>

            <div className="corp-work-row corp-reveal corp-delay-2">
              <div className="corp-work-preview" data-ui="true" aria-hidden="true">
                <div className="corp-work-preview-bar">
                  <span>Static Edge Bundle</span>
                  <span style={{ color: '#60a5fa' }}>SERVICE LP</span>
                </div>
                <div className="corp-work-preview-cells">
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>初期費用</div>
                    <div className="fw-bold">5万円〜</div>
                  </div>
                  <div className="corp-work-preview-cell">
                    <div style={{ color: '#94a3b8' }}>維持費</div>
                    <div className="fw-bold">月額0円〜</div>
                  </div>
                </div>
              </div>

              <div className="corp-work-body">
                <h3>法人Webサイト静的化・保守見直しパッケージ</h3>
                <p>
                  放置WordPressやノーコードサイトからの安全な静的HTML移行サービス。比較表・詳細料金・導入フロー・無料デモ診断を備えた専用サービスページを公開しています。
                </p>
                <div className="corp-work-tags">特化パッケージ ／ WordPress・Wix移行</div>
              </div>

              <div>
                <Link href="/web" className="corp-btn corp-btn-primary">
                  サービスLPを見る
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPANY SECTION (MINIMAL)                                    */}
      {/* ============================================================ */}
      <section className="corp-section is-white" id="company" style={{ paddingBlock: 'clamp(3.5rem, 6vw, 4.75rem)' }}>
        <div className="corp-container">
          <div className="corp-company-grid">
            <div className="corp-reveal">
              <h2 className="corp-section-title">事業者概要</h2>
              <p className="corp-section-desc mb-0">
                企画・技術選定から実装・運用支援まで、代表エンジニアが一貫して対応します。
              </p>
            </div>

            <div className="corp-company-table-wrap corp-reveal corp-delay-1">
              <table className="corp-company-table">
                <tbody>
                  <tr>
                    <th>屋号</th>
                    <td>H2works（エイチツーワークス）</td>
                  </tr>
                  <tr>
                    <th>代表</th>
                    <td>長谷川 翔太</td>
                  </tr>
                  <tr>
                    <th>事業内容</th>
                    <td>DX推進・生成AI活用支援 / Web制作・Headless CMS構築 / 既存サイト静的化</td>
                  </tr>
                  <tr>
                    <th>対応形態</th>
                    <td>オンライン全国対応（NDA締結・請求書払い対応）</td>
                  </tr>
                  <tr>
                    <th>連絡先・法務</th>
                    <td>
                      info@h2works.xyz ／{' '}
                      <Link href="/legal" className="fw-semibold text-decoration-underline" style={{ color: '#2563eb' }}>
                        特定商取引法に基づく表記
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* CONTACT SECTION                                              */}
      {/* ============================================================ */}
      <section className="corp-section is-surface" id="contact">
        <div className="corp-container">
          <div className="corp-section-head corp-reveal">
            <h2 className="corp-section-title">お問い合わせ・ご相談</h2>
            <p className="corp-section-desc">
              DX推進や生成AI活用の進め方、業務自動化、新規Webサイト構築から既存サイトの静的化まで、課題が固まりきっていない段階でもお気軽にご相談ください。
            </p>
          </div>

          <div className="corp-contact-grid">
            <div className="corp-contact-info corp-reveal">
              <div className="corp-contact-point">
                <div className="point-title">通常24時間以内にエンジニアが直接返信</div>
                <p className="point-text">
                  営業担当を挟まず、設計・実装を担当する代表エンジニアが実現方法や概算スケジュールを直接お答えします。
                </p>
              </div>
              <div className="corp-contact-point">
                <div className="point-title">スモールスタート・PoCから相談可能</div>
                <p className="point-text">
                  「1つの定型業務をAIで試してみたい」「まずは現状の相談だけしたい」といった段階から柔軟に対応します。
                </p>
              </div>
              <div className="corp-contact-point">
                <div className="point-title">直接メール・特化サービス案内</div>
                <p className="point-text">
                  info@h2works.xyz 宛てのメール、または既存サイトの静的化をご検討の方は{' '}
                  <Link href="/web" className="fw-semibold text-decoration-underline" style={{ color: '#2563eb' }}>
                    Web静的化LP（料金・比較詳細）
                  </Link>{' '}
                  もご覧ください。
                </p>
              </div>
            </div>

            <div className="corp-form-box corp-reveal corp-delay-1">
              <CorporateContactForm />
            </div>
          </div>
        </div>
      </section>
    </CorporateLayout>
  );
}
