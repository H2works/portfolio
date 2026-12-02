'use client';

import { useState } from 'react';
import submitContact from '@/fetch/submitContact';

export default function CorporateContactForm() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [category, setCategory] = useState('DX推進・業務自動化のご相談');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('お名前をご入力ください。');
      return;
    }
    if (!email.trim()) {
      setErrorMessage('メールアドレスをご入力ください。');
      return;
    }
    if (!message.trim()) {
      setErrorMessage('お問い合わせ内容をご入力ください。');
      return;
    }
    if (!agreed) {
      setErrorMessage('個人情報の取り扱いにご同意ください。');
      return;
    }

    setIsLoading(true);
    try {
      const payloadMessage = [
        `【ご相談種別】\n${category}`,
        `【貴社名・屋号】\n${company.trim() || '（無記入）'}`,
        `【対象サイトURL】\n${siteUrl.trim() || '（無記入 / なし）'}`,
        `【ご相談内容】\n${message.trim()}`,
      ].join('\n\n');

      await submitContact({
        name: name.trim(),
        email: email.trim(),
        message: payloadMessage,
      });

      setSuccessMessage('お問い合わせありがとうございます。内容を確認の上、通常24時間以内に担当よりご返信いたします。');
      setName('');
      setCompany('');
      setEmail('');
      setSiteUrl('');
      setMessage('');
      setAgreed(false);
    } catch (error) {
      console.error('Corporate contact form error:', error);
      setErrorMessage('送信に失敗しました。時間をおいて再度お試しいただくか、info@h2works.xyz まで直接ご連絡ください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {successMessage && (
        <div className="alert alert-success mb-4 p-3" role="alert">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-danger mb-4 p-3" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label htmlFor="corpName" className="form-label fw-bold small text-dark">
            お名前 <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            id="corpName"
            className="form-control"
            placeholder="山田 太郎"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="corpCompany" className="form-label fw-bold small text-dark">
            貴社名・屋号 <span className="text-secondary fw-normal">（任意）</span>
          </label>
          <input
            type="text"
            id="corpCompany"
            className="form-control"
            placeholder="株式会社サンプル"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="corpEmail" className="form-label fw-bold small text-dark">
            メールアドレス <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            id="corpEmail"
            className="form-control"
            placeholder="name@company.co.jp"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="corpSiteUrl" className="form-label fw-bold small text-dark">
            現在のWebサイトURL <span className="text-secondary fw-normal">（任意）</span>
          </label>
          <input
            type="url"
            id="corpSiteUrl"
            className="form-control"
            placeholder="https://example.co.jp"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="col-12">
          <label htmlFor="corpCategory" className="form-label fw-bold small text-dark">
            ご相談項目
          </label>
          <select
            id="corpCategory"
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={isLoading}
          >
            <option value="DX推進・業務自動化のご相談">DX推進・業務自動化のご相談</option>
            <option value="生成AI活用コンサルティング・社内導入支援">生成AI活用コンサルティング・社内導入支援</option>
            <option value="コーポレートサイト制作・Headless CMS導入">コーポレートサイト制作・Headless CMS導入</option>
            <option value="Webサイト静的化・保守コスト見直し">Webサイト静的化・保守コスト見直し（/web）</option>
            <option value="その他のお問い合わせ">その他のお問い合わせ</option>
          </select>
        </div>

        <div className="col-12">
          <label htmlFor="corpMessage" className="form-label fw-bold small text-dark">
            お問い合わせ内容 <span className="text-danger">*</span>
          </label>
          <textarea
            id="corpMessage"
            className="form-control"
            rows={5}
            placeholder="現状の課題やご希望の納期、ご予算感などをお知らせください。"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isLoading}
            required
          />
        </div>

        <div className="col-12 pt-1">
          <div className="form-check">
            <input
              type="checkbox"
              id="corpAgreed"
              className="form-check-input"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              disabled={isLoading}
            />
            <label htmlFor="corpAgreed" className="form-check-label small text-secondary">
              お問い合わせへの回答および必要なご連絡のために、入力内容を取り扱うことに同意します。
            </label>
          </div>
        </div>

        <div className="col-12 pt-2">
          <button
            type="submit"
            className="corp-btn corp-btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? '送信しています...' : 'この内容で相談する'}
          </button>
        </div>
      </div>
    </form>
  );
}
