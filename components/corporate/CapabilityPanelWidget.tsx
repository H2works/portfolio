'use client';

import { useState } from 'react';

type CapabilityId = 'dx-ai' | 'web-eng' | 'automation';

interface CapabilityData {
  id: CapabilityId;
  tabLabel: string;
  headline: string;
  targetLabel: string;
  deliverableLabel: string;
  targetValue: string;
  deliverableValue: string;
  summary: string;
}

const CAPABILITIES: CapabilityData[] = [
  {
    id: 'dx-ai',
    tabLabel: 'DX・AI活用',
    headline: '業務整理から生成AIの実務定着まで伴走',
    targetLabel: '主な支援対象',
    deliverableLabel: '支援アプローチ',
    targetValue: '業務効率化・社内活用',
    deliverableValue: '要件整理＋プロト実装',
    summary:
      '生成AI（ChatGPT / Claude / Gemini等）の導入支援、プロンプト・業務フロー標準化、社内ドキュメント活用や既存業務とのAPI連携まで、現場で実際に使われる仕組みを構築します。',
  },
  {
    id: 'web-eng',
    tabLabel: 'Web設計・開発',
    headline: '高速・堅牢な企業サイトとCMS基盤を構築',
    targetLabel: '主要技術スタック',
    deliverableLabel: '設計基準',
    targetValue: 'Next.js / TypeScript',
    deliverableValue: '高速表示・SEO標準',
    summary:
      'コーポレートサイトの新規制作・刷新から、microCMS等を用いたHeadless CMS連携まで対応。表示速度とセキュリティを両立した長期運用しやすいWeb基盤を提供します。',
  },
  {
    id: 'automation',
    tabLabel: '自動化・静的化',
    headline: 'API連携と静的配信で運用負荷を最小化',
    targetLabel: '対応領域',
    deliverableLabel: '維持コスト設計',
    targetValue: 'CI/CD・静的移行',
    deliverableValue: '固定費・保守手間圧縮',
    summary:
      '定型データ収集や配信の自動化パイプライン構築、さらに放置WordPressやノーコードサイトの安全な静的HTML移行（専用LPあり）まで、維持費と運用負担を減らす設計を行います。',
  },
];

export default function CapabilityPanelWidget() {
  const [selected, setSelected] = useState<CapabilityId>('dx-ai');
  const active = CAPABILITIES.find((c) => c.id === selected) || CAPABILITIES[0];

  return (
    <div className="corp-ui-panel" data-ui="true" aria-label="H2works 支援領域サマリー">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#ffffff' }}>
          H2works 支援領域
        </span>
        <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
          領域を選択して確認
        </span>
      </div>

      <div className="corp-ui-tabs" role="tablist" aria-label="支援領域の切り替え">
        {CAPABILITIES.map((cap) => (
          <button
            key={cap.id}
            type="button"
            role="tab"
            aria-selected={selected === cap.id}
            className={`corp-ui-tab ${selected === cap.id ? 'is-active' : ''}`}
            onClick={() => setSelected(cap.id)}
          >
            {cap.tabLabel}
          </button>
        ))}
      </div>

      <div className="corp-ui-note mb-3" style={{ backgroundColor: '#16223a' }}>
        <div style={{ fontWeight: 700, color: '#ffffff', marginBottom: '0.35rem' }}>
          {active.headline}
        </div>
        <div style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.65 }}>
          {active.summary}
        </div>
      </div>

      <div className="corp-ui-stat-grid mb-0">
        <div className="corp-ui-stat">
          <div className="corp-ui-stat-label">{active.targetLabel}</div>
          <div className="corp-ui-stat-val is-accent">{active.targetValue}</div>
        </div>
        <div className="corp-ui-stat">
          <div className="corp-ui-stat-label">{active.deliverableLabel}</div>
          <div className="corp-ui-stat-val">{active.deliverableValue}</div>
        </div>
      </div>
    </div>
  );
}
