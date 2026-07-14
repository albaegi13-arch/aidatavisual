import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client lazily or with fallbacks
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("GoogleGenAI initialized successfully with API Key");
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found, running in high-fidelity mock/fallback engine mode.");
}

// Robust fallback generator with high-fidelity realistic data matching the user's input
function getFallbackCurationData(profileType: string, userInputs: any, job: any) {
  const jobName = job.name || "매장 관리 및 재고 실사";
  const companyName = job.companyName || "마포 카페 베이커리";

  if (profileType === "youth") {
    return {
      matching_summary: {
        job_title: jobName,
        company_name: companyName,
        fitness_score: 88,
        suitability_reason: `${userInputs.preferredLocation || "선호 지역"} 인근에 위치하여 통근 거리가 짧고 학업 시간표와 병행할 수 있는 매칭률 높은 일자리입니다. 근로기준법상 주휴수당 지급 및 고용보험 가입 요건을 정직하게 보장합니다.`
      },
      simulation_metrics: {
        commute_safety_index: 92,
        work_intensity_matching: "주로 서서 대고객 응대를 수행하지만, 2시간 단위 휴게 시간이 보장되어 20대 청년 체력 수준에 아주 잘 어울리는 신체 강도입니다.",
        flexible_hours_feasibility: "시험 기간이나 학업 행사 등 필요 시 2주 전 사전 협의로 시차 출퇴근과 대타 근무 매칭 시스템 연동이 충분히 가능하여 유연성 등급 '상'입니다."
      },
      labor_compliance_check: {
        legal_status: "2026년 기준 법정 최저시급(10,030원 이상)을 철저히 준수하며 주휴수당 규정이 근로계약서 상 명시되어 노동 분쟁 우려가 없는 안심 매장입니다.",
        insurance_verified: true,
        safety_incidents_logged: "최근 1년간 해당 사업장의 임금 지연, 근로 시간 미준수 등의 노동 위반 분쟁 이력 0건 기록."
      },
      merchant_counter_proposal: `안녕하세요 사장님! 'JOB잡자' AI 큐레이션 노무 매니저입니다. 사장님께서 제안하신 공고는 도보 15분 거리 내에 거주하는 우수한 청년 구직자들의 관심이 매우 높습니다. 청년 구직자가 학업 및 자기계발 시간과 영리하게 병행할 수 있도록, 기존의 고정 시간대 대신 '주 3일 오전 파트타임(09:00~13:00)' 또는 '시험기간 탄력 교대 스케줄제'를 적용하시면 청년 인재 매칭률이 최대 150% 급증할 것을 제안해 드립니다.`,
      short_form_script: `[타이틀: 집 앞 15분 꿀알바의 비밀? JOB잡자 매칭 리포트!]\n\n[Scene 1 (0~15초) "출퇴근 왕복 2시간 지옥철은 이제 그만!"]\n(비주얼: 핸드폰 지도를 보며 환하게 웃는 청년 구직자)\n(나레이션: 대학교 강의와 알바 병행, 통근길 지치셨죠? JOB잡자 마이데이터가 내 집 근처 15분 거리 안심 일자리만 콕 집어 매칭해 드려요!)\n\n[Scene 2 (15~30초) "지도로 보는 디지털 트윈 안전 시뮬레이션!"]\n(비주얼: 안전한 보도 중심의 3D 출퇴근 경로가 푸른 선으로 표시되는 디지털 트윈 스케줄 화면)\n(나레이션: 러시아워 혼잡도부터 계단 유무, 야간 도보 안전성까지 디지털 트윈이 출퇴근 동선을 미리 가상 체험하고 안전지수를 계산해 줍니다.)\n\n[Scene 3 (30~45초) "근로기준법 보장은 기본, 노무 투명성 100%"]\n(비주얼: 모바일 화면에서 전자근로계약서에 서명하고 고용보험 안심 도장을 확인하는 장면)\n(나레이션: 최저시급 및 주휴수당 미지급 분쟁 사례가 전혀 없는 '안심 소상공인'만 엄선! 근로 권리는 100% 보장받으세요.)\n\n[Scene 4 (45~60초) "소상공인과 청년 구직자의 행복한 동행!"]\n(비주얼: 점주와 청년 알바생이 밝게 웃으며 하이파이브하는 장면)\n(나레이션: 사장님께는 최적의 유연 스케줄 역제안을, 구직자에게는 안전한 일자리를! 가치 창출형 일자리 돌봄 파트너, 지금 JOB잡자 앱에서 시작하세요!)`
    };
  } else if (profileType === "career_woman") {
    return {
      matching_summary: {
        job_title: jobName,
        company_name: companyName,
        fitness_score: 95,
        suitability_reason: `유치원 하원 및 자녀 돌봄 필수 시간대(${userInputs.careTimeStart || "09:00"}~${userInputs.careTimeEnd || "16:00"})와 정확히 겹치지 않는 평일 오전 10시 ~ 오후 3시 사이의 황금 골든 타임 근로가 가능하여 육아맘 스케줄에 특화된 일자리입니다.`
      },
      simulation_metrics: {
        commute_safety_index: 96,
        work_intensity_matching: "매장 관리 및 재고 정리 등 급격한 신체적 무리가 없으며, 가벼운 대고객 접대로 육아 스트레스 해소와 함께 자아실현을 하기에 최적화된 업무 강도입니다.",
        flexible_hours_feasibility: "자녀의 갑작스러운 질병이나 유치원 공식 행사 시, 점주가 사전 확보한 보조 대체 근로 인력 풀을 활용해 단축 근무나 시차 출퇴근을 안심하고 신청할 수 있어 실현 타당성이 매우 높습니다."
      },
      labor_compliance_check: {
        legal_status: "시간제 유연근무 적용 시에도 고용보험 가입 의무 조건을 100% 명시하며, 경력단절 복귀 여성 고용 우수 사업장 요건을 통과했습니다.",
        insurance_verified: true,
        safety_incidents_logged: "최근 3년 간 임금 체불 및 성차별 노동 분쟁이 전혀 없으며, 여성 친화적 유연 근무제 지원금을 정직하게 수령한 모범 안심 일자리입니다."
      },
      merchant_counter_proposal: `안녕하세요 사장님! 'JOB잡자' 경력단절 복귀 지원 센터입니다. 사장님께서 올리신 ${jobName} 공고는 책임감과 신뢰도가 매우 뛰어난 육아 중인 인근 경력 여성 인재들에게 매치하기 가장 좋습니다. 자녀 보육 기관의 일정과 맞물리는 '평일 오전 10시부터 오후 3시까지의 단축 유연 스케줄'을 제안해 주신다면, 결근 없이 성실하게 매장을 오랫동안 지켜줄 노련한 베테랑 인재를 저렴하고 안정적으로 고용할 수 있으며, 정부 유연고용 인건비 지원 혜택도 적용 가능하십니다.`,
      short_form_script: `[타이틀: 독박 육아 끝, 다시 일어서는 엄마들의 60초 치트키!]\n\n[Scene 1 (0~15초) "시간이 없어서 일자리를 포기하셨나요?"]\n(비주얼: 아이를 노란색 유치원 버스에 안심하고 태워 보내는 어머니의 뒷모습)\n(나레이션: 아이 하원 시간 걱정 없는 일자리, 정말 있을까요? JOB잡자 마이데이터 연동으로 아이 안심 돌봄 시간만 쏙 비운 엄마 맞춤 골든타임 근무제를 설계해 드립니다.)\n\n[Scene 2 (15~30초) "출퇴근 동선 디지털 트윈 정밀 매핑!"]\n(비주얼: 어린이집 등원 코스와 매장 출퇴근 노선이 스케줄 타임라인과 완벽 조화되는 화면)\n(나레이션: 아이가 다니는 유치원 근처 안전 지대 위주로 동선을 가상 시뮬레이션하여 보행 안전지수 95점 이상의 안심 루트만 추천합니다.)\n\n[Scene 3 (30~45초) "노무 투명성과 법적 권리 보장"]\n(비주얼: 깔끔한 베이커리 매장에서 업무 교육을 편안하게 받는 복귀 여성)\n(나레이션: 경력 공백 우려 없이 고용보험 가입과 최저시급 준수를 투명하게 매핑! 노동청 분쟁이 전혀 없는 우수 클린 점포와의 안심 매칭을 주도합니다.)\n\n[Scene 4 (45~60초) "내 커리어와 가정, 모두 지켜내기"]\n(비주얼: 아이와 손을 잡고 행복한 미소로 하원하는 어머니의 생기 넘치는 얼굴)\n(나레이션: 내 소중한 커리어도 다시 꽃피우고 자녀 케어도 완벽하게! 스마트 일자리 솔루션, JOB잡자에서 지금 바로 리포트를 확인하세요.)`
    };
  } else {
    const mobilityText = userInputs.mobilityAid === "wheelchair" ? "휠체어 이동 장벽 없는" : "단차와 문턱 걱정 없는";
    return {
      matching_summary: {
        job_title: jobName,
        company_name: companyName,
        fitness_score: 75,
        suitability_reason: `문턱이 전혀 없고 경사로가 완비된 배리어 프리(Barrier-Free) 매장 구조를 기반으로 하며, 신체에 심한 부하를 주지 않는 좌식 행정 및 디지털 재고 실사 업무 중심의 신체 맞춤형 추천입니다.`
      },
      simulation_metrics: {
        commute_safety_index: 82,
        work_intensity_matching: `기립 근로 강도가 거의 없으며, 전자기기 및 PC 활용 업무 위주로 설계되어 ${mobilityText} 최상의 신체적 안락감과 높은 집중력을 유지할 수 있는 강도 매칭입니다.`,
        flexible_hours_feasibility: "장애인 구직자의 정기 재활 치료 및 체력 안배를 위한 주 3회 단축 근무제가 용이하고 보조공학 기기 설치비 정부 무상 지원 혜택 제안이 가능한 매장입니다."
      },
      labor_compliance_check: {
        legal_status: "장애인 고용 촉진법에 따른 가이드라인을 완전 충족하며, 고용보험 의무 가입 보장 및 산재 보장 체계가 내장된 규정 준수 사업장입니다.",
        insurance_verified: true,
        safety_incidents_logged: "직장 내 무장애 동선 보장에 대한 가상 공간 검증 완료 및 최근 5년간 장애인 고용 부조리나 노동 조건 침해 분쟁 이력 0건."
      },
      merchant_counter_proposal: `안녕하세요 사장님! 'JOB잡자' 배리어프리 고용 파트너입니다. 사장님 매장은 턱이 없고 평탄화가 우수하여 거동이 다소 제한적이나 데이터 처리 능력과 성실성이 뛰어난 장애인 우수 구직자들을 고용하기에 매우 최적화된 귀중한 인프라를 갖고 계십니다. 주 15~20시간 단위의 '컴퓨터 좌식 행정 및 재고 실사 전담 직무'를 도입하여 시간제 유연 매칭을 시도하시면, 정부 고용 촉진 지원금 혜택(인건비의 최대 80% 지원)을 수령함과 동시에 사업장의 세심한 일손 부족을 똑부러지게 해소할 수 있습니다.`,
      short_form_script: `[타이틀: 문턱은 Zero, 능력은 100%! JOB잡자 배리어프리 시뮬레이션]\n\n[Scene 1 (0~15초) "휠체어 탄 내 이동길, 걱정 많으셨죠?"]\n(비주얼: 전동 휠체어를 타고 길을 안전하게 나서는 장애인 구직자)\n(나레이션: 통근길 보도 단차, 지하철 엘리베이터 위치, 문턱까지 출근 전에 미리 다 보고 가세요! JOB잡자 디지털 트윈 보장 지도가 가장 평탄하고 편안한 이동 동선을 시뮬레이션합니다.)\n\n[Scene 2 (15~30초) "내 신체 조건에 쏙 맞춘 업무 설계"]\n(비주얼: 경사로와 자동문이 설치된 배리어 프리 사업장 전경을 3D 그래픽으로 분석하는 화면)\n(나레이션: 기립 상태, 보조 공학기기 연동, 턱 높이 가상 시뮬레이션 분석 결과 물리 장벽 합격! 신체에 과부하가 걸리지 않는 편안한 좌식 전문 일자리를 제안합니다.)\n\n[Scene 3 (30~45초) "고용보험 필수 및 노동 투명성 검증"]\n(비주얼: 계약 요건을 꼼꼼하게 점검하여 고용 안전 도장이 찍히는 모바일 전자 화면)\n(나레이션: 장애인 취업 장벽과 노무 부조리는 이제 안녕! 고용보험 가입 및 산재 예방 인프라가 확실히 검증된 클린 일자리 정보만 안전하게 전송합니다.)\n\n[Scene 4 (45~60초) "모두가 차별 없이 웃는 세상을 위하여"]\n(비주얼: 휠체어를 탄 직원과 점주가 환히 소통하며 매장을 꾸려나가는 훈훈한 전경)\n(나레이션: 누군가에게는 따뜻한 일자리를, 점주님께는 든든한 일손과 파격적인 정부 지원 혜택을! 가치 창출형 디지털 트윈 솔루션, 지금 JOB잡자 리포트에서 그 기적을 만나보세요!)`
    };
  }
}

// 큐레이션 및 트윈 시뮬레이션 엔드포인트
app.post("/api/curate", async (req, res) => {
  const { profileType, userInputs, job } = req.body;

  if (!profileType || !userInputs || !job) {
    return res.status(400).json({ error: "Missing required parameters: profileType, userInputs, or job" });
  }

  console.log(`Received curation request for profile: ${profileType}, job: ${job.name}`);

  // If no Gemini client or API key is not ready, return fallback data
  if (!ai) {
    console.log("No Gemini API key or client initialized. Serving high-fidelity fallback data.");
    const fallback = getFallbackCurationData(profileType, userInputs, job);
    return res.json({ source: "fallback_engine", ...fallback });
  }

  try {
    const systemPrompt = `당신은 취약계층(청년, 경력단절 여성, 장애인 등)을 위한 디지털 트윈 및 마이데이터 기반 맞춤형 일자리 큐레이션 서비스 'JOB잡자'의 최고 전문 AI 엔진입니다.
제공된 구직자의 마이데이터(건강 상태, 보육 등 개인 일정, 이동 지원 필요성) 및 선호 조건과 매장/일자리 구인 정보를 바탕으로 아래 지정된 정교한 JSON 스키마를 완벽히 도출해야 합니다.

출력 JSON 스키마 필드 설명:
1. matching_summary: 매칭 요약 정보
   - job_title: 직무명 (String)
   - company_name: 회사명 (String)
   - fitness_score: 0~100점 사이 매칭 종합 점수 (Number)
   - suitability_reason: 마이데이터에 입각한 정교하고 직관적인 추천 사유 (String)
2. simulation_metrics: 디지털 트윈 시뮬레이션 메트릭
   - commute_safety_index: 가상 시뮬레이션 통근 안전 지수 (0~100) (Number)
   - work_intensity_matching: 기립 강도, 보행 한계선, 신체적/정신적 강도 적합성 분석 설명 (String)
   - flexible_hours_feasibility: 구직자 시간표 연동 유연 교대제나 단축 스케줄 등 실현 가능성 분석 (String)
3. labor_compliance_check: 노동법 및 투명성 검증
   - legal_status: 최저임금 준수 여부 및 주휴수당, 법정 휴게 준수 가이드 (String)
   - insurance_verified: 고용보험 의무 가입 보장 여부 (Boolean)
   - safety_incidents_logged: 인근 업종 및 해당 지점의 과거 분쟁/체불 모니터링 분석 설명 (String)
4. merchant_counter_proposal: 소상공인 점주에게 유연고용 노무 재디자인을 역제안하고 설득하기 위한 정교하고 설득력 가득한 제안 메시지 (String)
5. short_form_script: 가치 확산용 60초 숏폼 비디오 시나리오 전체 대본 (각 씬별 비주얼 지시문, 나레이션 오디오, 자막 내용 포함) (String)

사용자 그룹별 분석 필수 고려사항:
- 청년: 거주지 중심 이동 거리 효율성, 실제 근무 시간, 급여 계산 및 주휴수당 투명성 중점.
- 경력단절 여성: 자녀 보육/교육 일정에 맞춘 안심 유연 시간제 근무 매칭 중점.
- 장애인: 보조공학기기 필요성, 출퇴근 동선의 완만한 경사/엘리베이터/저상 교통 안심 이용 여부, 업무 공간 휠체어 단차 등 물리적 장애물 시뮬레이션 중점.

반드시 한글로 친근하면서도 고도의 전문성을 담아 상세하게 작성해 주세요.`;

    const userPrompt = `
[구직자 마이데이터 (MyData)]
- 대상자 유형: ${profileType === "youth" ? "청년 (2030)" : profileType === "career_woman" ? "경력단절 여성" : "장애인 구직자"}
- 세부 사항: ${JSON.stringify(userInputs, null, 2)}

[사업장 및 공고 데이터 (Job Data)]
- 직무명: ${job.name}
- 회사명: ${job.companyName}
- 근무 유형: ${job.type}
- 급여 조건: ${job.pay}
- 근무 시간: ${job.hours}
- 사업장 특징: ${job.details}
- 위치: ${job.location}

위 정보를 종합 분석하여, 사용자 요청 스키마 양식에 꼭 맞는 JSON 객체만 반환하세요.`;

    console.log("Calling Gemini 3.5-flash for curation analysis with flat schema...");
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matching_summary: {
              type: Type.OBJECT,
              properties: {
                job_title: { type: Type.STRING },
                company_name: { type: Type.STRING },
                fitness_score: { type: Type.NUMBER },
                suitability_reason: { type: Type.STRING }
              },
              required: ["job_title", "company_name", "fitness_score", "suitability_reason"]
            },
            simulation_metrics: {
              type: Type.OBJECT,
              properties: {
                commute_safety_index: { type: Type.NUMBER },
                work_intensity_matching: { type: Type.STRING },
                flexible_hours_feasibility: { type: Type.STRING }
              },
              required: ["commute_safety_index", "work_intensity_matching", "flexible_hours_feasibility"]
            },
            labor_compliance_check: {
              type: Type.OBJECT,
              properties: {
                legal_status: { type: Type.STRING },
                insurance_verified: { type: Type.BOOLEAN },
                safety_incidents_logged: { type: Type.STRING }
              },
              required: ["legal_status", "insurance_verified", "safety_incidents_logged"]
            },
            merchant_counter_proposal: {
              type: Type.STRING,
              description: "소상공인 업주에게 유연고용 노무 재디자인을 역제안하는 메시지"
            },
            short_form_script: {
              type: Type.STRING,
              description: "홍보 및 확산용 60초 숏폼 스크립트 대본"
            }
          },
          required: ["matching_summary", "simulation_metrics", "labor_compliance_check", "merchant_counter_proposal", "short_form_script"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    const result = JSON.parse(text);
    return res.json({ source: "gemini_api", ...result });

  } catch (error) {
    console.error("Gemini Curation analysis failed:", error);
    // Gracefully fallback to our high-fidelity custom matching algorithm
    const fallback = getFallbackCurationData(profileType, userInputs, job);
    return res.json({
      source: "fallback_engine_on_error",
      error_message: error instanceof Error ? error.message : "알 수 없는 API 에러 발생",
      ...fallback
    });
  }
});

async function bootstrap() {
  // Serve static build from Vite in production, or mount Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[JOB잡자 Backend] Server running on http://localhost:${PORT}`);
  });
}

bootstrap();
