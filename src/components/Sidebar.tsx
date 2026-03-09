'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Settings, History, Home } from 'lucide-react';

const navItems = [
  { href: '/', icon: Home, label: '홈' },
  { href: '/generate', icon: FileText, label: '제안서 생성' },
  { href: '/history', icon: History, label: '히스토리' },
  { href: '/settings', icon: Settings, label: '설정' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-16 flex flex-col items-center py-6 gap-2 z-50"
      style={{
        background: 'rgba(255,255,255,0.03)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* 로고 */}
      <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
        style={{ background: 'rgba(255,255,255,0.9)' }}
      >
        <span className="text-black font-bold text-sm">P</span>
      </div>

      {/* 네비게이션 */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href}
              title={label}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative"
              style={{
                background: active ? 'rgba(255,255,255,0.1)' : 'transparent',
                border: active ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
              }}
            >
              <Icon size={18}
                style={{ color: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)' }}
                className="group-hover:!text-white/70 transition-colors"
              />
              {/* 툴팁 */}
              <span className="absolute left-14 bg-[#1a1a1a] border border-white/10 text-white/80 text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
