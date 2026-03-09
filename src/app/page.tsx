'use client';

import Link from 'next/link';
import { ArrowRight, FileText, Zap, Settings } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'URL → 제안서',
    desc: '클라이언트 URL을 입력하면 AI가 맞춤 제안서를 자동 생성합니다.',
  },
  {
    icon: Settings,
    title: '프롬프트 커스터마이징',
    desc: '기본 프롬프트를 수정하여 나만의 제안서 스타일을 설정합니다.',
  },
  {
    icon: Zap,
    title: 'AI 기반 분석',
    desc: 'Claude Opus 4.6 모델이 웹사이트를 분석하고 최적의 제안서를 작성합니다.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <header className="flex items-center justify-between px-8 py-5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div>
          <span className="text-white/90 font-medium tracking-wide">Proposal AI</span>
          <span className="ml-2 text-xs text-white/30 font-mono">v0.1</span>
        </div>
        <Link href="/generate"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:opacity-90"
          style={{
            background: 'rgba(255,255,255,0.9)',
            color: '#0f0f0f',
          }}
        >
          시작하기
          <ArrowRight size={14} />
        </Link>
      </header>

      {/* 히어로 섹션 */}
      <section className="flex-1 flex flex-col items-center justify-center px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs text-white/40"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
          Claude Opus 4.6 powered
        </div>

        <h1 className="text-5xl font-semibold tracking-tight text-white/90 mb-4 max-w-xl leading-tight">
          URL 하나로<br />
          <span className="text-white/40">완성되는 제안서</span>
        </h1>

        <p className="text-white/35 text-base max-w-md mb-10 leading-relaxed">
          클라이언트 웹사이트 URL을 입력하면 AI가 비즈니스를 분석하고
          전문적인 제안서를 자동으로 생성합니다.
        </p>

        <Link href="/generate"
          className="flex items-center gap-2.5 px-6 py-3 rounded-2xl font-medium text-sm transition-all duration-200 hover:scale-105"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(12px)',
          }}
        >
          제안서 생성하기
          <ArrowRight size={15} />
        </Link>
      </section>

      {/* 기능 카드 */}
      <section className="px-8 pb-16">
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title}
              className="p-5 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(255,255,255,0.07)' }}
              >
                <Icon size={15} style={{ color: 'rgba(255,255,255,0.6)' }} />
              </div>
              <h3 className="text-sm font-medium text-white/75 mb-1.5">{title}</h3>
              <p className="text-xs text-white/35 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
