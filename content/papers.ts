import type { ConferenceSeries } from "./conferences";

export type PaperStatus =
  | "under_review"
  | "accepted"
  | "rejected"
  | "withdrawn"
  | "presented"
  | "submitted";

export type PaperTier =
  | "core_a_star"
  | "core_a"
  | "core_b"
  | "core_c"
  | "workshop"
  | "domestic"
  | "journal";

export type PaperType = "conference" | "journal" | "workshop";

export type PresentationFormat = "oral" | "poster";
export type PresentationLanguage = "en" | "ja";

export type Author = {
  name: string;
  nameJa?: string;
  href?: string;
};

export type PaperBadge = {
  label: string;
  labelJa?: string;
  tone?: "neutral" | "award";
};

export type PaperVenue = {
  id: string;
  shortName: string;
  fullName: string;
  fullNameJa?: string;
  venueDescription?: string;
  venueDescriptionJa?: string;
  href: string;
  type: PaperType;
  tier: PaperTier;
  conferenceSeries?: ConferenceSeries;
  submissionDeadline?: string;
  isResubmission?: boolean;
  notificationDate?: string;
  conferenceStart?: string;
  conferenceEnd?: string;
  location?: string;
  locationJa?: string;
  status: PaperStatus;
  statusDate?: string;
  paperTitle?: string;
  paperTitleJa?: string;
  doi?: string;
  programHref?: string;
  codeHref?: string;
  summary?: string;
  summaryJa?: string;
  session?: string;
  presentationFormat?: PresentationFormat;
  presentationLanguage?: PresentationLanguage;
  presentationNews?: Record<"en" | "ja", string>;
  authors?: Author[];
  badges?: PaperBadge[];
  hideFromPublications?: boolean;
};

const ieiceTransactions = {
  shortName: "IEICE Trans. 2026",
  fullName: "IEICE Transactions on Information and Systems",
  fullNameJa: "電子情報通信学会論文誌 D",
  href: "https://www.jstage.jst.go.jp/browse/transinf/",
  type: "journal",
  tier: "journal",
} as const;

export const papers: PaperVenue[] = [
  {
    id: "iclr-2027",
    shortName: "ICLR 2027",
    fullName: "International Conference on Learning Representations",
    fullNameJa: "学習表現国際会議",
    href: "https://iclr.cc/Conferences/2027",
    type: "conference",
    tier: "core_a_star",
    submissionDeadline: "2026-09-26",
    notificationDate: "2026-12-16",
    conferenceStart: "2027-04-26",
    conferenceEnd: "2027-04-30",
    location: "California, USA",
    status: "under_review",
    statusDate: "2026-09-26",
  },
  {
    id: "icwsm-2027",
    conferenceSeries: "icwsm",
    shortName: "AAAI ICWSM 2027 (Cycle 2)",
    fullName: "International AAAI Conference on Web and Social Media",
    fullNameJa: "AAAI ウェブ・ソーシャルメディア国際会議",
    href: "https://www.icwsm.org/2027/",
    type: "conference",
    tier: "core_a",
    submissionDeadline: "2026-09-15",
    notificationDate: "2026-11-16",
    location: "Edinburgh, Scotland",
    status: "rejected",
    statusDate: "2026-11-16",
  },
  {
    id: "wsdm-2027",
    conferenceSeries: "wsdm",
    shortName: "ACM WSDM 2027",
    fullName: "The 20th ACM International Conference on Web Search and Data Mining",
    fullNameJa: "第20回 ACM ウェブ検索・データマイニング国際会議",
    href: "https://www.wsdm-conference.org/2027/",
    type: "conference",
    tier: "core_a",
    submissionDeadline: "2026-08-23",
    notificationDate: "2026-11-03",
    conferenceStart: "2027-02-15",
    conferenceEnd: "2027-02-19",
    location: "Hong Kong, China",
    status: "rejected",
    statusDate: "2026-11-03",
    badges: [
      {
        label: "Full Paper",
        labelJa: "Full Paper",
      },
    ],
  },
  {
    id: "kdd-2027-cycle-1",
    shortName: "ACM KDD 2027 (Cycle 1)",
    fullName:
      "The 33rd ACM SIGKDD Conference on Knowledge Discovery and Data Mining — Cycle 1",
    fullNameJa:
      "第33回 ACM SIGKDD 知識発見・データマイニング国際会議 — Cycle 1",
    href: "https://kdd2027.kdd.org/",
    type: "conference",
    tier: "core_a_star",
    submissionDeadline: "2026-07-26",
    notificationDate: "2026-11-14",
    conferenceStart: "2027-08-01",
    conferenceEnd: "2027-08-05",
    location: "San Jose, CA, USA",
    status: "rejected",
    statusDate: "2026-11-14",
  },
  {
    id: "dpsws-2026",
    shortName: "IPSJ DPSWS 2026",
    fullName: "IPSJ Distributed Processing System Workshop",
    fullNameJa: "情報処理学会 第34回マルチメディア通信と分散処理ワークショップ",
    href: "https://www.dpsws.org/2026/",
    type: "workshop",
    tier: "domestic",
    submissionDeadline: "2026-07-15",
    notificationDate: "2026-09-04",
    conferenceStart: "2026-11-04",
    conferenceEnd: "2026-11-06",
    location: "Hakodate, Japan",
    status: "presented",
    statusDate: "2026-11-04",
    paperTitleJa:
      "FRoFA: 事前学習済みビジョンエンコーダにおける公平性とロバスト性を両立する空間-周波数ハイブリッド適応",
    programHref: "https://www.dpsws.org/2026/?Program",
    authors: [
      { name: "Amu Suemoto", nameJa: "末本 歩夢" },
      {
        name: "Yutaka Arakawa",
        nameJa: "荒川 豊",
        href: "https://researchmap.jp/yutaka.arakawa",
      },
      {
        name: "Tsunenori Mine",
        nameJa: "峯 恒憲",
        href: "https://researchmap.jp/read0046263/",
      },
    ],
    badges: [
      {
        label: "General Paper",
        labelJa: "一般論文",
      },
      {
        label: "Encouragement Award (Paper)",
        labelJa: "奨励賞（論文）",
        tone: "award",
      },
      {
        label: "Excellent Presentation Award",
        labelJa: "優秀プレゼンテーション賞",
        tone: "award",
      },
    ],
  },
  {
    id: "cikm-2026",
    conferenceSeries: "cikm",
    shortName: "ACM CIKM 2026",
    fullName: "ACM International Conference on Information and Knowledge Management",
    fullNameJa: "ACM 情報・知識管理国際会議",
    href: "https://cikm2026.diag.uniroma1.it/",
    type: "conference",
    tier: "core_a",
    submissionDeadline: "2026-05-23",
    notificationDate: "2026-08-07",
    conferenceStart: "2026-11-07",
    conferenceEnd: "2026-11-11",
    location: "Rome, Italy",
    status: "rejected",
    statusDate: "2026-08-07",
  },
  {
    id: "neurips-2026",
    shortName: "NeurIPS 2026",
    fullName: "Conference on Neural Information Processing Systems",
    fullNameJa: "ニューラル情報処理システム国際会議",
    href: "https://neurips.cc/Conferences/2026",
    type: "conference",
    tier: "core_a_star",
    submissionDeadline: "2026-05-01",
    notificationDate: "2026-09-25",
    conferenceStart: "2026-12-06",
    conferenceEnd: "2026-12-12",
    location: "Sydney, Australia",
    status: "withdrawn",
  },
  {
    id: "ijcai-2026",
    shortName: "IJCAI 2026",
    fullName: "International Joint Conference on Artificial Intelligence",
    fullNameJa: "人工知能国際合同会議",
    href: "https://2026.ijcai.org/",
    type: "conference",
    tier: "core_a_star",
    submissionDeadline: "2026-01-23",
    notificationDate: "2026-04-25",
    conferenceStart: "2026-08-15",
    conferenceEnd: "2026-08-21",
    location: "Bremen, Germany",
    status: "rejected",
    statusDate: "2026-04-25",
  },
  {
    id: "icmi-2026",
    conferenceSeries: "icmi",
    shortName: "ACM ICMI 2026",
    fullName: "ACM International Conference on Multimodal Interaction",
    fullNameJa: "ACM マルチモーダルインタラクション国際会議",
    // The official ICMI site describes the conference as the premier international forum in this field.
    venueDescription: "a premier international conference in multimodal interaction",
    venueDescriptionJa: "マルチモーダルインタラクションの分野トップカンファレンス",
    href: "https://icmi.acm.org/2026/",
    type: "conference",
    tier: "core_b",
    submissionDeadline: "2026-04-22",
    notificationDate: "2026-07-02",
    conferenceStart: "2026-10-05",
    conferenceEnd: "2026-10-09",
    location: "Naples, Italy",
    locationJa: "イタリア・ナポリ",
    status: "presented",
    statusDate: "2026-10-07",
    paperTitle:
      "GRoFA: Noise-Gated Adapters for Jointly Fair and Robust Face Embeddings",
    doi: "10.1145/3776574.3831174",
    programHref: "https://icmi.acm.org/2026/sessions/#poster-session-3",
    codeHref: "https://github.com/amu815/ICMI2026_GRoFA_Amu_Suemoto",
    summary:
      "GRoFA uses noise-gated adapters to improve both demographic fairness and noise robustness in face embeddings. It adapts frozen BLIP, CLIP, and DINOv2 encoders with a small number of trainable parameters. The official repository includes training and evaluation code, experimental logs, and a supplementary appendix.",
    summaryJa:
      "顔画像の特徴表現における、属性間の公平性と画像ノイズへの頑健性の両立を目指す研究です。BLIP・CLIP・DINOv2の画像エンコーダを固定し、ノイズの程度に応じて働きを調整するアダプタを少数のパラメータで学習します。公式リポジトリでは、学習・評価コード、実験ログ、補足資料を公開しています。",
    presentationFormat: "poster",
    presentationLanguage: "en",
    session: "15:00–16:30 · Poster Session #3 · Panel 17",
    authors: [
      { name: "Amu Suemoto", nameJa: "末本 歩夢" },
      { name: "Yutaka Arakawa", nameJa: "荒川 豊", href: "https://researchmap.jp/yutaka.arakawa" },
      { name: "Tsunenori Mine", nameJa: "峯 恒憲", href: "https://researchmap.jp/read0046263/" },
    ],
    badges: [
      {
        label: "Long Paper",
        labelJa: "Long Paper",
      },
    ],
  },
  {
    id: "iwcs-2026",
    shortName: "IWCS 2026",
    fullName: "The 2nd International Workshop on Cyber-Synergy",
    fullNameJa: "第2回サイバーシナジー国際ワークショップ",
    href: "https://hyuckjinchoi.github.io/iwcs2026/",
    type: "workshop",
    tier: "workshop",
    conferenceStart: "2026-08-27",
    conferenceEnd: "2026-08-29",
    location: "Kuju/Aso, Japan",
    status: "presented",
    statusDate: "2026-08-28",
    paperTitle:
      "GRoFA: Noise-Gated Adapters for Learning Fair and Robust Face Embeddings",
    presentationFormat: "oral",
    presentationLanguage: "en",
  },
  {
    id: "icassp-2026",
    conferenceSeries: "icassp",
    shortName: "IEEE ICASSP 2026",
    fullName: "IEEE International Conference on Acoustics, Speech and Signal Processing",
    fullNameJa: "IEEE 音響・音声・信号処理国際会議",
    href: "https://2026.ieeeicassp.org/",
    type: "conference",
    tier: "core_b",
    submissionDeadline: "2025-09-17",
    notificationDate: "2026-01-22",
    conferenceStart: "2026-05-04",
    conferenceEnd: "2026-05-08",
    location: "Barcelona, Spain",
    status: "rejected",
    statusDate: "2026-01-22",
  },
  {
    id: "rcis-2026",
    conferenceSeries: "rcis",
    shortName: "RCIS 2026",
    fullName: "Research Challenges in Information Science",
    fullNameJa: "情報科学研究課題国際会議",
    href: "https://rcis-conf.com/rcis2026/",
    type: "conference",
    tier: "core_b",
    submissionDeadline: "2026-01-09",
    notificationDate: "2026-03-15",
    conferenceStart: "2026-05-26",
    conferenceEnd: "2026-05-29",
    location: "Toulouse, France",
    status: "rejected",
    statusDate: "2026-03-15",
  },
  {
    ...ieiceTransactions,
    id: "ieice-2026-resubmission",
    submissionDeadline: "2026-11-26",
    isResubmission: true,
    status: "under_review",
    statusDate: "2026-11-26",
  },
  {
    ...ieiceTransactions,
    id: "ieice-2026",
    submissionDeadline: "2026-03-28",
    notificationDate: "2026-10-08",
    status: "rejected",
    statusDate: "2026-10-08",
  },
  {
    id: "dicomo-2026",
    shortName: "IPSJ DICOMO 2026",
    fullName: "IPSJ Multimedia, Distributed, Cooperative, and Mobile Symposium",
    fullNameJa: "情報処理学会 マルチメディア，分散，協調とモバイル (DICOMO) シンポジウム",
    href: "https://dicomo.org/2026/",
    type: "workshop",
    tier: "domestic",
    submissionDeadline: "2026-03-18",
    notificationDate: "2026-04-10",
    conferenceStart: "2026-06-24",
    conferenceEnd: "2026-06-26",
    location: "Fukuoka, Japan",
    status: "presented",
    statusDate: "2026-06-25",
    paperTitle:
      "GRoFA: Learning Fair and Robust Face Image Embeddings via Noise-Gated Adapters",
    paperTitleJa:
      "GRoFA: ノイズゲート付きアダプタによる公平でロバストな顔画像埋め込みの学習",
    authors: [
      { name: "Amu Suemoto", nameJa: "末本 歩夢" },
      {
        name: "Yutaka Arakawa",
        nameJa: "荒川 豊",
        href: "https://researchmap.jp/yutaka.arakawa",
      },
      {
        name: "Tsunenori Mine",
        nameJa: "峯 恒憲",
        href: "https://researchmap.jp/read0046263/",
      },
    ],
    badges: [
      {
        label: "Best Paper Award",
        labelJa: "最優秀論文賞",
        tone: "award",
      },
      {
        label: "1st Place, Night Technical Session",
        labelJa: "ナイトテクニカルセッション 優勝",
        tone: "award",
      },
      {
        label: "Excellent Presentation Award",
        labelJa: "優秀プレゼンテーション賞",
        tone: "award",
      },
    ],
  },
  {
    id: "wellbeing-ws-11",
    shortName: "DW-WS #11",
    fullName: "11th Research Meeting on Information Selection Behavior Support for Digital Well-being",
    fullNameJa: "第11回デジタルウェルビーイングに向けた情報選択行動支援研究会",
    href: "https://sites.google.com/torilab.net/wellbeing202611/home",
    type: "workshop",
    tier: "domestic",
    conferenceStart: "2026-11-24",
    conferenceEnd: "2026-11-26",
    location: "Amami Oshima, Japan",
    locationJa: "奄美大島",
    status: "presented",
    statusDate: "2026-11-25",
    presentationNews: {
      ja: "奄美大島で開催された第11回デジタルウェルビーイングに向けた情報選択行動支援研究会に参加し、研究の進捗を報告しました。",
      en: "Attended the 11th Research Meeting on Information Selection Behavior Support for Digital Well-being on Amami Oshima and presented an update on my research.",
    },
    hideFromPublications: true,
  },
  {
    id: "wellbeing-ws-9",
    shortName: "DW-WS #9",
    fullName: "9th Research Meeting on Information Selection Behavior Support for Digital Well-being",
    fullNameJa: "デジタルウェルビーイングに向けた情報選択行動支援研究会（第9回）",
    href: "https://sites.google.com/torilab.net/wellbeing202511/home",
    type: "workshop",
    tier: "domestic",
    conferenceStart: "2025-11-30",
    conferenceEnd: "2025-12-02",
    location: "Amami Oshima, Japan",
    status: "presented",
    statusDate: "2025-11-30",
    hideFromPublications: true,
  },
  {
    id: "wellbeing-ws-8",
    shortName: "DW-WS #8",
    fullName: "8th Research Meeting on Information Selection Behavior Support for Digital Well-being",
    fullNameJa: "デジタルウェルビーイングに向けた情報選択行動支援研究会（第8回）",
    href: "https://sites.google.com/torilab.net/wellbeing202508/home",
    type: "workshop",
    tier: "domestic",
    conferenceStart: "2025-08-22",
    conferenceEnd: "2025-08-24",
    location: "Hakodate, Japan",
    status: "presented",
    statusDate: "2025-08-22",
    hideFromPublications: true,
  },
  {
    id: "dpsws-2025",
    shortName: "IPSJ DPSWS 2025",
    fullName: "IPSJ Distributed Processing System Workshop",
    fullNameJa: "情報処理学会 第33回マルチメディア通信と分散処理ワークショップ",
    href: "https://www.dpsws.org/2025/",
    type: "workshop",
    tier: "domestic",
    submissionDeadline: "2025-08-01",
    notificationDate: "2025-09-12",
    conferenceStart: "2025-11-05",
    conferenceEnd: "2025-11-07",
    location: "Kochi, Japan",
    status: "presented",
    statusDate: "2025-11-05",
    paperTitle:
      "Representation Learning for Reducing Social Bias and Improving Gaussian-Noise Robustness in Large Vision-Language Models",
    paperTitleJa:
      "大規模視覚言語モデルの社会的バイアス軽減とガウシアンノイズ耐性向上に向けた表現学習手法",
    authors: [
      { name: "Amu Suemoto", nameJa: "末本 歩夢" },
      {
        name: "Yutaka Arakawa",
        nameJa: "荒川 豊",
        href: "https://researchmap.jp/yutaka.arakawa",
      },
      {
        name: "Tsunenori Mine",
        nameJa: "峯 恒憲",
        href: "https://researchmap.jp/read0046263/",
      },
    ],
  },
];

export function paperResources(paper: PaperVenue, lang: "en" | "ja") {
  const links: { href: string; label: string }[] = [];
  if (paper.doi) {
    links.push({ href: `https://dl.acm.org/doi/full/${paper.doi}`, label: `DOI: ${paper.doi}` });
  }
  if (paper.programHref) {
    links.push({ href: paper.programHref, label: lang === "ja" ? "発表プログラム" : "Presentation program" });
  }
  if (paper.codeHref) {
    links.push({ href: paper.codeHref, label: lang === "ja" ? "公開コード（GitHub）" : "Source code (GitHub)" });
  }
  return links;
}

export function paperDisplayTitle(
  paper: PaperVenue,
  lang: "en" | "ja",
): string | undefined {
  if (lang === "ja") return paper.paperTitleJa ?? paper.paperTitle;
  if (paper.tier === "domestic" && paper.paperTitleJa) return paper.paperTitleJa;
  return paper.paperTitle;
}

export const tierLabel: Record<PaperTier, string> = {
  core_a_star: "CORE A*",
  core_a: "CORE A",
  core_b: "CORE B",
  core_c: "CORE C",
  workshop: "Workshop",
  domestic: "Domestic",
  journal: "Journal",
};

export const tierLabelJa: Record<PaperTier, string> = {
  core_a_star: "CORE A*",
  core_a: "CORE A",
  core_b: "CORE B",
  core_c: "CORE C",
  workshop: "ワークショップ",
  domestic: "国内",
  journal: "論文誌",
};

export const statusLabel: Record<PaperStatus, string> = {
  under_review: "Under Review",
  accepted: "Accepted",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
  presented: "Presented",
  submitted: "Submitted",
};

export const statusLabelJa: Record<PaperStatus, string> = {
  under_review: "査読中",
  accepted: "採択",
  rejected: "不採択",
  withdrawn: "取り下げ",
  presented: "発表済",
  submitted: "投稿済",
};
