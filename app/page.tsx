import type { Metadata } from 'next';
import Link from 'next/link';
import CorporateLayout from '@/components/corporate/CorporateLayout';
import CapabilityPanelWidget from '@/components/corporate/CapabilityPanelWidget';
import CorporateContactForm from '@/components/corporate/CorporateContactForm';

export const metadata: Metadata = {
  title: 'H2works | DX推進・AI活用コンサルティング＆Webエンジニアリングスタジオ',
  description:
    'H2works（エイチツーワークス）は、企業のDX推進・生成AI活用支援から、Next.js等を用いたコーポレートWeb制作、既存サイトの静的化（保守コスト見直し）までを一貫して支援する技術スタジオです。',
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
      {/* HERO                                                         */}
      {/* ============================================================ */}
      <section className="studio-hero">
        <div className="studio-container">
          <h1 className="studio-hero-title studio-hero-enter">
            AI実装とWeb設計で、
            <br />
            事業の骨格をつくる。
          </h1>

          <div className="studio-hero-split studio-hero-enter-delay">
            <div>
              <p className="studio-hero-lead">
                H2works（エイチツーワークス）は、業務DX・生成AIの実務導入から、モダンなコーポレートサイト構築、既存Web資産の静的化までをエンジニアが設計から実装まで一貫して手掛けるスタジオです。
              </p>

              <div className="studio-hero-actions">
                <a href="#contact" className="studio-btn studio-btn-primary">
                  相談をはじめる
                </a>
                <Link href="/web" className="studio-link">
                  Web静的化サービス（初期5万円から）
                </Link>
              </div>
            </div>

            <div>
              <CapabilityPanelWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SERVICES                                                     */}
      {/* ============================================================ */}
      <section className="studio-section is-stone" id="services">
        <div className="studio-container">
          <div className="studio-section-head">
            <h2 className="studio-h2">事業領域</h2>
            <p className="studio-lead">
              業務課題の棚卸しとAI導入支援から、企業サイトの設計・開発、既存サイトの保守コスト削減まで、実務に定着する技術を提供します。
            </p>
          </div>

          <div className="studio-service-list">
            <div className="studio-service-row">
              <div>
                <h3>DX推進・生成AI活用支援</h3>
                <div className="service-scope">課題整理 ／ プロトタイプ実装 ／ 業務自動化</div>
              </div>
              <p>
                生成AI（ChatGPT・Claude・Gemini等）を社内に導入したいが実務に落とし込めない段階から伴走します。業務フローの可視化、社内向けプロンプト・ワークフロー設計、外部API連携やCI/CDを用いた定型作業の自動パイプライン構築まで、実際に動く仕組みをつくります。
              </p>
              <div>
                <a href="#contact" className="studio-link">
                  導入を相談する
                </a>
              </div>
            </div>

            <div className="studio-service-row">
              <div>
                <h3>コーポレートWeb制作・CMS構築</h3>
                <div className="service-scope">Next.js ／ TypeScript ／ microCMS</div>
              </div>
              <p>
                Next.jsとTypeScriptを用いた高速かつ堅牢な企業サイトを一から設計・開発します。お知らせや導入事例を自社で更新できるHeadless CMS（microCMS等）連携を、公開サーバー上に管理画面を持たない安全な静的配信構成で実現します。
              </p>
              <div>
                <a href="#contact" className="studio-link">
                  制作を相談する
                </a>
              </div>
            </div>

            <div className="studio-service-row">
              <div>
                <h3>既存サイトの静的化移行</h3>
                <div className="service-scope">初期50,000円から ／ 月額0円または500円</div>
              </div>
              <p>
                アップデートが止まったWordPressの改ざんリスクや、Wix・Jimdo等の毎月の固定費を解消する特化サービスです。現在の文章や構成、独自ドメインを引き継いだまま、攻撃される隙のない静的HTMLサイトへ安全にお引越しします。
              </p>
              <div>
                <Link href="/web" className="studio-link">
                  詳細と料金表を見る
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PHILOSOPHY / STRENGTHS                                       */}
      {/* ============================================================ */}
      <section className="studio-section is-base" id="strengths">
        <div className="studio-container">
          <div className="studio-philosophy-grid">
            <div className="studio-sticky-col">
              <h2 className="studio-h2 mb-3">
                提案書ではなく、
                <br />
                動く仕組みで応える。
              </h2>
              <p className="studio-lead mb-4">
                企画の相談と実装が分断されないからこそ、ビジネスの実態に合った現実的な技術選定とスピードを両立できます。
              </p>
              <a href="#contact" className="studio-btn studio-btn-outline">
                課題を相談する
              </a>
            </div>

            <div className="studio-principles">
              <div className="studio-principle-item">
                <h3>設計から実装まで一気通貫</h3>
                <p>
                  提案資料を作成して終わりではなく、エンジニア自身がAIワークフローの検証、API連携、Webフロントエンドの実装まで直接担当し、検証から公開までの時間を短縮します。
                </p>
              </div>

              <div className="studio-principle-item">
                <h3>現場に残るシンプルな構造</h3>
                <p>
                  維持に専任担当が必要な過度に複雑なシステムは作りません。日々の業務フローに無理なく馴染み、導入後の保守負荷と不要な固定費を抑えた設計を徹底します。
                </p>
              </div>

              <div className="studio-principle-item">
                <h3>長期運用を見据えた安全性</h3>
                <p>
                  静的配信基盤やサーバーレス構成を軸に、障害点や攻撃面の少ないアーキテクチャを選定。公開後にメンテナンス不全へ陥らない堅実なWeb基盤を提供します。
                </p>
              </div>

              <div className="studio-principle-item">
                <h3>スモールスタートと法人対応</h3>
                <p>
                  1つの定型業務の自動化や小規模な検証（PoC）から着手できます。秘密保持契約（NDA）締結や請求書払いなど、法人取引に必要な手続きにも柔軟に対応します。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* WORKS                                                        */}
      {/* ============================================================ */}
      <section className="studio-section is-dark" id="works">
        <div className="studio-container">
          <div className="studio-section-head">
            <h2 className="studio-h2">開発実績と公開リソース</h2>
            <p className="studio-lead">
              自動化パイプラインの構築からモダンフロントエンド基盤、企業のWeb運用見直しパッケージまで、実運用に基づく技術資産を公開しています。
            </p>
          </div>

          <div className="studio-works-index">
            <div className="studio-work-item">
              <div>
                <h3>News Archive &amp; Automated Pipeline</h3>
                <div className="work-domain">自動化システム ／ API連携・CI/CD</div>
              </div>
              <p>
                外部API連携とCI/CDを組み合わせた自動情報収集・静的アーカイブ生成システム。サーバー管理なしで定期更新が完結するサーバーレス業務自動化モデルとして構築・運用しています。
              </p>
              <div>
                <a
                  href="https://news-archive.h2works.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn studio-btn-outline-light"
                >
                  サイトを開く
                </a>
              </div>
            </div>

            <div className="studio-work-item">
              <div>
                <h3>Template Library</h3>
                <div className="work-domain">Webリソース ／ Next.js SSG</div>
              </div>
              <p>
                モダンフロントエンド技術を活用したWebテンプレート集。制作スピードとデザイン再現性、アクセシビリティ基準を高めるためのオープンリソースとして構築・運用しています。
              </p>
              <div>
                <a
                  href="https://template-library.h2works.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn studio-btn-outline-light"
                >
                  サイトを開く
                </a>
              </div>
            </div>

            <div className="studio-work-item">
              <div>
                <h3>法人Webサイト静的化パッケージ</h3>
                <div className="work-domain">特化サービス ／ 初期5万円から</div>
              </div>
              <p>
                放置WordPressやノーコードサイトからの安全な静的HTML移行サービス。他社比較表・料金体系・導入フロー・無料デモ診断を備えた専用ページを公開しています。
              </p>
              <div>
                <Link href="/web" className="studio-btn studio-btn-accent">
                  サービスLPを見る
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPANY (MINIMAL LEDGER)                                     */}
      {/* ============================================================ */}
      <section className="studio-section is-base" id="company" style={{ paddingBlock: 'clamp(3.5rem, 6vw, 5rem)' }}>
        <div className="studio-container">
          <div className="studio-company-grid">
            <div>
              <h2 className="studio-h2 mb-3">事業者概要</h2>
              <p className="studio-lead">
                企画・技術選定から実装・運用支援まで、代表エンジニアが一貫して対応します。
              </p>
            </div>

            <div>
              <table className="studio-ledger">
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
                      <Link href="/legal" className="studio-link">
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
      {/* CONTACT                                                      */}
      {/* ============================================================ */}
      <section className="studio-section is-stone" id="contact">
        <div className="studio-container">
          <div className="studio-section-head">
            <h2 className="studio-h2">お問い合わせ</h2>
            <p className="studio-lead">
              DX推進や生成AI活用の進め方、業務自動化、新規Webサイト構築から既存サイトの静的化まで、課題が固まりきっていない段階でもお気軽にご相談ください。
            </p>
          </div>

          <div className="studio-contact-grid">
            <div className="studio-contact-notes">
              <div className="studio-contact-note">
                <div className="note-title">通常24時間以内にエンジニアが直接返信</div>
                <p>
                  営業担当を挟まず、設計・実装を担当する代表エンジニアが実現方法や概算スケジュールを直接お答えします。
                </p>
              </div>
              <div className="studio-contact-note">
                <div className="note-title">小規模な検証（PoC）からのご相談にも対応</div>
                <p>
                  「1つの定型業務をAIで試したい」「まずは現状を整理したい」といった段階から柔軟にご提案します。
                </p>
              </div>
              <div className="studio-contact-note">
                <div className="note-title">直接メール・静的化のご相談</div>
                <p>
                  info@h2works.xyz 宛てのメール、または既存サイトの静的化をご検討の方は{' '}
                  <Link href="/web" className="studio-link">
                    Web静的化サービスLP
                  </Link>{' '}
                  もご覧ください。
                </p>
              </div>
            </div>

            <div className="studio-form-panel">
              <CorporateContactForm />
            </div>
          </div>
        </div>
      </section>
    </CorporateLayout>
  );
}
