
export type QuestionType = "single_choice" | "multi_choice" | "open";
export type UiHint = "botões" | "select" | "input curto" | "rating";

export interface Question {
  id: string;
  variation: "A" | "B" | "C";
  type: QuestionType;
  question: string;
  options?: string[];
  placeholder?: string;
  ui_hint: UiHint;
  followup_microcopy: string;
  score_weight?: number;
  score_weights?: Record<string, number>;
  suggested_thumbnail_text: string;
}

export interface Stage {
  stage_id: string;
  stage_title: string;
  questions: Question[];
}
