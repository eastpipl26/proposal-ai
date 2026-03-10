'use client';

import { useEffect, useState } from 'react';
import { supabase, Proposal } from '@/lib/supabase';
import { Clock, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const TYPE_LABELS: Record<string, string> = {
  web_dev: '웹 개발',
  design: '디자인',
  marketing: '마케팅',
  consulting: '컨설팅',
  custom: '커스텀',
};

export default function HistoryPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('proposals')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      setProposals(data || []);
      setLoading(false);
    };
    fetch();
  }, []);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-8 py-5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div>
          <h1 className="text-white/85 font-medium">히스토리</h1>
          <p className="text-xs text-white/30 mt-0.5">생성된 제안서 목록</p>
        </div>
        {!loading && proposals.length > 0 && (
          <span className="text-xs text-white/25">{proposals.length}개</span>
        )}
      </header>

      <div className="flex-1 px-8 py-8 max-w-4xl mx-auto w-full">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-5 h-5 rounded-full border border-white/20 border-t-white/60 animate-spin" />
          </div>
        ) : proposals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <Clock size={20} style={{ color: 'rgba(255,255,255,0.25)' }} />
            </div>
            <p className="text-white/30 text-sm">아직 생성된 제안서가 없습니다</p>
          </div>
        ) : (
          <div className="space-y-3">
            {proposals.map((p) => (
              <div key={p.id} className="rounded-2xl overflow-hidden"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {/* 헤더 */}
                <button
                  onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="px-2 py-0.5 rounded-lg text-xs flex-shrink-0"
                      style={{
                        background: 'rgba(255,255,255,0.07)',
                        color: 'rgba(255,255,255,0.5)',
                      }}
                    >
                      {TYPE_LABELS[p.type] || p.type}
                    </span>
                    <span className="text-sm text-white/60 truncate">{p.url}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                    <span className="text-xs text-white/25">{formatDate(p.created_at)}</span>
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-white/20 hover:text-white/50 transition-colors"
                    >
                      <ExternalLink size={13} />
                    </a>
                    {expanded === p.id
                      ? <ChevronUp size={14} className="text-white/25" />
                      : <ChevronDown size={14} className="text-white/25" />
                    }
                  </div>
                </button>

                {/* 내용 */}
                {expanded === p.id && (
                  <div className="px-5 pb-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <div className="pt-4">
                      <ReactMarkdown
                        components={{
                          h1: ({children}) => <h1 className="text-base font-semibold text-white/90 mb-2 mt-4 first:mt-0">{children}</h1>,
                          h2: ({children}) => <h2 className="text-sm font-semibold text-white/85 mb-2 mt-4">{children}</h2>,
                          h3: ({children}) => <h3 className="text-sm font-semibold text-white/75 mb-1.5 mt-3">{children}</h3>,
                          p: ({children}) => <p className="text-sm text-white/65 leading-relaxed mb-2">{children}</p>,
                          strong: ({children}) => <strong className="font-semibold text-white/80">{children}</strong>,
                          ul: ({children}) => <ul className="space-y-1 mb-2 pl-4">{children}</ul>,
                          ol: ({children}) => <ol className="space-y-1 mb-2 pl-4 list-decimal">{children}</ol>,
                          li: ({children}) => <li className="text-sm text-white/65 list-disc">{children}</li>,
                          hr: () => <hr className="my-3" style={{ borderColor: 'rgba(255,255,255,0.08)' }} />,
                        }}
                      >
                        {p.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
