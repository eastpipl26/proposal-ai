'use client';

import { useState } from 'react';
import { ArrowRight, Link2, ChevronDown, ChevronUp, Loader2, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const PROPOSAL_TYPES = [
  { value: 'web_dev', label: '웹 개발 제안서' },
  { value: 'design', label: '디자인 제안서' },
  { value: 'marketing', label: '마케팅 제안서' },
  { value: 'consulting', label: '컨설팅 제안서' },
  { value: 'custom', label: '커스텀' },
];

export default function GeneratePage() {
  const [url, setUrl] = useState('');
  const [proposalType, setProposalType] = useState('web_dev');
  const [showPrompt, setShowPrompt] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError('');
    setResult('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, proposalType, customPrompt: prompt }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || '생성 실패');
      }

      const data = await res.json();
      setResult(data.proposal);
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="flex items-center justify-between px-8 py-5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div>
          <h1 className="text-white/85 font-medium">제안서 생성</h1>
          <p className="text-xs text-white/30 mt-0.5">URL을 입력하여 AI 제안서를 생성합니다</p>
        </div>
      </header>

      <div className="flex-1 px-8 py-8 max-w-4xl mx-auto w-full">
        {/* 입력 섹션 */}
        <div className="space-y-4 mb-6">
          {/* URL 입력 */}
          <div className="p-5 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <label className="block text-xs text-white/40 mb-2 font-medium">클라이언트 URL</label>
            <div className="flex items-center gap-3">
              <Link2 size={15} className="text-white/25 flex-shrink-0" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                placeholder="https://example.com"
                className="flex-1 bg-transparent text-white/80 placeholder-white/20 text-sm outline-none"
              />
            </div>
          </div>

          {/* 제안서 유형 */}
          <div className="p-5 rounded-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <label className="block text-xs text-white/40 mb-3 font-medium">제안서 유형</label>
            <div className="flex flex-wrap gap-2">
              {PROPOSAL_TYPES.map((type) => (
                <button key={type.value}
                  onClick={() => setProposalType(type.value)}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-150"
                  style={{
                    background: proposalType === type.value
                      ? 'rgba(255,255,255,0.12)'
                      : 'rgba(255,255,255,0.04)',
                    border: proposalType === type.value
                      ? '1px solid rgba(255,255,255,0.2)'
                      : '1px solid rgba(255,255,255,0.07)',
                    color: proposalType === type.value
                      ? 'rgba(255,255,255,0.85)'
                      : 'rgba(255,255,255,0.35)',
                  }}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* 프롬프트 커스터마이징 */}
          <div className="rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <button
              onClick={() => setShowPrompt(!showPrompt)}
              className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
            >
              <span className="text-xs text-white/40 font-medium">프롬프트 커스터마이징 (선택)</span>
              {showPrompt
                ? <ChevronUp size={14} className="text-white/25" />
                : <ChevronDown size={14} className="text-white/25" />
              }
            </button>
            {showPrompt && (
              <div className="px-5 pb-5">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="추가 지시사항을 입력하세요. 비워두면 기본 프롬프트를 사용합니다.&#10;예: 가격을 포함하지 마세요. 3페이지 분량으로 작성해주세요."
                  rows={4}
                  className="w-full bg-transparent text-white/70 placeholder-white/20 text-xs outline-none resize-none leading-relaxed"
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    paddingTop: '12px',
                  }}
                />
              </div>
            )}
          </div>

          {/* 생성 버튼 */}
          <button
            onClick={handleGenerate}
            disabled={loading || !url.trim()}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-medium text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.01]"
            style={{
              background: 'rgba(255,255,255,0.9)',
              color: '#0f0f0f',
            }}
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                AI가 분석 중입니다...
              </>
            ) : (
              <>
                제안서 생성
                <ArrowRight size={15} />
              </>
            )}
          </button>

          {/* 에러 메시지 */}
          {error && (
            <div className="px-4 py-3 rounded-xl text-xs text-red-300/80"
              style={{
                background: 'rgba(255,80,80,0.06)',
                border: '1px solid rgba(255,80,80,0.15)',
              }}
            >
              {error}
            </div>
          )}
        </div>

        {/* 결과 섹션 */}
        {result && (
          <div className="animate-fade-in rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            >
              <span className="text-xs text-white/40 font-medium">생성된 제안서</span>
              <button onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs text-white/35 hover:text-white/60 transition-colors"
              >
                {copied ? <Check size={13} className="text-green-400/70" /> : <Copy size={13} />}
                {copied ? '복사됨' : '복사'}
              </button>
            </div>
            <div className="p-6 prose prose-sm max-w-none"
              style={{
                '--tw-prose-body': 'rgba(255,255,255,0.72)',
                '--tw-prose-headings': 'rgba(255,255,255,0.88)',
                '--tw-prose-bold': 'rgba(255,255,255,0.88)',
                '--tw-prose-hr': 'rgba(255,255,255,0.08)',
                '--tw-prose-bullets': 'rgba(255,255,255,0.3)',
                '--tw-prose-counters': 'rgba(255,255,255,0.4)',
                '--tw-prose-td-borders': 'rgba(255,255,255,0.1)',
                '--tw-prose-th-borders': 'rgba(255,255,255,0.15)',
              } as React.CSSProperties}
            >
              <ReactMarkdown
                components={{
                  h1: ({children}) => <h1 className="text-lg font-semibold text-white/90 mb-3 mt-5 first:mt-0">{children}</h1>,
                  h2: ({children}) => <h2 className="text-base font-semibold text-white/85 mb-2 mt-5">{children}</h2>,
                  h3: ({children}) => <h3 className="text-sm font-semibold text-white/80 mb-2 mt-4">{children}</h3>,
                  p: ({children}) => <p className="text-sm text-white/70 leading-relaxed mb-3">{children}</p>,
                  strong: ({children}) => <strong className="font-semibold text-white/85">{children}</strong>,
                  ul: ({children}) => <ul className="space-y-1 mb-3 pl-4">{children}</ul>,
                  ol: ({children}) => <ol className="space-y-1 mb-3 pl-4 list-decimal">{children}</ol>,
                  li: ({children}) => <li className="text-sm text-white/70 leading-relaxed list-disc">{children}</li>,
                  hr: () => <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />,
                  table: ({children}) => (
                    <div className="overflow-x-auto mb-4">
                      <table className="w-full text-sm border-collapse">{children}</table>
                    </div>
                  ),
                  th: ({children}) => <th className="text-left text-xs font-semibold text-white/60 px-3 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}>{children}</th>,
                  td: ({children}) => <td className="text-sm text-white/65 px-3 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{children}</td>,
                  blockquote: ({children}) => (
                    <blockquote className="pl-3 my-3 text-white/50 text-sm italic" style={{ borderLeft: '2px solid rgba(255,255,255,0.15)' }}>{children}</blockquote>
                  ),
                }}
              >
                {result}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
