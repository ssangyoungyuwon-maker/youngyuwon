import tripanPortfolio from "../assets/tripan-portfolio.pdf";
import maknaezPortfolio from "../assets/maknaez-portfolio.pdf";
import univUsTeamPresentation from "../assets/univ-us-team-final-presentation.pdf";

export const portfolio = {
  name: "서유원",
  role: "Full-Stack Developer · Backend Focus",
  githubUsername: "ssangyoungyuwon-maker",
  blogUrl: "https://wonniedev.tistory.com/",
  eyebrow: "Full-Stack Developer · Backend Focus",
  headline: ["데이터의 흐름을 이해하고,", "운영의 문제를 개선합니다."],
  introduction:
    "Java와 Spring Boot를 중심으로 개발하는 풀스택 개발자 서유원입니다. 30만 건 이상의 물질·규제 데이터를 관리했고, IT 인프라 운영 현장에서 반복 업무를 자동화했습니다.",
  about:
    "화학물질 규제 업무를 맡은 3년 동안 고객이 겪은 오류의 재현 조건을 파악하고 개발팀과 함께 해결했습니다. 데이터가 처리되는 방식을 직접 설계하고 싶어 개발자로 전환했습니다. 지금은 ServiceNow 운영 경험을 쌓으며, 개인 프로젝트 TRI:READ를 기획부터 배포와 운영까지 맡고 있습니다.",
  availability:
    "도메인을 빠르게 이해하고, 기록과 소통으로 팀의 맥락을 이어가며 오래 함께 성장하는 개발자가 되고 싶습니다.",
  location: "Seoul, Korea",
  skillGroups: [
    {
      title: "Backend",
      description: "서버 로직과 API 설계",
      featured: true,
      skills: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "REST API",
        "MyBatis",
        "JSP · Servlet",
        "WebSocket · STOMP",
      ],
    },
    {
      title: "Database & Cache",
      description: "데이터 정합성과 동시성 제어",
      skills: [
        "PostgreSQL · Flyway",
        "Oracle DB",
        "MySQL",
        "Redis · Redisson",
      ],
    },
    {
      title: "Frontend",
      description: "사용자 흐름을 완성하는 화면",
      skills: [
        "JavaScript · TypeScript",
        "Next.js · React",
        "HTML5 · CSS3",
        "jQuery · Vue.js",
        "Zustand · Axios",
      ],
    },
    {
      title: "DevOps & Testing",
      description: "자동 배포와 회귀·동시성 검증",
      skills: [
        "Docker Compose · Kubernetes",
        "GitHub Actions · OCI",
        "JUnit 5 · Testcontainers",
        "Playwright",
        "k6",
      ],
    },
  ],
  work: {
    title: "ServiceNow ITOM 인벤토리 자동화",
    role: "이콜트리 · ServiceNow팀 · 프로젝트 참여(쉐도잉)",
    dailyTime: { before: "120~130분", after: "20분 이내", reduction: "약 84%" },
    completedRequests: "95건",
    summary:
      "매일 장비 정보를 다시 수집하기 위해 엑셀로 대상을 분류하고 일정을 등록했습니다. 분류 기준과 예외 조건을 정의한 뒤 생성형 AI를 활용해 JavaScript로 이 작업을 자동화했습니다. 예상 결과와 실제 변경 내역을 대조하고, 후속 담당자에게 운영 절차를 인계했습니다.",
    cases: [
      {
        title: "재수집 일정 자동화",
        description:
          "장비를 유형과 담당 팀별로 분류하고 중복을 제거했습니다. 수집 대상이 없는 일정은 제외하고, 남은 일정의 실행 순서를 자동으로 다시 구성했습니다.",
      },
      {
        title: "운영 데이터 보호",
        description:
          "변경 전 미리보기와 실제 실행을 분리했습니다. 담당 팀을 추정한 값은 원본에 덮어쓰지 않고, 분류가 어려운 장비는 별도로 추려 검토했습니다.",
      },
      {
        title: "수집 장애 분석과 복구 확인",
        description:
          "정상 장비와 수집에 실패한 장비의 로그를 비교해 초기 응답 지연을 확인했습니다. 인프라 담당 부서에 조치를 요청하고 재수집을 통해 정상화를 확인했습니다.",
      },
    ],
    tools: ["ServiceNow Discovery", "CMDB", "JavaScript", "GlideRecord", "Linux", "Jira"],
  },
  projects: [
    {
      name: "TRI:READ",
      description:
        "이동 시간에도 부담 없이 풀 수 있는 고3 비문학 학습 서비스를 혼자 기획·설계·개발·배포·운영하고 있습니다. 콘텐츠 풀 기반 학습 흐름과 Gemini 생성 결과의 출처·규칙·중복 검증, 실제 풀이 품질 분석과 관리자 운영 화면까지 구현했습니다.",
      period: "2026.07.05 — 진행 중",
      role: "Solo Project · Full Stack · Operations",
      results: [
        "콘텐츠 풀 기반 미열람 세트 배정·미시작 세트 이월·보너스 서재 구현",
        "규칙·중복 검증, 실패 지문 부분 재생성과 실제 풀이 기반 문항 품질 분석",
        "Gemini 호출량·생성 실패·DB 백업 관리와 GitHub Actions 기반 OCI 자동 배포",
      ],
      tags: [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "PostgreSQL",
        "Gemini API",
        "Next.js",
        "Docker Compose",
        "GitHub Actions · OCI",
      ],
      githubUrl: "https://github.com/TRI-READ",
      githubLabel: "GitHub FE·BE 보기",
      liveUrl: "https://tri-read.duckdns.org",
      liveLabel: "운영 서비스 보기",
    },
    {
      name: "Univ-US",
      description:
        "대학별 LMS·커뮤니티·공간 예약을 통합한 플랫폼입니다. 팀장으로 개발 기준을 조율하고, 좌석·회의실 예약의 동시성 제어부터 실시간 상태 동기화, 입실·연장·노쇼 패널티까지 예약 도메인을 풀스택으로 구현했습니다.",
      period: "2026.06.09 — 2026.07.16",
      role: "Team Lead · Full Stack",
      results: [
        "k6 200 VU 동시 요청에서 초과 예약 0건",
        "Redisson 다중 락과 트랜잭션 경계 개선으로 중복 예약 방지",
        "STOMP 실시간 동기화와 입실·연장·노쇼 패널티 생명주기 구현",
      ],
      tags: ["Java 21", "Spring Boot", "Redisson", "STOMP", "Next.js", "Oracle"],
      document: univUsTeamPresentation,
      documentLabel: "팀 최종 발표자료 보기",
      githubUrl: "https://github.com/Univ-US",
      githubLabel: "GitHub FE·BE 보기",
    },
    {
      name: "Tripan",
      description:
        "Community와 Partner 영역을 전담해 여행 피드·동행 모집·팔로우·신고 기능과, 파트너 입점부터 객실·예약·쿠폰·정산까지 이어지는 운영 흐름을 구현했습니다.",
      period: "2026.03.03 — 2026.03.30",
      role: "Deputy Lead · Full Stack",
      results: [
        "피드·댓글·팔로우·신고 및 Gemini 여행지 추천 구현",
        "입점·객실·예약·쿠폰·리뷰·정산 파트너 운영 시스템 구축",
        "예약 취소 시 결제·쿠폰·포인트 보상 흐름을 트랜잭션으로 처리",
      ],
      tags: ["Java", "Spring Boot", "MyBatis", "Oracle", "WebSocket"],
      document: tripanPortfolio,
      githubUrl: "https://github.com/eojin42/tripan",
    },
    {
      name: "Maknaez",
      description:
        "상품 탐색·다중 필터부터 옵션별 장바구니, 주문·배송 정보 생성까지 구현한 신발 쇼핑몰입니다. PG 결제는 모의 구현하고, 장바구니 구매와 즉시 구매를 하나의 주문 흐름으로 통합했습니다.",
      period: "2026.01.05 — 2026.01.22",
      role: "Full Stack",
      results: [
        "다중 조건 상품 필터와 가격·최신순 정렬 구현",
        "옵션별 장바구니와 즉시 구매를 하나의 주문 흐름으로 통합",
        "재고 연동 및 재입고 신청자 대상 HTML 이메일 자동 발송",
      ],
      tags: ["Java", "Servlet/JSP", "MyBatis", "Oracle", "AJAX"],
      document: maknaezPortfolio,
      githubUrl: "https://github.com/nowk01/maknaez",
    },
  ],
  experiences: [
    {
      period: "2026.07 — 재직 중",
      title: "IT 인프라 운영 및 자동화",
      organization: "이콜트리 · ServiceNow팀",
      description:
        "ServiceNow 프로젝트에 쉐도잉으로 참여해 장비 정보 수집 장애를 분석하고 재수집 일정 관리를 자동화했습니다.",
      workLink: "#work",
      type: "Experience",
    },
    {
      period: "2026.05.04 — 2026.07.16",
      title: "기업 맞춤형 자바(JAVA) 웹 개발자 양성 과정",
      organization: "한국IT전문가협회",
      description:
        "Java 웹 개발 역량을 고도화하며 Univ-US 프로젝트를 팀장으로 완료했습니다.",
      type: "Training",
    },
    {
      period: "2025.09.08 — 2026.04.08",
      title: "AWS & CI/CD 기반 Java 클라우드 Full-Stack 과정",
      organization: "쌍용강북교육센터 · 1,120시간",
      description:
        "Java, Spring Boot, 데이터베이스, 프론트엔드와 배포 과정을 학습하고 세 번의 팀 프로젝트를 수행했습니다.",
      type: "Training",
    },
    {
      period: "2022.04 — 2025.06",
      title: "화학물질 규제 관리 · 컨설팅",
      organization: "켐토피아 · 주임",
      description:
        "30만 건 이상의 물질·규제 데이터를 관리하고, B2B 고객 VOC를 분석해 개발팀과 시스템 개선을 협업했습니다.",
      type: "Experience",
    },
    {
      period: "2021.10 — 2021.12",
      title: "공공데이터 청년인턴",
      organization: "한국지능정보사회진흥원",
      description:
        "공공데이터 일경험 수련 과정에 참여하며 데이터 기반 업무 경험을 쌓았습니다.",
      type: "Experience",
    },
    {
      period: "2014.03 — 2020.02",
      title: "화학공학과 학사",
      organization: "순천대학교",
      description:
        "화학공학을 전공하며 공정과 데이터에 기반해 문제를 분석하는 기초를 다졌습니다.",
      type: "Education",
    },
  ],
  values: [
    {
      number: "01",
      title: "Domain First",
      description:
        "요청을 곧바로 코드로 옮기기보다 업무 목적과 데이터 흐름부터 이해합니다.",
    },
    {
      number: "02",
      title: "Reliability",
      description:
        "트랜잭션 경계와 예외 상황을 확인하고 테스트 결과로 안정성을 검증합니다.",
    },
    {
      number: "03",
      title: "Collaboration",
      description:
        "문제의 재현 조건과 기대 결과를 명확히 공유해 팀의 판단 속도를 높입니다.",
    },
  ],
};
