import type { Metadata } from 'next';
import CorporateLayout from '@/components/corporate/CorporateLayout';
import WebServiceContactForm from '@/components/web/WebServiceContactForm';
import { MigrationIllustration } from '@/components/web/WebServiceVisuals';

export const metadata: Metadata = {
  title: '放置WordPress・ノーコードからの静的化乗り換え・Web制作 | H2works',
  description: '放置されたWordPressの脆弱性や、毎月払い続けるノーコードツールの固定費にお困りの方へ。既存サイトの静的化は初期5万円から。月額0円（都度見積もり）または月額500円で簡単な修正対応。攻撃する場所のない静的HTMLで安心運用を実現します。',
  alternates: {
    canonical: '/web',
  },
  openGraph: {
    title: '放置WordPress・ノーコードからの静的化乗り換え・Web制作 | H2works',
    description: '放置されたWordPressの脆弱性やノーコードツールの月額費用を解消。「攻撃する場所のない静的HTML」で初期5万円、維持費0円〜500円/月で安心運用。',
    type: 'website',
    url: 'https://www.h2works.xyz/web',
  },
};

export default function WebServicePage() {
  return (
    <CorporateLayout activePath="/web">
      <div className="web-service-lp">
        {/* ============================================================ */}
        {/* HERO SECTION                                                 */}
        {/* ============================================================ */}
        <section className="hero-section">
          <div className="studio-container">
            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-7 studio-hero-enter">
                <h1 className="hero-title">
                  放置WordPressから、
                  <br />
                  壊れない静的Webへ。
                </h1>

                <p className="hero-lead">
                  管理画面やデータベースをネット上から完全排除。
                  改ざんリスクをゼロにし、初期5万円・月額0円から実現する企業の安心運用基盤です。
                </p>

                <div className="hero-cta-group">
                  <a
                    href="#contact"
                    className="studio-btn studio-btn-primary"
                  >
                    無料相談・デモ作成を依頼する
                  </a>
                  <a
                    href="#pricing"
                    className="studio-link"
                  >
                    料金プランを見る（初期5万円から）
                  </a>
                </div>

                <div className="mt-3 text-secondary" style={{ fontSize: '0.9375rem' }}>
                  ご契約前に表示速度やスマホ表示を確認できる「無料デモサイト作成」も受付中
                </div>

                <div className="hero-guarantees">
                  <div className="guarantee-item">改ざん・乗っ取りリスクゼロ</div>
                  <div className="guarantee-item">月額維持費 0円〜500円</div>
                  <div className="guarantee-item">HTML直接配信で瞬時に表示</div>
                </div>
              </div>

              <div className="col-12 col-lg-5 studio-hero-enter-delay">
                <MigrationIllustration />
              </div>
            </div>

            <nav className="lp-anchor-nav" aria-label="ページ内目次">
              <a href="#problem">よくあるお悩み</a>
              <a href="#security">安全性の仕組み</a>
              <a href="#comparison">他社ツール比較</a>
              <a href="#features">選ばれる強み</a>
              <a href="#pricing">料金プラン</a>
              <a href="#flow">導入の流れ</a>
              <a href="#faq">よくあるご質問</a>
            </nav>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PROBLEM SECTION                                              */}
        {/* ============================================================ */}
        <section className="section-padding problem-section" id="problem">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">こんな「モヤモヤ」を抱えていませんか？</h2>
              <p className="section-subtitle">
                昔作ったまま放置されているサイトや、何となく契約している有料ノーコードツールには、多くのムダと危険が潜んでいます。
              </p>
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">更新で画面が壊れる恐怖</h3>
                  <p className="problem-text">
                    何年も前に作ったWordPressを放置しており、アップデートすると画面が真っ白に壊れそうで怖い
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">セキュリティ知識がない不安</h3>
                  <p className="problem-text">
                    脆弱性やハッキング対策が必要と聞くが、専門知識がないため何をすればいいか分からない
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">毎月払い続けるサブスク代</h3>
                  <p className="problem-text">
                    WixやJimdoの有料プラン代（月2,000〜4,000円 / 年数万円）をなんとなく払い続けている
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">スマホで開くとモッサリ重い</h3>
                  <p className="problem-text">
                    WixやJimdoで作ったサイトの表示がモッサリ重く、スマホで開くのに時間がかかる
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">保守費用が高すぎる見積もり</h3>
                  <p className="problem-text">
                    制作会社に相談したら「月々のWordPress保守費用として1万〜3万円」と言われ高すぎる
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-4">
                <div className="problem-card">
                  <h3 className="problem-heading">更新頻度とコストの不釣り合い</h3>
                  <p className="problem-text">
                    休業日や営業時間をたまに変える程度なのに、なぜこんなに維持費がかかるのか納得がいかない
                  </p>
                </div>
              </div>
            </div>

            <div className="solution-banner mt-5">
              <h3 className="solution-title">
                その悩み、「静的HTML生成 ＋ サーバーレス配信」ですべて解決します。
              </h3>
              <p className="solution-desc">
                ハッカーが侵入する「裏口」をネット上に置かない最新の仕組みへ乗り換えることで、
                セキュリティ対策がそもそも不要になり、毎月のサーバー代・有料ツール代も激減します。
              </p>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* HOW IT WORKS / SECURITY MECHANISM                            */}
        {/* ============================================================ */}
        <section className="section-padding mechanism-section" id="security">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">なぜ「静的HTML」なら絶対に攻撃されないのか？<sup>※</sup></h2>
              <p className="section-subtitle">
                「セキュリティ対策を頑張る」のではなく、「攻撃できる場所そのものを無くす」という根本的な解決策です。
              </p>
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-6">
                <div className="mechanism-box danger-side">
                  <div className="mechanism-badge">従来のWordPress（放置状態）</div>
                  <h3 className="mechanism-title">常にハッカーから狙われる仕組み</h3>
                  <ul className="mechanism-list">
                    <li>
                      <strong>ネット上にログイン画面とデータベースが常に露出</strong>しており、不正アクセスの標的にされやすい。
                    </li>
                    <li>
                      更新をサボると<strong>古いプラグインの脆弱性からサイトを改ざん</strong>され、スパムメールの送信台に悪用される。
                    </li>
                    <li>
                      訪問者がアクセスするたびにサーバー内で重い処理が走り、<strong>表示が遅くサーバーダウンしやすい</strong>。
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className="mechanism-box safe-side">
                  <div className="mechanism-badge">H2worksの静的Web（最新Next.js）</div>
                  <h3 className="mechanism-title">攻撃する場所そのものがない仕組み</h3>
                  <ul className="mechanism-list">
                    <li>
                      ネット上には<strong>「完成したただのHTMLファイル」</strong>を配るだけ。裏口（ログイン画面やDB）が物理的に存在しません。
                    </li>
                    <li>
                      侵入できる隙がないため、<strong>放置しても改ざん・乗っ取りのリスクは実質ゼロ<sup>※</sup></strong>。面倒なセキュリティ更新も不要です。
                    </li>
                    <li>
                      サーバー側で計算しないため、<strong>スマホでも一瞬でパッと開く驚異的な軽さ</strong>を実現します。
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <p className="text-secondary mt-4 mb-0" style={{ fontSize: '0.8125rem', lineHeight: '1.6' }}>
              ※Cloudflare等のグローバルCDNで静的配信します。レンタルサーバーを使用しないためFTP等の窓もありません。外部JavaScriptの読み込みもしません。攻撃の窓が極端に少ないという意味になります。
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* COMPARISON TABLE SECTION                                     */}
        {/* ============================================================ */}
        <section className="section-padding comparison-section" id="comparison">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">WordPress・ノーコードツールとの徹底比較</h2>
              <p className="section-subtitle">
                「安全性」「月々の固定費」「表示スピード」の違いを一目でご確認ください。
              </p>
            </div>

            <div className="comparison-table-wrapper">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th style={{ width: '22%' }}>比較項目</th>
                    <th style={{ width: '26%' }}>従来のWordPress（放置）</th>
                    <th style={{ width: '26%' }}>Wix / Jimdo（有料版）</th>
                    <th className="highlight-col" style={{ width: '26%' }}>H2worksの静的Web</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold">セキュリティ・改ざんリスク</td>
                    <td data-label="従来のWordPress（放置）" className="fw-semibold" style={{ color: '#c2410c' }}>
                      極めて危険
                      <span className="compare-sub">古いプラグイン等から侵入されやすい</span>
                    </td>
                    <td data-label="Wix / Jimdo（有料版）">
                      普通
                      <span className="compare-sub">運営元任せだが乗っ取りリスクは低め</span>
                    </td>
                    <td data-label="H2worksの静的Web" className="highlight-col">
                      <span style={{ color: '#1d4ed8' }}>攻撃場所がないため安全</span>
                      <span className="compare-sub">ログイン画面やDBがネット上に存在しない</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="fw-bold">毎月の固定費（維持費）</td>
                    <td data-label="従来のWordPress（放置）">
                      レンタルサーバー代
                      <span className="compare-sub">月1,000円〜2,000円 ＋ 保守費用</span>
                    </td>
                    <td data-label="Wix / Jimdo（有料版）" className="fw-semibold" style={{ color: '#c2410c' }}>
                      月額サブスクが高い
                      <span className="compare-sub">月2,000〜4,000円（年間2〜5万円）</span>
                    </td>
                    <td data-label="H2worksの静的Web" className="highlight-col">
                      <span style={{ color: '#1d4ed8' }}>月額0円 または 月500円</span>
                      <span className="compare-sub">サーバーレス配信のため固定費が激減</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="fw-bold">スマホでの表示スピード</td>
                    <td data-label="従来のWordPress（放置）">
                      普通〜重い
                      <span className="compare-sub">プラグイン多数でモッサリしがち</span>
                    </td>
                    <td data-label="Wix / Jimdo（有料版）" className="fw-semibold" style={{ color: '#c2410c' }}>
                      重くなりやすい
                      <span className="compare-sub">ノーコード特有の余分な読込で遅い</span>
                    </td>
                    <td data-label="H2worksの静的Web" className="highlight-col">
                      <span style={{ color: '#1d4ed8' }}>一瞬でパッと開く</span>
                      <span className="compare-sub">ただのHTMLだから最高クラスの速さ</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="fw-bold">壊れるリスク・メンテ手間</td>
                    <td data-label="従来のWordPress（放置）" className="fw-semibold" style={{ color: '#c2410c' }}>
                      更新で壊れる恐怖
                      <span className="compare-sub">アップデートで画面が崩れるリスク</span>
                    </td>
                    <td data-label="Wix / Jimdo（有料版）">
                      仕様変更に左右される
                      <span className="compare-sub">勝手な値上げやUI変更への対応</span>
                    </td>
                    <td data-label="H2worksの静的Web" className="highlight-col">
                      <span style={{ color: '#1d4ed8' }}>壊れる概念がない</span>
                      <span className="compare-sub">完全放置でOK。アップデート作業不要</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="fw-bold">デザイン・機能の自由度</td>
                    <td data-label="従来のWordPress（放置）">高いが崩れやすい</td>
                    <td data-label="Wix / Jimdo（有料版）">制限が多い（枠から外せない）</td>
                    <td data-label="H2worksの静的Web" className="highlight-col">
                      <span style={{ color: '#1d4ed8' }}>自由自在（エンジニア直設計）</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FEATURES SECTION                                             */}
        {/* ============================================================ */}
        <section className="section-padding features-section" id="features">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">H2worksが選ばれる4つの強み</h2>
              <p className="section-subtitle">
                「安全・速い・安い」をすべて同時に成立させられる理由があります。
              </p>
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-6 col-lg-3">
                <div className="feature-card">
                  <h3 className="feature-title">攻撃する場所がない究極の安全性</h3>
                  <p className="feature-desc">
                    WordPressのように侵入できる裏口（管理画面やDB）がネット上に存在しません。ハッカーから狙われる余地がないため、放置していても改ざんや乗っ取りのリスクはゼロです。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <div className="feature-card">
                  <h3 className="feature-title">毎月の固定費・維持費を激減</h3>
                  <p className="feature-desc">
                    世界最先端のサーバーレス配信（Cloudflare等）を利用するため、サーバー代は実質0円。WixやJimdoに払い続けていた毎月のサブスク代を今すぐ浮かせられます。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <div className="feature-card">
                  <h3 className="feature-title">ただのHTMLだから一瞬でパッと開く</h3>
                  <p className="feature-desc">
                    WordPressやノーコードのようにアクセス時にサーバー側で重い計算を行いません。完成済みのHTMLを即座に返すだけなので、スマホでも待たされずに瞬時に画面が表示されます。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg-3">
                <div className="feature-card">
                  <h3 className="feature-title">既存サイトそのまま移行 ＆ 無料デモ作成</h3>
                  <p className="feature-desc">
                    「今の文章・写真を活かして移行できる？」「どれくらい速くなる？」とご不安な方へ。ご契約前に既存サイトの無料デモを作成し、実際の表示速度やデザインをご確認いただけます。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* PRICING PLANS SECTION                                        */}
        {/* ============================================================ */}
        <section className="section-padding pricing-section" id="pricing">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">明朗会計な料金プラン（初期費用と運用費）</h2>
              <p className="section-subtitle">
                初期費用と月々のランニングコストを完全に分離し、不要な費用が一切発生しない透明な料金体系をとっています。
              </p>
            </div>

            {/* 1. 初期費用 */}
            <div className="mb-5">
              <h3 className="fs-4 fw-bold mb-4 text-dark">初期費用（制作・お引越し費用）</h3>

              <div className="row g-4 align-items-stretch">
                <div className="col-12 col-lg-6">
                  <div className="main-initial-card">
                    <div className="plan-name">基本プラン：既存サイトの静的化</div>
                    <div className="plan-summary">
                      現在のWordPressやWix、Jimdoなどの既存デザインをベースに、同じ内容・構成で安全な静的HTMLへお引越しします。
                    </div>
                    <div className="plan-price-wrapper">
                      <div className="plan-price">
                        ¥50,000<span className="tax-note">（税抜 / 買い切り）</span>
                      </div>
                      <div className="plan-period">納期目安: 約1〜2週間</div>
                    </div>
                    <ul className="plan-features">
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-lg" viewBox="0 0 16 16">
                          <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
                        </svg>
                        <span>既存デザインをベースに同じ内容・構成で静的HTMLへ移行</span>
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-lg" viewBox="0 0 16 16">
                          <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
                        </svg>
                        <span>攻撃対象（裏口）をなくし、改ざん・乗っ取りリスクをゼロに</span>
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-lg" viewBox="0 0 16 16">
                          <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
                        </svg>
                        <span>お問い合わせ方法は<strong>「メールアドレスを公開する形」</strong>（mailtoリンクやアドレス記載）</span>
                      </li>
                      <li>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check-lg" viewBox="0 0 16 16">
                          <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022Z"/>
                        </svg>
                        <span>既存の独自ドメイン引き継ぎ・DNS設定サポート込み</span>
                      </li>
                    </ul>
                    <div className="plan-disclaimer">
                      ※まったく同じデザインを100%保証するものではありません（崩れやすい古いコードや過剰なアニメーションを整理し、最新ブラウザやスマホに最適化して再現します）。
                    </div>
                    <a href="#contact" className="studio-btn studio-btn-primary w-100">
                      この基本プランで相談する（5万円）
                    </a>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div className="d-flex flex-column gap-3">
                    <div className="option-card">
                      <div className="option-header">
                        <span className="option-tag">オプション</span>
                        <div className="option-price">＋¥100,000<span className="tax-note">（税抜）</span></div>
                      </div>
                      <div className="option-title">オリジナルデザイン刷新</div>
                      <div className="option-desc">
                        「古いサイトの見た目も一新して、今風の洗練されたコーポレートデザインにしたい」という方向け。型にはまらない完全オリジナルのモダンなデザインを設計・実装します。
                      </div>
                      <div className="option-note">
                        スマホ・タブレットでの見やすさやタイポグラフィ、信頼感を高めるレイアウトに全面刷新します。
                      </div>
                    </div>

                    <div className="option-card">
                      <div className="option-header">
                        <span className="option-tag">オプション</span>
                        <div className="option-price">＋¥50,000<span className="tax-note">（税抜）</span></div>
                      </div>
                      <div className="option-title">Web問い合わせフォーム設定</div>
                      <div className="option-desc">
                        メールアドレス公開ではなく、Webサイト上のフォームから直接送信できるように設定します。APIで安全に受け取り、ご指定のメールアドレスへ即座に自動転送する形式です。
                      </div>
                      <div className="option-note text-primary fw-semibold">
                        ※安全なAPI経由での転送・スパム防止インフラ費用として、別途 <strong>＋500円 / 月（税抜）</strong> がかかります。
                      </div>
                    </div>

                    <div className="option-card">
                      <div className="option-header">
                        <span className="option-tag">オプション</span>
                        <div className="option-price">＋¥200,000〜<span className="tax-note">（税抜）</span></div>
                      </div>
                      <div className="option-title">お知らせ・News定期更新（ヘッドレスCMS連携）</div>
                      <div className="option-desc">
                        お知らせやNewsなどの定期更新記事をご自身で手軽に投稿できる仕組みを構築します。完全静的配信（フルSSG）を前提とし、安全な専用管理画面（microCMS等）からPC・スマホで直感的に記事を公開できます。
                      </div>
                      <div className="option-note">
                        ※フルSSG環境で安全・高速に動作させるため、記事検索機能（デプロイ時の静的JSONインデックス生成とブラウザ即時検索）やカテゴリ絞り込み機能の有無によって金額が変動します（要お見積り）。
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. ランニングコスト */}
            <div className="pt-4">
              <h3 className="fs-4 fw-bold mb-4 text-dark">ランニングコスト（月々の維持・運用費）</h3>

              <div className="row g-4 align-items-stretch">
                <div className="col-12 col-md-6">
                  <div className="running-card">
                    <div className="running-title">プランA：完全無料・月額0円プラン</div>
                    <div className="running-price-wrap">
                      <div className="running-price">
                        ¥0<span className="tax-note"> / 月</span>
                      </div>
                    </div>
                    <p className="running-desc">
                      「基本は放置でOK。固定費を一切かけたくない」という事業者様向け。
                      サーバーレス配信のため毎月のサーバー代はかかりません。サイトの文言や画像修正が必要になった場合のみ、<strong>都度お見積もり（数千円〜の単発対応）</strong>にて承ります。
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div className="running-card highlight-running">
                    <div className="running-title">プランB：安心ライト保守プラン（おすすめ）</div>
                    <div className="running-price-wrap">
                      <div className="running-price text-success">
                        ¥500<span className="tax-note text-dark"> / 月（税抜）</span>
                      </div>
                    </div>
                    <p className="running-desc">
                      「たまに文章や写真を直したいけれど、都度見積もりを取るのは面倒」という事業者様向け。
                      既存固定ページの<strong>営業時間の変更、定休日の変更、写真の差し替え、料金表の数字変更などの軽微な修正にいつでも迅速に対応</strong>いたします。
                      <span className="d-block mt-2 small text-muted">※定期的・頻繁なお知らせやブログ記事の新規投稿・更新は対象外となります（お知らせの定期更新には「ヘッドレスCMS連携オプション」をご利用ください）。</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pricing-notes">
              <div className="fw-bold text-dark mb-1">【料金および運用に関する注意事項】</div>
              <div>• 既存サイトのページ数が10ページを超える大規模サイトの場合は、事前診断の上で追加のお見積りをご案内する場合がございます。</div>
              <div>• 「Web問い合わせフォーム」をご利用の場合は、上記の運用プラン（月額0円または月額500円）に加えて、API転送費用として月額500円（税抜）が発生します。</div>
              <div>• 「お知らせ・News定期更新オプション（20万円〜）」は完全静的配信（フルSSG）を前提としており、キーワード検索やカテゴリ絞り込み機能の有無（デプロイ時の静的JSONインデックス自動生成とクライアント検索の設計・実装）により金額が変動します。</div>
              <div>• ドメイン更新料（お名前.com等へ年額1,500円〜3,000円程度実費）はご契約者様側での実費負担となります。</div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FLOW SECTION                                                 */}
        {/* ============================================================ */}
        <section className="section-padding flow-section" id="flow">
          <div className="studio-container">
            <div className="section-header">
              <h2 className="section-title">乗り換え・制作の流れ（5つのステップ）</h2>
              <p className="section-subtitle">
                現在のサイトのURLをお送りいただくだけでOK。専門知識がなくてもスムーズに進められます。
              </p>
            </div>

            <div className="row g-4">
              <div className="col-12 col-md-6 col-lg">
                <div className="flow-step-card">
                  <div className="step-header">
                    <span className="step-num">01</span>
                    <span className="step-time">初回相談（無料）</span>
                  </div>
                  <h3 className="step-title">無料サイト診断 &amp; デモ作成</h3>
                  <p className="step-desc">
                    現在のWebサイトのURLをお知らせいただくだけでOK。移管可否や削減固定費の試算に加え、ご希望の方にはご契約前に表示速度を体感できる「無料デモサイト」を作成します。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg">
                <div className="flow-step-card">
                  <div className="step-header">
                    <span className="step-num">02</span>
                    <span className="step-time">約2〜3日</span>
                  </div>
                  <h3 className="step-title">お見積り・ご提案</h3>
                  <p className="step-desc">
                    既存コンテンツの引き継ぎ方法、オプションの要否（デザイン刷新やフォーム設置、お知らせCMS）、明細を明記したお見積書をご提示します。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg">
                <div className="flow-step-card">
                  <div className="step-header">
                    <span className="step-num">03</span>
                    <span className="step-time">約1〜2週間</span>
                  </div>
                  <h3 className="step-title">静的化・テスト構築</h3>
                  <p className="step-desc">
                    最新のNext.jsを用いて静的HTMLサイトを構築します。テスト用URLにて、実際の軽さやスマホ表示をご確認いただけます。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg">
                <div className="flow-step-card">
                  <div className="step-header">
                    <span className="step-num">04</span>
                    <span className="step-time">約数日</span>
                  </div>
                  <h3 className="step-title">最終チェック・調整</h3>
                  <p className="step-desc">
                    文章やリンク、メール連絡先の動作をお客様と一緒に確認し、必要に応じて微調整を行います。
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6 col-lg">
                <div className="flow-step-card">
                  <div className="step-header">
                    <span className="step-num">05</span>
                    <span className="step-time">納品後も安心</span>
                  </div>
                  <h3 className="step-title">サーバー切り替え・完了</h3>
                  <p className="step-desc">
                    既存ドメインの向き先を安全なサーバーレス配信へ切り替えて完了。古いサーバーやWixを解約できるようになります。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FAQ SECTION                                                  */}
        {/* ============================================================ */}
        <section className="section-padding faq-section" id="faq">
          <div className="studio-container">
            <div className="faq-head">
              <h2 className="section-title">よくあるご質問</h2>
              <p className="section-subtitle">
                WordPressやWixからの乗り換え前によくいただく疑問にお答えします。
              </p>
            </div>

            <div className="faq-list">
              <details className="faq-item" open>
                <summary className="faq-trigger">
                  <span>契約前に、実際の表示スピードやデザインを確認することはできますか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  はい、可能です。現在のWebサイトのURLをお送りいただければ、静的化した無料デモサイトを作成してご案内いたします。実際の表示速度やスマートフォンでの見え方に十分ご納得いただいた上でご契約いただけますので、まずはお気軽にご相談ください。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>基本プラン（5万円）の「メールアドレスを公開する形」とはどういう意味ですか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  Webサイト上の入力フォーム（名前・メアド・本文の入力欄）を置かず、「お問い合わせはこちら：info@example.com」のようにリンクやアドレスを記載して、お客様のお使いのメールソフトが直接立ち上がる形式です。Webフォームを設置したい場合は、オプション（＋5万円、月額500円）でAPI転送フォームを追加できます。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>「まったく同じデザインを保証するものではない」とはどういうことですか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  何年も前のWordPressやWixには、スマホで崩れやすい古いコードや過剰なアニメーションが含まれていることが多いため、それらを整理して最新のブラウザやスマートフォンで綺麗に表示されるように最適化して移行します。文章や画像、全体の構成はそのまま引き継ぎますのでご安心ください。見た目を完全に刷新したい場合は「オリジナルデザイン（＋10万円）」がおすすめです。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>月額0円プランの場合、本当に維持費は一切かからないのですか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  はい、弊社への月額お支払いは0円です。Cloudflare Pagesなどの最新のサーバーレスインフラを利用するため、一般的な規模の企業・店舗サイトであればサーバー代も実質無料です。文言や写真の変更が必要になった時だけ、都度お見積もり（数千円〜）で修正を承ります。定期的に直したい場合は月額500円の保守プランがお得です。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>WixやJimdo、WordPressで使っている独自ドメインはそのまま引き継げますか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  はい、全く同じドメイン（例: example.com）をそのまま引き継ぐことができます。お名前.comなどのドメイン管理画面の設定を切り替えるだけなので、名刺やパンフレットのURLを変更する必要はありません。切り替え設定も丁寧にサポートします。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>月額500円プランではどのような修正を依頼できますか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  「営業時間の変更」「定休日の変更」「写真の差し替え」「料金表の数字変更」など、既存固定ページの簡単な文言や画像の修正にいつでも対応いたします。大幅なページ追加やシステム改修、定期的・頻繁なお知らせやブログ記事の新規投稿代行などは対象外となります。
                </div>
              </details>

              <details className="faq-item">
                <summary className="faq-trigger">
                  <span>お知らせやNewsを自分で定期更新したい場合はどうすればいいですか？</span>
                  <span className="faq-icon" aria-hidden="true">+</span>
                </summary>
                <div className="faq-answer-wrap">
                  オプションの「お知らせ・News定期更新（ヘッドレスCMS連携：＋20万円〜）」をご利用いただくことで、安全な専用管理画面からいつでもスマホやPCで手軽にお知らせ記事を投稿・更新できるようになります。当サービスでは完全静的配信（フルSSG）を前提としており、記事内のキーワード検索やカテゴリ絞り込み機能の有無（デプロイ時に静的JSONインデックスを生成してブラウザ側で即時検索する仕組み）によってお見積りが変動します。
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* CONTACT SECTION                                              */}
        {/* ============================================================ */}
        <section className="section-padding contact-section" id="contact">
          <div className="studio-container">
            <div className="contact-split">
              <div className="contact-aside">
                <h2 className="section-title">
                  現状サイトの無料診断・
                  <br />
                  無料デモ作成のご相談
                </h2>
                <p className="section-subtitle">
                  「うちのWordPressを静的化できる？」「実際の表示スピードを見てみたい」など、URLを添えてお気軽にご相談ください。
                </p>

                <div className="contact-points">
                  <div className="contact-point-item">
                    <div className="point-title">通常24時間以内にエンジニアが直接返信</div>
                    <p>
                      現行サイトの移行可否、削減できる月額固定費の目安、必要なオプション構成を丁寧にお答えします。
                    </p>
                  </div>
                  <div className="contact-point-item">
                    <div className="point-title">ご契約前の無料デモ作成に対応</div>
                    <p>
                      実際の表示速度やスマートフォンでの見え方を事前にご確認いただいた上でご検討いただけます。
                    </p>
                  </div>
                  <div className="contact-point-item">
                    <div className="point-title">法人手続き・直接メール相談</div>
                    <p>
                      秘密保持契約（NDA）や請求書払いにも対応しています。直接のご連絡は info@h2works.xyz までお送りください。
                    </p>
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <WebServiceContactForm />
              </div>
            </div>
          </div>
        </section>
      </div>
    </CorporateLayout>
  );
}
