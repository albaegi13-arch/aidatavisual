export type ProfileType = "youth" | "career_woman" | "disabled";

export interface YouthMyData {
  age: number;
  homeAddress: string;
  preferredLocation: string;
  maxCommuteTime: number; // in minutes
  preferredHours: string;
  hasLicense: boolean;
  interests: string[];
}

export interface CareerWomanMyData {
  age: number;
  childrenCount: number;
  youngestChildAge: number;
  careTimeStart: string; // "09:00"
  careTimeEnd: string;   // "16:00"
  previousCareer: string;
  homeAddress: string;
  maxCommuteTime: number;
  interests: string[];
}

export interface DisabledMyData {
  age: number;
  disabilityType: string; // "physical" | "visual" | "hearing" | "intellectual"
  mobilityAid: string; // "none" | "wheelchair" | "walker" | "crutch"
  canStandDuration: number; // in minutes
  needAssistiveTech: boolean;
  homeAddress: string;
  maxCommuteTime: number;
  specialNeeds: string;
}

export interface Job {
  id: string;
  name: string; // 직무명
  companyName: string; // 회사명
  category: string; // 업종
  type: string; // 근무 형태 (시간제, 정규직, 계약직)
  pay: string; // 급여 조건 (시급, 월급)
  payAmount: number; // 수치로 환산된 급여
  hours: string; // 근무 시간
  hoursDescription: string; // 근무 시간대 상세설명
  location: string; // 위치
  details: string; // 사업장 상세정보
  barrierFreeScore: number; // 배리어 프리 설계 점수 (0-100)
  insuranceCompliance: boolean; // 고용보험 가입 의무 보장 여부
  latitude?: number;
  longitude?: number;
}

export interface MatchingSummary {
  job_title: string;
  company_name: string;
  fitness_score: number;
  suitability_reason: string;
}

export interface SimulationMetrics {
  commute_safety_index: number;
  work_intensity_matching: string;
  flexible_hours_feasibility: string;
}

export interface LaborComplianceCheck {
  legal_status: string;
  insurance_verified: boolean;
  safety_incidents_logged: string;
}

export interface CurationResponse {
  source: string;
  error_message?: string;
  matching_summary: MatchingSummary;
  simulation_metrics: SimulationMetrics;
  labor_compliance_check: LaborComplianceCheck;
  merchant_counter_proposal: string;
  short_form_script: string;
}
