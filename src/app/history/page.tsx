'use client';

import { FileText, Clock } from 'lucide-react';

export default function HistoryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-8 py-5 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div>
          <h1 className="text-white/85 font-medium">히스토리</h1>
          <p className="text-xs text-white/30 mt-0.5">생성된 제안서 목록</p>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-8 py-20 text-center">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Clock size={20} style={{ color: 'rgba(255,255,255,0.25)' }} />
        </div>
        <p className="text-white/30 text-sm">아직 생성된 제안서가 없습니다</p>
        <p className="text-white/20 text-xs mt-1">Supabase 연동 후 히스토리가 표시됩니다</p>
      </div>
    </div>
  );
}
