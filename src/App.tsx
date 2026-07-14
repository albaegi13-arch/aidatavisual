/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import CurationDashboard from "./components/CurationDashboard";
import { Sparkles, Heart, Shield, Cpu, HelpCircle, FileText, ArrowUpRight } from "lucide-react";

export default function App() {
  const [showGuideModal, setShowGuideModal] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
      
      {/* Navigation Banner */}
      <nav className="bg-white border-b border-slate-200/80 sticky top-0 z-40 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Brand Title */}
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-extrabold text-base tracking-wider shadow-md shadow-indigo-600/10">
                JOB
              </div>
              <div>
                <span className="font-extrabold font-display text-slate-900 tracking-tight text-lg">
                  JOB<span className="text-indigo-600">잡자</span>
                </span>
                <span className="block text-[10px] text-slate-400 font-mono font-medium uppercase tracking-wider">
                  Core AI Curation & Simulation
                </span>
              </div>
            </div>

            {/* Utility buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowGuideModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-all cursor-pointer"
                id="guide-modal-open-btn"
              >
                <HelpCircle className="w-3.5 h-3.5" /> 사용 가이드
              </button>
              <a
                href="#curation-result-report"
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-all"
              >
                리포트 바로가기 <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 pb-16">
        
        {/* Intro Branding Section */}
        <div className="bg-white border-b border-slate-200/60 py-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">가치 창출형 일자리 케어 시스템</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-2">
              디지털 트윈으로 <span className="text-indigo-600">안전</span>하게, 마이데이터로 <span className="text-indigo-600">꼼꼼</span>하게!
            </h2>
            <p className="text-slate-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              JOB잡자는 구직자 개개인의 건강, 통근 한계선, 자녀 케어 스케줄 정보를 분석하여 
              출퇴근 루트의 안전성은 물론 고용보험 가입 및 소상공인 유연 노무 매칭까지 실시간 연동하는 AI 엔진입니다.
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mt-6 max-w-2xl mx-auto">
              <div className="px-3.5 py-1.5 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-800">1.5-Flash Curation Matrix</span>
              </div>
              <div className="px-3.5 py-1.5 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-600" />
                <span className="text-xs font-bold text-rose-800">출퇴근 안전 지수 모델링</span>
              </div>
              <div className="px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-800">노무 투명성 & 고용안심 보장</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Entry */}
        <CurationDashboard />

      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold text-xs">
              JOB
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-100">JOB잡자</span>
          </div>
          <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
            본 서비스는 취약계층 구직자의 권익 향상 및 안전한 통근 시뮬레이션을 제공하는 시연 목적으로 설계되었으며, 
            실시간 공공 데이터 검증 시스템을 통해 완벽한 안심 고용 환경을 구축합니다.
          </p>
          <div className="text-[10px] text-slate-500 font-mono">
            &copy; {new Date().getFullYear()} JOB잡자 맞춤 큐레이션 플랫폼. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Guide Modal Dialog */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" /> JOB잡자 완벽 가이드
              </h3>
              <button
                onClick={() => setShowGuideModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
                id="guide-modal-close-btn"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs text-slate-600 leading-relaxed">
              <p className="font-medium text-slate-800">
                JOB잡자 서비스는 취약계층 세 부류의 마이데이터 및 이동 한계 특성을 고려해 고도화되었습니다.
              </p>
              
              <div className="space-y-2">
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                  <strong className="text-slate-800 block mb-1">1. 청년 (2030) 구직자</strong>
                  <span>등하교나 자기계발 스케줄에 걸쳐 주 15시간 이상 고용보험 혜택 및 최적 통근거리를 시뮬레이션합니다.</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                  <strong className="text-slate-800 block mb-1">2. 경력단절 여성 (육아맘)</strong>
                  <span>자녀 보육 기관의 타임스케줄을 분석하여 아이를 돌보고 가정을 지키는 골든타임제 전용 노무 모델을 제시합니다.</span>
                </div>
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                  <strong className="text-slate-800 block mb-1">3. 장애인 구직자</strong>
                  <span>이동 동선의 턱이나 단차, 승강기 연동 여부 등 완벽 배리어 프리 물리 시뮬레이션을 제공해 신체에 딱 맞는 업무를 추천합니다.</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-400">
                실시간 샌드박스의 환경 요인(강우, 러시아워, 보조공학기기 탑재 등)을 조정하면, 출퇴근 안전지수와 업무 강도 등 디지털 트윈 예측치가 실시간 반영됩니다.
              </p>
            </div>

            <button
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
            >
              이해했습니다
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
