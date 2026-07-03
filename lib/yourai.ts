// 共有データモデル・定数・localStorage ヘルパー

export const CATEGORIES = ["キャリア", "人間関係", "お金", "健康", "ライフスタイル", "その他"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  キャリア: "#4a7c59",
  人間関係: "#5a4a7c",
  お金: "#7c6a4a",
  健康: "#4a6a7c",
  ライフスタイル: "#6a7c4a",
  その他: "#5a5a5a",
};

export const VALUE_QUESTIONS = [
  { left: "安定", right: "挑戦" },
  { left: "論理", right: "直感" },
  { left: "個人", right: "集団" },
  { left: "今", right: "将来" },
  { left: "評価", right: "自己満足" },
  { left: "効率", right: "丁寧さ" },
  { left: "自由", right: "秩序" },
  { left: "行動", right: "思考" },
  { left: "変化", right: "継続" },
  { left: "深さ", right: "広さ" },
];

export type Profile = {
  name: string;
  age: string;
  worries: string[];
  values: (string | null)[];
  nonneg: string;
  regret: string;
  philosophy: string;
  createdAt: string;
};

export type Consultation = {
  id: number;
  date: string;
  category: string;
  title: string;
  question: string;
  answer: string;
  philosophy: string;
  satisfied: boolean;
};

export type OnboardingDraft = {
  step: number;
  valueStep: number;
  data: Omit<Profile, "createdAt">;
};

const PROFILE_KEY = "yourai_profile";
const CONSULTS_KEY = "yourai_consultations";
const DRAFT_KEY = "yourai_onboarding_draft";

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  // 旧バージョンのキーも更新しておく（後方互換）
  localStorage.setItem("yourai_name", p.name);
}

export function loadConsultations(): Consultation[] {
  try {
    const raw = localStorage.getItem(CONSULTS_KEY);
    return raw ? (JSON.parse(raw) as Consultation[]) : [];
  } catch {
    return [];
  }
}

export function addConsultation(c: Consultation) {
  const list = loadConsultations();
  list.unshift(c);
  localStorage.setItem(CONSULTS_KEY, JSON.stringify(list.slice(0, 100)));
}

export function loadDraft(): OnboardingDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as OnboardingDraft) : null;
  } catch {
    return null;
  }
}

export function saveDraft(d: OnboardingDraft) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}

// 診断の回答から哲学文を組み立てる
export function buildPhilosophy(d: { name: string; values: (string | null)[]; nonneg: string }): string {
  const v = d.values;
  const picks = v.filter((x): x is string => !!x);
  const keywords = [picks[0], picks[1], picks[8] ?? picks[picks.length - 1]].filter(Boolean);
  const horizon = v[3] === "将来" ? "10年後の自分が誇れるか" : "今の自分に何が必要か";
  const style = v[1] === "直感" ? "直感を信じて素早く" : "論理的に整理しながら";
  const opening = d.nonneg ? `「${d.nonneg}」を譲れない一線として、` : "何より、";
  return (
    `${d.name}さんは、${keywords.join("・")}を重んじる哲学を持っています。\n` +
    `意思決定の際は「${horizon}」を軸に、${style}判断します。\n` +
    `${opening}自分の基準で動き、後悔のない選択を積み重ねることを大切にしています。`
  );
}

const TODAY_QUESTIONS = [
  "「10年後の自分が誇れる選択」とはどんなものか？今日の決断に当てはめてみてください。",
  "最近「なんとなく」決めたことは何ですか？その裏にある自分の基準を言葉にしてみてください。",
  "もし失敗が絶対にないとしたら、今日何を選びますか？その答えとの差が、あなたの恐れです。",
  "半年前の自分の選択で、今も納得しているものは何ですか？共通点を探してみてください。",
  "今いちばん先延ばしにしている決断は何ですか？決めない理由を3つ書き出してみてください。",
  "誰かの期待に応えるための選択と、自分のための選択。今日はどちらが多かったですか？",
  "「あのとき違う道を選んでいたら」と思う出来事に、今のあなたなら何と声をかけますか？",
];

export function todaysQuestion(): string {
  const day = Math.floor(Date.now() / 86400000);
  return TODAY_QUESTIONS[day % TODAY_QUESTIONS.length];
}

export function greeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return "おはよう";
  if (h >= 11 && h < 18) return "こんにちは";
  return "こんばんは";
}

// デモ用の履歴シードデータ（実データと併記して表示する）
export const SEED_HISTORY: Consultation[] = [
  {
    id: 1, date: "2026/05/24", category: "キャリア", title: "転職のタイミングについて", satisfied: true,
    question: "現在の会社に3年いますが、成長が止まった気がします。転職すべきか、もう少し残るべきか迷っています。",
    answer: "キャリアの意思決定は、長期的な方向性と短期的な実利のバランスが重要です。3年という経験を持つあなたなら、次のステージへの準備が整っている可能性が高いです。",
    philosophy: "あなたは「後悔のない選択を積み重ねること」を大切にしています。10年後の自分が今日の決断を誇れるかどうかが核心的な基準になるはずです。",
  },
  {
    id: 2, date: "2026/05/22", category: "人間関係", title: "上司との距離感の取り方", satisfied: true,
    question: "直属の上司とウマが合わず、ストレスが溜まっています。どう対処すればいいか分からない状態です。",
    answer: "人間関係の問題は、相手を変えようとすることより、自分がどうあるべきかに集中する方が解決に近づきます。",
    philosophy: "あなたは論理と感情のバランスを大切にします。感情的な反応を一度置いて、客観的な視点で状況を見ることがあなたの判断スタイルに合っています。",
  },
  {
    id: 3, date: "2026/05/20", category: "お金", title: "副業を始めるべきかどうか", satisfied: false,
    question: "会社員をしながら副業を始めることを考えています。リスクと機会のバランスをどう考えるべきですか？",
    answer: "お金の判断は感情に左右されがちですが、リスクを具体的な数字で捉えることが重要です。",
    philosophy: "あなたは安定と挑戦のバランスを重んじる方です。リスクを数値化し、許容できる範囲内での挑戦を選ぶことが、あなたの哲学と整合しています。",
  },
  {
    id: 4, date: "2026/05/17", category: "ライフスタイル", title: "朝型生活への移行について", satisfied: true,
    question: "朝5時起きの習慣をつけたいと思っています。3ヶ月試しましたが続きません。どうすればいいでしょうか？",
    answer: "習慣形成には「意志力」より「環境設計」が効果的です。就寝時間を固定し、起床時のご褒美を設定する小さな変化から始めることをお勧めします。",
    philosophy: "あなたは「継続」よりも「変化」を選ぶ傾向がありますが、習慣は継続によって生まれます。小さな成功体験を積み重ねるアプローチが合っています。",
  },
  {
    id: 5, date: "2026/05/14", category: "キャリア", title: "スキルアップの優先順位", satisfied: true,
    question: "プログラミングとビジネス思考、どちらを優先して学ぶべきでしょうか。時間が限られています。",
    answer: "どちらを学ぶかよりも、「何のために学ぶか」を明確にすることが先決です。目指すキャリアの方向性によって、優先すべきスキルは変わります。",
    philosophy: "あなたは「将来」への意識が高い方です。3〜5年後のビジョンから逆算して、今何を学ぶべきかを決めることがあなたの判断スタイルと一致しています。",
  },
];
