'use client';

import { useState } from 'react';

type CapabilityId = 'dx-ai' | 'web-eng' | 'static-ops';

interface CapabilityItem {
  id: CapabilityId;
  title: string;
  summary: string;
  meta: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'dx-ai',
    title: 'DX推進・生成AI活用支援',
    summary:
      '業務フローの棚卸しから、ChatGPT・Claude・Gemini等の実務定着、社内情報検索や定型処理のAPI自動化までを要件定義とプロトタイプ実装の両輪で伴走します。',
    meta: '対応領域：業務診断 / 生成AIワークフロー設計 / API・CI自動化',
  },
  {
    id: 'web-eng',
    title: 'コーポレートWeb制作・CMS構築',
    summary:
      'Next.jsとTypeScriptを軸に、表示速度・検索構造・保守性を備えた企業サイトやHeadless CMS（microCMS等）連携を構築します。',
    meta: '技術基盤：Next.js / TypeScript / microCMS / Cloudflare Pages',
  },
  {
    id: 'static-ops',
    title: '既存サイト静的化・保守コスト見直し',
    summary:
      '更新が止まったWordPressや月額費用の高いノーコードサイトを、ログイン画面やデータベースを持たない安全な静的HTMLへ移行します。',
    meta: '専門サービス：初期50,000円から・月額0円または500円（専用LPにて詳細公開）',
  },
];

export default function CapabilityPanelWidget() {
  const [activeId, setActiveId] = useState<CapabilityId>('dx-ai');

  return (
    <div className="studio-cap-index" aria-label="H2works 支援領域">
      {CAPABILITIES.map((item) => {
        const isOpen = activeId === item.id;
        return (
          <div
            key={item.id}
            className={`studio-cap-item ${isOpen ? 'is-active' : ''}`}
          >
            <button
              type="button"
              className="studio-cap-trigger"
              aria-expanded={isOpen}
              onClick={() => setActiveId(item.id)}
            >
              <span className="studio-cap-title">{item.title}</span>
              <span className="studio-cap-state">{isOpen ? '選択中' : '詳しく'}</span>
            </button>
            <div className="studio-cap-panel">
              <div className="studio-cap-panel-inner">
                <div className="studio-cap-body">
                  <p className="mb-0">{item.summary}</p>
                  <div className="studio-cap-meta">{item.meta}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
