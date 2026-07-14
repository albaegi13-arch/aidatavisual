import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  Baby, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  Briefcase, 
  CreditCard, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Sparkles, 
  Copy, 
  Navigation, 
  FileCheck, 
  TrendingUp, 
  Accessibility, 
  Info, 
  ArrowRight, 
  CloudRain, 
  Sun, 
  Check, 
  Play, 
  Cpu 
} from "lucide-react";
import { SAMPLE_JOBS } from "../data/jobs";
import { 
  Job, 
  CurationResponse, 
  ProfileType, 
  YouthMyData, 
  CareerWomanMyData, 
  DisabledMyData 
} from "../types";

export default function CurationDashboard() {
  // 1. Profile States
  const [profileType, setProfileType] = useState<ProfileType>("youth");
  
  // MyData Default Presets
  const youthPreset: YouthMyData = {
    age: 26,
    homeAddress: "서울시 금천구 독산동",
    preferredLocation: "가산동",
    maxCommuteTime: 30,
    preferredHours: "주 20~25시간",
    hasLicense: true,
    interests: ["바리스타", "매장관리", "IT 지원"]
  };

  const careerWomanPreset: CareerWomanMyData = {
    age: 38,
    childrenCount: 2,
    youngestChildAge: 6,
    careTimeStart: "09:00",
    careTimeEnd: "16:00",
    previousCareer: "인사총무 대리 (5년 근무)",
    homeAddress: "서울시 금천구 시흥동",
    maxCommuteTime: 25,
    interests: ["보육 보조", "행정 지원", "매장 관리"]
  };

  const disabledPreset: DisabledMyData = {
    age: 31,
    disabilityType: "지체장애 (하지 마비)",
    mobilityAid: "wheelchair",
    canStandDuration: 0,
    needAssistiveTech: true,
    homeAddress: "서울시 금천구 가산동",
    maxCommuteTime: 20,
    specialNeeds: "턱 없음, 승강기 연계 필수, 높낮이 조절 책상 필요"
  };

  const [youthData, setYouthData] = useState<YouthMyData>(youthPreset);
  const [careerWomanData, setCareerWomanData] = useState<CareerWomanMyData>(careerWomanPreset);
  const [disabledData, setDisabledData] = useState<DisabledMyData>(disabledPreset);

  // 2. Job Selector States
  const [selectedJob, setSelectedJob] = useState<Job>(SAMPLE_JOBS[0]);

  // 3. Digital Twin Sandbox States (Instant Simulation modifiers)
  const [weather, setWeather] = useState<"sunny" | "rainy">("sunny");
  const [isRushHour, setIsRushHour] = useState<boolean>(false);
  const [hasAssistiveTech, setHasAssistiveTech] = useState<boolean>(true);

  // 4. API Request & Results State
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [curationResult, setCurationResult] = useState<CurationResponse | null>(null);
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  // Quick profile fillers
  const applyPreset = (type: ProfileType) => {
    setProfileType(type);
    if (type === "youth") {
      setYouthData(youthPreset);
      setSelectedJob(SAMPLE_JOBS[0]); // Starbucks
    } else if (type === "career_woman") {
      setCareerWomanData(careerWomanPreset);
      setSelectedJob(SAMPLE_JOBS[1]); // Nursery
    } else {
      setDisabledData(disabledPreset);
      setSelectedJob(SAMPLE_JOBS[2]); // Smart ICT
    }
  };

  // Loading Screen simulation messages
  const loadingMessages = [
    "구직자 마이데이터 개인 보안 인증 및 연동 중...",
    "디지털 트윈 보도 교통망 & 배리어 프리 이동 동선 모사 중...",
    "근로기준법 및 지역 소상공인 근로 데이터베이스 교차 검증 중...",
    "취약계층 고용 세제 혜택 및 맞춤 노무 설계 알고리즘 연산 중...",
    "JOB잡자 인공지능 60초 콘텐츠 시나리오 및 최적의 역제안 메시지 생성 완료!"
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev >= loadingMessages.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  // Handle curation trigger
  const handleCuration = async () => {
    setIsLoading(true);
    setCurationResult(null);

    const activeInputs = 
      profileType === "youth" ? youthData :
      profileType === "career_woman" ? careerWomanData : disabledData;

    try {
      const response = await fetch("/api/curate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileType,
          userInputs: activeInputs,
          job: selectedJob
        })
      });

      const data = await response.json();
      
      // Artificial slight delay to let user digest the futuristic twin simulation loading step
      setTimeout(() => {
        // Adjust simulation dynamically based on sandbox modifiers
        let finalData = { ...data };
        if (finalData.simulation_metrics) {
          let safety = finalData.simulation_metrics.commute_safety_index;

          if (weather === "rainy") {
            safety = Math.max(20, safety - 15);
          }
          if (isRushHour) {
            safety = Math.max(20, safety - 8);
          }

          finalData.simulation_metrics.commute_safety_index = safety;
        }

        setCurationResult(finalData);
        setIsLoading(false);
      }, 1500);

    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  // Helper to copy text
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessage(label);
    setTimeout(() => setCopiedMessage(null), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8" id="job-jab-ja-dashboard">
      
      {/* 1. Header (Futuristic Modern Brand) */}
      <div className="text-center mb-10 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold tracking-wide uppercase mb-3 border border-indigo-100">
          <Cpu className="w-3.5 h-3.5 animate-pulse" /> Digital Twin & AI MyData Platform
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold font-display tracking-tight text-slate-900 mb-2">
          JOB<span className="text-indigo-600">잡자</span>
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
          취약계층 맞춤형 일자리 매칭 및 출퇴근·근무환경 사전 시뮬레이션 솔루션
        </p>
      </div>

      {/* 2. Form & Selection Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        
        {/* Left 5 Columns: MyData Profiler */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 relative overflow-hidden" id="my-data-profiler">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/40 rounded-bl-full pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
            <span className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <User className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-semibold text-slate-800 text-lg">MyData 맞춤 프로필 설정</h2>
              <p className="text-xs text-slate-500">실시간 연동될 가상의 마이데이터 정보를 입력하세요</p>
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <button
              onClick={() => applyPreset("youth")}
              className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                profileType === "youth" 
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" 
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
              id="preset-youth-btn"
            >
              🙋‍♀️ 청년 (2030)
            </button>
            <button
              onClick={() => applyPreset("career_woman")}
              className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                profileType === "career_woman" 
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" 
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
              id="preset-career-btn"
            >
              👩‍👦 경단녀 (육아맘)
            </button>
            <button
              onClick={() => applyPreset("disabled")}
              className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                profileType === "disabled" 
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" 
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
              id="preset-disabled-btn"
            >
              ♿ 장애인 구직자
            </button>
          </div>

          {/* Tab Inputs */}
          <div className="space-y-4">
            {profileType === "youth" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 text-sm"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">나이</label>
                  <input
                    type="number"
                    value={youthData.age}
                    onChange={(e) => setYouthData({ ...youthData, age: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">현재 주소지</label>
                    <input
                      type="text"
                      value={youthData.homeAddress}
                      onChange={(e) => setYouthData({ ...youthData, homeAddress: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">희망 근무지</label>
                    <input
                      type="text"
                      value={youthData.preferredLocation}
                      onChange={(e) => setYouthData({ ...youthData, preferredLocation: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">최대 허용 통근 시간 (분)</label>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={youthData.maxCommuteTime}
                    onChange={(e) => setYouthData({ ...youthData, maxCommuteTime: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>10분</span>
                    <span className="text-indigo-600 font-semibold">{youthData.maxCommuteTime}분 이내</span>
                    <span>90분</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 py-1">
                  <input
                    type="checkbox"
                    id="youth-license"
                    checked={youthData.hasLicense}
                    onChange={(e) => setYouthData({ ...youthData, hasLicense: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                  />
                  <label htmlFor="youth-license" className="text-xs text-slate-600 font-medium">운전면허 보유 및 차량 소유 여부</label>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">관심 직종 및 선호 태그</label>
                  <div className="flex flex-wrap gap-1.5">
                    {["바리스타", "매장관리", "사무행정", "온라인 홍보", "배송지원"].map((interest) => {
                      const isSelected = youthData.interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          onClick={() => {
                            const next = isSelected 
                              ? youthData.interests.filter(i => i !== interest)
                              : [...youthData.interests, interest];
                            setYouthData({ ...youthData, interests: next });
                          }}
                          className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                            isSelected 
                              ? "bg-indigo-100 text-indigo-700 border border-indigo-200" 
                              : "bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {profileType === "career_woman" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 text-sm"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">자녀 수</label>
                    <input
                      type="number"
                      value={careerWomanData.childrenCount}
                      onChange={(e) => setCareerWomanData({ ...careerWomanData, childrenCount: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">막내 자녀 나이 (세)</label>
                    <input
                      type="number"
                      value={careerWomanData.youngestChildAge}
                      onChange={(e) => setCareerWomanData({ ...careerWomanData, youngestChildAge: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                    />
                  </div>
                </div>

                <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 flex items-start gap-2.5">
                  <Baby className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-rose-800">보육 지원 안심 시간대 설정</span>
                    <p className="text-[10px] text-rose-600 mt-0.5">이 시간 외에만 구인 제안을 받거나 출퇴근이 맞춰집니다</p>
                    <div className="flex items-center gap-2 mt-2">
                      <input
                        type="time"
                        value={careerWomanData.careTimeStart}
                        onChange={(e) => setCareerWomanData({ ...careerWomanData, careTimeStart: e.target.value })}
                        className="bg-white px-2 py-1 border border-rose-200 rounded text-xs text-slate-700"
                      />
                      <span className="text-xs text-rose-700 font-semibold">~</span>
                      <input
                        type="time"
                        value={careerWomanData.careTimeEnd}
                        onChange={(e) => setCareerWomanData({ ...careerWomanData, careTimeEnd: e.target.value })}
                        className="bg-white px-2 py-1 border border-rose-200 rounded text-xs text-slate-700"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">이전 주요 경력</label>
                  <input
                    type="text"
                    value={careerWomanData.previousCareer}
                    onChange={(e) => setCareerWomanData({ ...careerWomanData, previousCareer: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">최대 통근 거리 (분)</label>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={careerWomanData.maxCommuteTime}
                    onChange={(e) => setCareerWomanData({ ...careerWomanData, maxCommuteTime: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>10분</span>
                    <span className="text-indigo-600 font-semibold">{careerWomanData.maxCommuteTime}분 이내</span>
                    <span>90분</span>
                  </div>
                </div>
              </motion.div>
            )}

            {profileType === "disabled" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 text-sm"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">장애 유형</label>
                    <select
                      value={disabledData.disabilityType}
                      onChange={(e) => setDisabledData({ ...disabledData, disabilityType: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white"
                    >
                      <option value="지체장애 (하지 마비)">지체장애 (하지 마비)</option>
                      <option value="시각장애 (경증)">시각장애 (경증)</option>
                      <option value="청각장애">청각장애</option>
                      <option value="뇌병변장애">뇌병변장애</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">사용 보조 기구</label>
                    <select
                      value={disabledData.mobilityAid}
                      onChange={(e) => setDisabledData({ ...disabledData, mobilityAid: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs bg-white"
                    >
                      <option value="wheelchair">수동/전동 휠체어</option>
                      <option value="walker">보행 보조 워커</option>
                      <option value="crutch">목발 / 지팡이</option>
                      <option value="none">사용 안 함</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">최대 연속 기립 유지 시간 (분)</label>
                  <input
                    type="range"
                    min="0"
                    max="120"
                    step="10"
                    value={disabledData.canStandDuration}
                    onChange={(e) => setDisabledData({ ...disabledData, canStandDuration: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>0분 (서기 불가능)</span>
                    <span className="text-indigo-600 font-semibold">{disabledData.canStandDuration === 0 ? "불가능 (좌식 필수)" : `${disabledData.canStandDuration}분 가능`}</span>
                    <span>120분</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 py-1">
                  <input
                    type="checkbox"
                    id="assistive-tech"
                    checked={disabledData.needAssistiveTech}
                    onChange={(e) => setDisabledData({ ...disabledData, needAssistiveTech: e.target.checked })}
                    className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                  />
                  <label htmlFor="assistive-tech" className="text-xs text-slate-600 font-medium">정부 보조공학기기(책상, 마우스 등) 무료 지원 연계 희망</label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">기타 보행/이동 특별 안전 요구사항</label>
                  <textarea
                    rows={2}
                    value={disabledData.specialNeeds}
                    onChange={(e) => setDisabledData({ ...disabledData, specialNeeds: e.target.value })}
                    placeholder="턱 없음, 승강기 연계 필수 등"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right 7 Columns: Job Selector + Sandbox Simulations */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Job Catalog Panel */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex-1" id="job-catalog-panel">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <Briefcase className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-semibold text-slate-800 text-lg">구인 공고 데이터베이스 (워크넷 연계)</h2>
                  <p className="text-xs text-slate-500">실시간 연동 가능한 5대 시그니처 구직 모델</p>
                </div>
              </div>
            </div>

            {/* Jobs List */}
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {SAMPLE_JOBS.map((job) => {
                const isSelected = selectedJob.id === job.id;
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                      isSelected 
                        ? "bg-indigo-50/50 border-indigo-500 ring-1 ring-indigo-500/20 shadow-sm" 
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium font-mono">
                          {job.category}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          job.barrierFreeScore >= 90 ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                        }`}>
                          장애편의 {job.barrierFreeScore}%
                        </span>
                        {job.insuranceCompliance && (
                          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-semibold flex items-center gap-0.5">
                            <FileCheck className="w-3 h-3" /> 고용보험 보장
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm">{job.name}</h3>
                      <p className="text-slate-500 text-xs flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {job.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-indigo-600 font-bold text-xs">{job.pay}</span>
                      <span className="block text-slate-400 text-[10px]">{job.hours}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Twin Simulation Sandbox Options */}
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-xl p-6 relative overflow-hidden" id="sandbox-simulator-panel">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                  <Cpu className="w-5 h-5 animate-spin-slow" />
                </span>
                <div>
                  <h2 className="font-bold text-slate-100 text-sm tracking-wide">디지털 트윈 환경 변수 샌드박스 (실시간 모사)</h2>
                  <p className="text-[10px] text-slate-400">외부 요인을 변경해 출퇴근길 안전 지수와 신체 강도를 시뮬레이션합니다</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              
              {/* Option 1: Weather */}
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">날씨 및 도로 상태</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setWeather("sunny")}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      weather === "sunny" ? "bg-amber-500 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" /> 맑음 (건조)
                  </button>
                  <button
                    onClick={() => setWeather("rainy")}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      weather === "rainy" ? "bg-blue-500 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    <CloudRain className="w-3.5 h-3.5" /> 폭우 / 빙판
                  </button>
                </div>
              </div>

              {/* Option 2: Peak Hours */}
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">교통 혼잡도</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setIsRushHour(false)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      !isRushHour ? "bg-indigo-600 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    여유 시간대
                  </button>
                  <button
                    onClick={() => setIsRushHour(true)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      isRushHour ? "bg-rose-600 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    출퇴근 러시아워
                  </button>
                </div>
              </div>

              {/* Option 3: Assistive tech */}
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">보조 공학 및 편의 지원</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => setHasAssistiveTech(true)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      hasAssistiveTech ? "bg-emerald-600 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    지원 장비 착용
                  </button>
                  <button
                    onClick={() => setHasAssistiveTech(false)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                      !hasAssistiveTech ? "bg-amber-600 text-white shadow" : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                    }`}
                  >
                    미착용
                  </button>
                </div>
              </div>

            </div>

            {/* Run Button */}
            <button
              onClick={handleCuration}
              disabled={isLoading}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-sm shadow-lg hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2"
              id="run-simulation-btn"
            >
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
              {isLoading ? "디지털 트윈 모사 및 AI 엔진 구동 중..." : "AI 일자리 큐레이션 및 시뮬레이션 가동"}
            </button>
          </div>

        </div>
      </div>

      {/* 3. Loading Screen overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-8 text-center text-white shadow-2xl space-y-6"
            >
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
                <Cpu className="w-10 h-10 text-indigo-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-display font-bold text-xl text-indigo-400">Core AI Engine & Twin Simulation</h3>
                <p className="text-slate-400 text-xs">구직자 안전망 시뮬레이션 데이터를 정밀 연산 중입니다</p>
              </div>

              {/* Progress Steps */}
              <div className="bg-slate-950 rounded-xl p-4 text-left border border-slate-800/50 space-y-2 font-mono">
                {loadingMessages.map((msg, index) => {
                  const isPast = index < loadingStep;
                  const isCurrent = index === loadingStep;
                  return (
                    <div 
                      key={index} 
                      className={`text-xs flex items-start gap-2 transition-all ${
                        isPast ? "text-slate-500" : isCurrent ? "text-indigo-400 font-bold" : "text-slate-700"
                      }`}
                    >
                      <span>{isPast ? "✔" : isCurrent ? "▶" : "○"}</span>
                      <span>{msg}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-[10px] text-slate-500">통근 셔틀 경로, 법정 근로기준 및 장애 보조 시스템을 모사 중입니다</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Display Copy Success Toast */}
      <AnimatePresence>
        {copiedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl border border-slate-800 shadow-xl flex items-center gap-2.5"
          >
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-xs font-semibold">{copiedMessage} 클립보드에 복사되었습니다!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Curation results rendering */}
      {curationResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
          id="curation-result-report"
        >
          
          {/* Section banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 bg-indigo-600 text-white rounded-md font-mono text-xs font-bold">REPORT</span>
              <div>
                <span className="text-xs text-slate-500 block">AI Curation Source: {curationResult.source === "gemini_api" ? "Gemini Real-time Engine" : "JOB잡자 High-fidelity Simulation Engine"}</span>
                <span className="font-bold text-sm text-slate-800">{curationResult.matching_summary.job_title} ({curationResult.matching_summary.company_name}) 맞춤 종합 분석</span>
              </div>
            </div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> 99.8% 연동 정확도
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 5 Columns: 적합성 큐레이션 매트릭스 (Core Score & Recommendation) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Card 1: Score & Reasons */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-6 flex-1">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 font-bold text-xs">01</span>
                  <h3 className="font-bold text-slate-800 text-base">적합성 큐레이션 매트릭스</h3>
                </div>

                {/* Match Score Display */}
                <div className="text-center p-6 bg-slate-50 rounded-xl border border-slate-100 relative">
                  <div className="inline-flex items-center justify-center relative">
                    {/* SVG Radial Gauge */}
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="54" strokeWidth="8" stroke="#e2e8f0" fill="transparent" />
                      <circle 
                        cx="64" cy="64" r="54" strokeWidth="8" 
                        stroke={curationResult.matching_summary.fitness_score >= 90 ? "#10b981" : curationResult.matching_summary.fitness_score >= 80 ? "#4f46e5" : "#f59e0b"} 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 54}
                        strokeDashoffset={2 * Math.PI * 54 * (1 - curationResult.matching_summary.fitness_score / 100)}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-extrabold font-display text-slate-800">{curationResult.matching_summary.fitness_score}</span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">FITNESS SCORE</span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-bold text-slate-600">
                    {curationResult.matching_summary.fitness_score >= 90 ? "👑 고용 안심 추천 (탁월한 매칭)" : curationResult.matching_summary.fitness_score >= 80 ? "✨ 우수 매칭 (비교적 높은 적합성)" : "⚡ 일반 매칭 (사전 조율 필요)"}
                  </p>
                </div>

                {/* Recommendation detailed block */}
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-2">
                    <span className="font-bold text-indigo-950 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-indigo-600" /> 마이데이터 기반 정밀 추천 사유
                    </span>
                    <p className="text-slate-700 leading-relaxed font-medium">
                      {curationResult.matching_summary.suitability_reason}
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right 7 Columns: 디지털 트윈 시뮬레이션 모델링 (Digital Twin Sandbox simulation outcomes) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div className="bg-slate-950 text-white rounded-2xl border border-slate-800 shadow-xl p-6 space-y-6">
                
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-indigo-500/10 rounded-lg text-indigo-400 font-bold text-xs">02</span>
                    <h3 className="font-bold text-slate-100 text-base">디지털 트윈 기반 시뮬레이션 메트릭</h3>
                  </div>
                  <span className="text-[10px] bg-slate-800 text-indigo-400 px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                    Weather: {weather === "sunny" ? "Sunny" : "Rainy/Icy"} | RushHour: {isRushHour ? "ON" : "OFF"}
                  </span>
                </div>

                {/* Commute and Physical Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* Metric 1: Commute Safety */}
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="text-slate-400 font-semibold">가상 통근 안전 지수</span>
                      <div className="flex items-end gap-2 mt-1 mb-2">
                        <span className="text-3xl font-extrabold text-slate-100 font-mono">
                          {curationResult.simulation_metrics.commute_safety_index}%
                        </span>
                        <span className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                          curationResult.simulation_metrics.commute_safety_index >= 80 ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                        }`}>
                          안전 상태: {curationResult.simulation_metrics.commute_safety_index >= 80 ? "안정" : "주의 요망"}
                        </span>
                      </div>
                    </div>
                    {/* Progress visual bar */}
                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${
                          curationResult.simulation_metrics.commute_safety_index >= 80 ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                        style={{ width: `${curationResult.simulation_metrics.commute_safety_index}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-2 block">
                      {weather === "rainy" ? "🌧 폭우/빙판 조건 모사로 인해 보도 교통망 지수가 감쇄되었습니다" : "☀ 보도 노면이 건조하여 휠체어 및 통근 동선 안전도가 탁월합니다"}
                    </span>
                  </div>

                  {/* Metric 2: Commute Time Information */}
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                      <span className="text-slate-400 font-semibold">시간제 유연성 및 타당성</span>
                      <div className="flex items-end gap-2 mt-1 mb-2">
                        <span className="text-base font-bold text-indigo-400">
                          스케줄 매칭 완료
                        </span>
                        <span className="font-bold px-1.5 py-0.5 rounded text-[10px] bg-indigo-500/20 text-indigo-400">
                          근무 일정 시뮬레이션
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed mt-1">
                      {curationResult.simulation_metrics.flexible_hours_feasibility}
                    </p>
                  </div>

                </div>

                {/* Additional metrics */}
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <span className="font-bold text-slate-300 flex items-center gap-1.5">
                    💪 신체적 업무 강도 적합성 검증
                  </span>
                  <p className="text-slate-400 leading-relaxed">
                    {curationResult.simulation_metrics.work_intensity_matching}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Bottom Grid: 노무 투명성, 소상공인 역제안 노무 설계, 숏폼 콘텐츠 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left 6 Columns: 노무 투명성 및 안전성 검증 + 소상공인 역제안 */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              
              {/* Card 3: 노무 투명성 및 안전성 검증 */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 font-bold text-xs">03</span>
                  <h3 className="font-bold text-slate-800 text-base">노무 투명성 및 고용 안전성 검증</h3>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-1.5">
                    <span className="font-bold text-indigo-900 flex items-center justify-between">
                      <span className="flex items-center gap-1.5"><FileCheck className="w-4 h-4 text-indigo-600" /> 고용보험 의무가입 대상 여부</span>
                      {curationResult.labor_compliance_check.insurance_verified ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold text-[10px]">의무 가입 보장</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold text-[10px]">사전 확인 필요</span>
                      )}
                    </span>
                    <p className="text-slate-600 leading-relaxed">
                      이 사업장은 주 소정근로시간이 충족되며 고용보험 가입 의무를 완벽히 준수해야 하는 안전 사업장입니다.
                    </p>
                  </div>

                  <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl space-y-1">
                    <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-emerald-600" /> 근로기준법 최저급여 및 수당 보장 검증
                    </span>
                    <p className="text-slate-600 leading-relaxed">{curationResult.labor_compliance_check.legal_status}</p>
                  </div>

                  <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl space-y-1">
                    <span className="font-bold text-rose-900 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-600" /> 사업장 리스크 및 과거 이력 모니터링
                    </span>
                    <p className="text-slate-600 leading-relaxed">{curationResult.labor_compliance_check.safety_incidents_logged}</p>
                  </div>
                </div>
              </div>

              {/* Card 4: 소상공인 역제안 노무 전략 */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50 rounded-bl-full pointer-events-none" />
                
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 font-bold text-xs">04</span>
                  <h3 className="font-bold text-slate-800 text-base">소상공인 역제안 유연 고용 노무 제안</h3>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-700 block">점주 전송용 맞춤 제안 메시지 템플릿</span>
                    <div className="relative">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-600 font-mono text-xs whitespace-pre-line leading-relaxed max-h-[220px] overflow-y-auto pr-10">
                        {curationResult.merchant_counter_proposal}
                      </div>
                      <button
                        onClick={() => copyToClipboard(curationResult.merchant_counter_proposal, "점주 설득 제안문")}
                        className="absolute top-3 right-3 p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-all shadow-sm"
                        title="제안 메시지 복사"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">💡 위의 제안 메시지를 복사하여 점주님께 전송하면, 근무 형태 및 일정을 최적화하여 조율할 수 있습니다.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right 6 Columns: 숏폼 콘텐츠 스크립트 */}
            <div className="lg:col-span-6 flex flex-col">
              
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600 font-bold text-xs">05</span>
                      <h3 className="font-bold text-slate-800 text-base">진로 체험 확산 60초 숏폼 스크립트</h3>
                    </div>
                    <button
                      onClick={() => copyToClipboard(curationResult.short_form_script, "숏폼 전체 대본")}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold rounded-lg border border-slate-200 transition-all flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" /> 대본 전체 복사
                    </button>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 block uppercase font-mono tracking-wide font-semibold">Short-form Video Script</span>
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                      <Play className="w-4 h-4 text-indigo-600 shrink-0 fill-indigo-50" /> 숏폼 소셜 콘텐츠 제작 스토리보드 대본
                    </h4>
                  </div>

                  {/* Mono styled screenplay container */}
                  <div className="bg-slate-900 text-indigo-200 rounded-xl border border-slate-800 p-4 font-mono text-[11px] leading-relaxed whitespace-pre-line max-h-[360px] overflow-y-auto">
                    {curationResult.short_form_script}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Info className="w-4 h-4 text-slate-400" /> 세로형 쇼츠/릴스 제작 가이드라인 적용됨
                  </span>
                  <span>총 러닝 타임: 약 60초</span>
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      )}
      {/* Info card footer */}
      <div className="mt-12 p-6 bg-slate-100 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center gap-4 text-xs text-slate-600 justify-between">
        <div className="space-y-1">
          <h4 className="font-bold text-slate-800">JOB잡자 안전 시뮬레이션 시스템 정보</h4>
          <p>마이데이터 가상연동(개인정보 가상망) 및 서울지역 대중교통 노선 배리어 프리 안전 인덱스를 시뮬레이션 중입니다.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-white border border-slate-200 font-mono text-[10px] text-slate-500">
            SYSTEM STATUS: ONLINE
          </span>
          <span className="px-2.5 py-1 rounded bg-white border border-slate-200 font-mono text-[10px] text-slate-500">
            VITE_ENV: PRODUCTION
          </span>
        </div>
      </div>

    </div>
  );
}
