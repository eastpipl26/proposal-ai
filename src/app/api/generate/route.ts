import { NextRequest, NextResponse } from 'next/server';

const DEFAULT_PROMPTS: Record<string, string> = {
  web_dev: `당신은 전문 웹 개발 에이전시의 영업 담당자입니다.
주어진 클라이언트 웹사이트를 분석하고 웹 개발 제안서를 작성해주세요.

제안서는 다음 구조로 작성하세요:
1. 클라이언트 비즈니스 이해 (현재 웹사이트 분석)
2. 개선 방향 및 솔루션 제안
3. 개발 범위 (기능 목록)
4. 프로젝트 일정 (단계별)
5. 왜 우리를 선택해야 하는가

전문적이고 설득력 있게 작성하세요. 한국어로 작성합니다.`,

  design: `당신은 전문 디자인 에이전시의 제안서 작성 전문가입니다.
주어진 클라이언트 웹사이트를 분석하고 디자인 리뉴얼 제안서를 작성해주세요.

제안서는 다음 구조로 작성하세요:
1. 현재 브랜드/디자인 분석
2. 디자인 방향성 제안
3. 작업 범위 (UI/UX, 브랜딩 등)
4. 포트폴리오 및 레퍼런스
5. 프로젝트 일정

전문적이고 크리에이티브하게 작성하세요. 한국어로 작성합니다.`,

  marketing: `당신은 디지털 마케팅 전문 에이전시의 제안서 작성자입니다.
주어진 클라이언트 웹사이트를 분석하고 마케팅 전략 제안서를 작성해주세요.

제안서는 다음 구조로 작성하세요:
1. 현재 온라인 마케팅 현황 분석
2. 목표 고객 및 시장 분석
3. 마케팅 전략 제안 (SEO, SNS, 광고 등)
4. 기대 성과 및 KPI
5. 캠페인 일정

데이터 기반으로 설득력 있게 작성하세요. 한국어로 작성합니다.`,

  consulting: `당신은 비즈니스 컨설팅 전문가입니다.
주어진 클라이언트 웹사이트를 분석하고 비즈니스 컨설팅 제안서를 작성해주세요.

제안서는 다음 구조로 작성하세요:
1. 현재 비즈니스 현황 진단
2. 핵심 문제점 및 기회 요인
3. 컨설팅 솔루션 제안
4. 기대 효과 및 ROI
5. 컨설팅 진행 방식 및 일정

전략적이고 통찰력 있게 작성하세요. 한국어로 작성합니다.`,

  custom: `주어진 클라이언트 웹사이트를 분석하고 제안서를 작성해주세요. 한국어로 작성합니다.`,
};

export async function POST(req: NextRequest) {
  try {
    const { url, proposalType, customPrompt } = await req.json();

    if (!url) {
      return NextResponse.json({ error: 'URL이 필요합니다.' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API 키가 설정되지 않았습니다.' }, { status: 500 });
    }

    const systemPrompt = customPrompt?.trim()
      ? `${DEFAULT_PROMPTS[proposalType] || DEFAULT_PROMPTS.custom}\n\n추가 지시사항:\n${customPrompt}`
      : DEFAULT_PROMPTS[proposalType] || DEFAULT_PROMPTS.custom;

    const userMessage = `다음 URL의 웹사이트를 분석하고 제안서를 작성해주세요:\n\nURL: ${url}`;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
        'X-Title': 'Proposal AI',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-opus-4-5',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || 'AI 요청 실패');
    }

    const data = await response.json();
    const proposal = data.choices?.[0]?.message?.content;

    if (!proposal) {
      throw new Error('제안서 생성에 실패했습니다.');
    }

    return NextResponse.json({ proposal });
  } catch (err) {
    const message = err instanceof Error ? err.message : '서버 오류';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
