import { paperDisplayTitle, paperResources, papers, tierLabel, type PaperVenue } from "./papers";
import { kaggleEntries, percentile, type KaggleEntry } from "./kaggle";
import { awards, type Award } from "./awards";

export type PaperEventKind = "submitted" | "accepted" | "rejected" | "presented";
export type NewsKind =
  | PaperEventKind
  | "milestone"
  | "kaggle"
  | "application"
  | "passed"
  | "award";

export type PaperNewsItem = {
  date: string;
  kind: PaperEventKind;
  paper: PaperVenue;
  highlight?: boolean;
};

export type MilestoneNewsItem = {
  date: string;
  dateEnd?: string;
  kind: "milestone";
  textEn: string;
  textJa: string;
  href?: string;
  highlight?: boolean;
  displayKind?: NewsKind;
  labelEn?: string;
  labelJa?: string;
  links?: { href: string; label: string; labelJa?: string }[];
};

export type ApplicationNewsItem = {
  date: string;
  kind: "application";
  textEn: string;
  textJa: string;
  href?: string;
  highlight?: boolean;
};

export type KaggleNewsItem = {
  date: string;
  kind: "kaggle";
  entry: KaggleEntry;
  highlight?: boolean;
};

export type AwardNewsItem = {
  date: string;
  kind: "award";
  award: Award;
  highlight?: boolean;
};

export type NewsItem =
  | PaperNewsItem
  | MilestoneNewsItem
  | KaggleNewsItem
  | ApplicationNewsItem
  | AwardNewsItem;

const KIND_PRIORITY: Record<NewsKind, number> = {
  award: 5,
  presented: 4,
  milestone: 3,
  kaggle: 3,
  accepted: 2,
  rejected: 2,
  passed: 2,
  application: 1,
  submitted: 1,
};

const applications: ApplicationNewsItem[] = [
  {
    date: "2026-09-25",
    kind: "application",
    textEn:
      "Submitted an application to the IPA MITOU Advanced Program.",
    textJa:
      "IPA 未踏アドバンスト事業に申請しました。",
    href: "https://www.ipa.go.jp/jinzai/mitou/advanced/",
  },
  {
    date: "2026-06-05",
    kind: "application",
    textEn:
      "Submitted application to the Fukuoka Mitou 2026 Pro course.",
    textJa:
      "福岡未踏 2026 Pro コースに申請しました。",
    href: "https://mitou-fukuoka.org/",
  },
  {
    date: "2026-05-11",
    kind: "application",
    textEn:
      "Submitted application to the MEXT AI for Science Pioneering and Exploratory Research Creation Project (SPReAD).",
    textJa:
      "文部科学省「AI for Science 萌芽的挑戦研究創出事業（SPReAD）」に申請しました。",
    href: "https://www.mext.go.jp/aifors_spread/",
  },
  {
    date: "2026-05-07",
    kind: "application",
    textEn:
      "Submitted application for the JSPS Research Fellowship for Young Scientists (DC1).",
    textJa:
      "日本学術振興会特別研究員 DC1 に申請しました。",
    href: "https://www.jsps.go.jp/j-pd/pd_sin.html",
  },
];

const milestones: MilestoneNewsItem[] = [
  {
    date: "2026-11-21",
    kind: "milestone",
    displayKind: "presented",
    textEn:
      "Presented the LabAgent team’s progress at the Fukuoka Mitou 2026 midterm meeting at GMO’s Tenjin office and discussed the project with attendees during the poster session.",
    textJa:
      "GMO天神オフィスで開催された福岡未踏2026の中間報告会に、LabAgentチームの一員として登壇しました。ポスターセッションでは、参加者の方々とLabAgentの開発について議論しました。",
    href: "https://note.com/wildriver/n/ne20940e1a74f?app_launch=false",
  },
  {
    date: "2026-10-22",
    kind: "milestone",
    labelEn: "Meeting",
    labelJa: "会議",
    textEn:
      "Attended a double-degree meeting at Kyushu University with Toshiki Hayashida (a second-year doctoral student in my laboratory), Yutaka Arakawa, and Prof. Dr. Dr.-Ing. Wolfgang Minker and Danila Mamontov (M.Sc., Research Assistant) of the Institute of Communications Engineering, Ulm University, Germany. I also explained my research, GRoFA, during the meeting.",
    textJa:
      "九州大学にて、林田 宗樹さん（同研究室・D2）、荒川 豊先生、ドイツ・ウルム大学（Ulm University）の Institute of Communications Engineering に所属する Wolfgang Minker 教授（Prof. Dr. Dr.-Ing.）、Danila Mamontov 氏（M.Sc., Research Assistant）と、ダブルディグリーに関する会議に参加しました。会議では、私の研究「GRoFA」についても説明しました。",
    links: [
      { href: "https://app.ait.kyushu-u.ac.jp/people/c40c9800/", label: "Toshiki Hayashida", labelJa: "林田 宗樹" },
      { href: "https://hyoka.ofc.kyushu-u.ac.jp/html/100021352_en.html", label: "Yutaka Arakawa", labelJa: "荒川 豊先生" },
      { href: "https://www.uni-ulm.de/nt/staff/professors/wolfgang-minker/", label: "Prof. Dr. Dr.-Ing. Wolfgang Minker" },
      { href: "https://www.uni-ulm.de/nt/staff/research-assistants/mamontov/", label: "Danila Mamontov (M.Sc., Research Assistant)" },
    ],
  },
  {
    date: "2026-10-10",
    kind: "milestone",
    labelEn: "Visit & exchange",
    labelJa: "訪問・交流",
    textEn:
      "Joined Assoc. Prof. Dr. Jonathan Hoyin Chan, Dr. Teema Leangarun, and Dr. Wutipong Preechaphonkul for dinner in Bangkok, Thailand.",
    textJa:
      "タイ・バンコクにて、Assoc. Prof. Dr. Jonathan Hoyin Chan先生、Dr. Teema Leangarun先生、Dr. Wutipong Preechaphonkul先生との夕食会に参加しました。",
    links: [
      { href: "https://www.sit.kmutt.ac.th/en/showprofile/?empid=155", label: "Assoc. Prof. Dr. Jonathan Hoyin Chan" },
      { href: "https://kirim.kmutt.ac.th/converis/portal/detail/Person/942396137?lang=en_GB", label: "Dr. Teema Leangarun" },
      { href: "https://kirim.kmutt.ac.th/converis/portal/detail/Person/1511417847?lang=en_GB", label: "Dr. Wutipong Preechaphonkul" },
    ],
  },
  {
    date: "2026-10-10",
    kind: "milestone",
    labelEn: "Visit & exchange",
    labelJa: "訪問・交流",
    textEn:
      "Met with Assoc. Prof. Dr. Jonathan Hoyin Chan of King Mongkut's University of Technology Thonburi (KMUTT) in Bangkok, Thailand, and introduced my research.",
    textJa:
      "タイ・バンコクにて、KMUTT（King Mongkut’s University of Technology Thonburi）のAssoc. Prof. Dr. Jonathan Hoyin Chan先生と交流し、研究内容を紹介しました。",
    links: [
      { href: "https://www.sit.kmutt.ac.th/en/showprofile/?empid=155", label: "Assoc. Prof. Dr. Jonathan Hoyin Chan" },
      { href: "https://www.kmutt.ac.th/en/", label: "KMUTT" },
    ],
  },
  {
    date: "2026-10-03",
    kind: "milestone",
    labelEn: "Visit & exchange",
    labelJa: "訪問・交流",
    textEn:
      "Joined Prof. Dr. Melanie Siegel and Nico Niegisch at the Deidesheimer Jazzwanderung in Deidesheim, Germany, the annual vineyard jazz festival held on German Unity Day (October 3).",
    textJa:
      "ドイツ・ダイデスハイムにて、Prof. Dr. Melanie Siegel先生、Nico Niegisch先生と、ドイツ統一記念日（10月3日）恒例の、ワインとジャズを楽しむお祭り「Deidesheimer Jazzwanderung」に参加しました。",
    links: [
      { href: "https://melaniesiegel.de/", label: "Prof. Dr. Melanie Siegel" },
      { href: "https://www.bandmix.de/melanie345092/", label: "Band profile", labelJa: "バンド紹介" },
      { href: "https://deidesheimer-jazzwanderung.de/", label: "Deidesheimer Jazzwanderung" },
    ],
  },
  {
    date: "2026-10-02",
    kind: "milestone",
    labelEn: "Visit & exchange",
    labelJa: "訪問・交流",
    textEn:
      "Visited Hochschule Darmstadt (University of Applied Sciences) in Darmstadt, Germany, with Prof. Dr. Melanie Siegel.",
    textJa:
      "ドイツ・ダルムシュタットにて、Prof. Dr. Melanie Siegel先生とダルムシュタット応用科学大学（Hochschule Darmstadt）を訪問しました。",
    links: [
      { href: "https://melaniesiegel.de/", label: "Prof. Dr. Melanie Siegel" },
      { href: "https://h-da.de/", label: "Hochschule Darmstadt" },
    ],
  },
  {
    date: "2026-10-01",
    kind: "milestone",
    labelEn: "Visit & exchange",
    labelJa: "訪問・交流",
    textEn:
      "Presented my research and held a research meeting with Prof. Dr. Günter Neumann at the German Research Center for Artificial Intelligence (DFKI) on the Saarland University campus in Saarbrücken, Germany.",
    textJa:
      "ドイツ・ザールブリュッケンにて、ザールラント大学（Saarland University）構内のドイツ人工知能研究センター（DFKI）を訪問し、Prof. Dr. Günter Neumann先生に研究内容を発表して研究ミーティングを行いました。",
    links: [
      { href: "https://www.dfki.de/web/ueber-uns/mitarbeiter/person/gune00", label: "Prof. Dr. Günter Neumann" },
      { href: "https://www.dfki.de/", label: "DFKI" },
      { href: "https://www.uni-saarland.de/en/home.html", label: "Saarland University", labelJa: "ザールラント大学" },
    ],
  },
  {
    date: "2026-09-15",
    kind: "milestone",
    displayKind: "submitted",
    textEn:
      "Submitted the camera-ready version of the IPSJ DPSWS 2026 paper.",
    textJa:
      "IPSJ DPSWS 2026 採択論文のカメラレディ版を提出しました。",
    href: "https://www.dpsws.org/2026/",
  },
  {
    date: "2026-07-12",
    kind: "milestone",
    displayKind: "presented",
    textEn:
      "Spoke at the Fukuoka Mitou 2026 Grow / Solve Course Information Session & Corporate Challenge Presentations at FGN as a selected creator in the Fukuoka Mitou 2026 Pro course.",
    textJa:
      "「【福岡未踏2026】Growコース / Solveコース 公募説明会 ＆ 企業課題発表会＠FGN」に、福岡未踏2026のProコース採択クリエータとして登壇しました。",
    href: "https://note.com/wildriver/n/na932724ec392",
  },
  {
    date: "2026-07-06",
    kind: "milestone",
    displayKind: "accepted",
    textEn:
      "Will present GRoFA at IWCS 2026 (The 2nd International Workshop on Cyber-Synergy).",
    textJa:
      "IWCS 2026（The 2nd International Workshop on Cyber-Synergy）で GRoFA を発表します。",
    href: "https://hyuckjinchoi.github.io/iwcs2026/",
  },
  {
    date: "2026-07-04",
    kind: "milestone",
    displayKind: "presented",
    textEn:
      "Reported research progress at the 61st SI Workshop, co-hosted with the ERATO Information Well-being Project.",
    textJa:
      "社会情報システム学研究会 第61回SI研究会（ERATO情報ウェルビーイングプロジェクト共催）で研究進捗を報告しました。",
    href: "https://sig-iss.work/si61.html",
  },
  {
    date: "2026-06-22",
    kind: "milestone",
    displayKind: "accepted",
    textEn:
      "Selected for the Fukuoka Mitou 2026 Pro course with “LabAgent — Companion Local Agent Framework” (up to ¥1.25M in development support).",
    textJa:
      "福岡未踏2026 Pro コースに「LabAgent — 伴走ローカルエージェントフレームワーク」で採択されました（開発支援金 最大125万円）。",
    href: "https://mitou-fukuoka.org/",
  },
  {
    date: "2026-06-10",
    kind: "milestone",
    displayKind: "passed",
    textEn:
      "Passed the first-stage screening of the Fukuoka Mitou 2026 Pro course.",
    textJa:
      "福岡未踏 2026 Pro コースの一次審査を通過しました。",
    href: "https://mitou-fukuoka.org/",
  },
  {
    date: "2026-05-10",
    kind: "milestone",
    displayKind: "accepted",
    textEn:
      "Submitted the camera-ready version of the IPSJ DICOMO 2026 paper “GRoFA: ノイズゲート付きアダプタによる公平でロバストな顔画像埋め込みの学習”.",
    textJa:
      "情報処理学会 DICOMO 2026 採択論文「GRoFA: ノイズゲート付きアダプタによる公平でロバストな顔画像埋め込みの学習」のカメラレディ版を提出しました。",
    href: "https://dicomo.org/2026/",
  },
  {
    date: "2026-05-06",
    kind: "milestone",
    textEn:
      "Selected for the Xiaomi MiMo Orbit: 100T Token Grant for Builders — awarded 700,000,000 credits on the MiMo API Platform (≈ ¥85,000).",
    textJa:
      "Xiaomi MiMo Orbit「100T Token Grant for Builders」に採択されました。MiMo API Platform で 700,000,000 クレジット (約 8.5 万円相当) が付与されました。",
    href: "https://platform.xiaomimimo.com",
  },
  {
    date: "2026-02-09",
    kind: "milestone",
    textEn:
      "Selected as a 2026 candidate of the Kyushu University WISE Program for Sustainability in the Dynamic Earth (K2-SPRING), Health-Tech Unit.",
    textJa:
      "九州大学未来を拓く博士人財育成プログラム (K2-SPRING) ヘルステックユニット 2026 年度コース候補生に採用されました。",
    href: "https://k-spring.kyushu-u.ac.jp/",
  },
];

function todayInTokyo(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function buildNews(today = todayInTokyo()): NewsItem[] {
  const items: NewsItem[] = [];

  for (const p of papers) {
    if (p.submissionDeadline && p.submissionDeadline <= today) {
      items.push({ date: p.submissionDeadline, kind: "submitted", paper: p });
    }
    if (p.notificationDate && p.notificationDate <= today) {
      if (p.status === "rejected") {
        items.push({ date: p.notificationDate, kind: "rejected", paper: p });
      } else if (p.status === "accepted" || p.status === "presented") {
        items.push({ date: p.notificationDate, kind: "accepted", paper: p });
      }
    }
    const presentationDate = p.status === "presented" ? p.statusDate ?? p.conferenceStart : undefined;
    if (presentationDate && presentationDate <= today) {
      items.push({ date: presentationDate, kind: "presented", paper: p });
    }
  }

  for (const m of milestones) {
    if (m.date <= today) items.push(m);
  }

  for (const a of applications) {
    if (a.date <= today) items.push(a);
  }

  for (const a of awards) {
    if (a.date <= today) items.push({ date: a.date, kind: "award", award: a });
  }

  for (const k of kaggleEntries) {
    if (k.status === "completed" && k.endDate && k.endDate <= today) {
      items.push({ date: k.endDate, kind: "kaggle", entry: k });
    }
  }

  items.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return KIND_PRIORITY[b.kind] - KIND_PRIORITY[a.kind];
  });

  if (items[0]) items[0].highlight = true;

  return items;
}

export const news: NewsItem[] = buildNews();

function paperNewsText(item: PaperNewsItem, lang: "en" | "ja"): string {
  if (item.kind === "presented" && item.paper.presentationNews) {
    return item.paper.presentationNews[lang];
  }
  const coreRank = item.paper.tier.startsWith("core_")
    ? ` (${tierLabel[item.paper.tier]})`
    : "";
  const v = `${item.paper.shortName}${coreRank}`;
  const titleJa = paperDisplayTitle(item.paper, "ja");
  const titleEn = paperDisplayTitle(item.paper, "en");

  if (lang === "ja") {
    switch (item.kind) {
      case "submitted":
        if (item.paper.isResubmission) return `${item.paper.fullName} に論文を再投稿しました。`;
        return `${v} に論文を投稿しました。`;
      case "accepted":
        if (titleJa) return `${v} に論文「${titleJa}」が採択されました。`;
        return `${v} に採択されました。`;
      case "rejected":
        return `${v} の査読結果が通知されました(不採択)。`;
      case "presented": {
        const venue = item.paper.venueDescriptionJa
          ? `${item.paper.venueDescriptionJa}である${v}`
          : v;
        const loc = item.paper.location ? `(${item.paper.location})` : "";
        const venueWithLocation = item.paper.locationJa
          ? `${item.paper.locationJa}にて、${venue}で`
          : `${venue}${loc} にて`;
        const title = titleJa ? `「${titleJa}」` : "";
        if (item.paper.presentationFormat === "oral") {
          const language = item.paper.presentationLanguage === "en" ? "英語で" : "";
          return `${venueWithLocation}${title ? `${title}を` : ""}${language}口頭発表しました。`;
        }
        if (item.paper.presentationFormat === "poster") {
          const language = item.paper.presentationLanguage === "en" ? "英語で" : "";
          return `${venueWithLocation}${title ? `${title}を` : ""}${language}ポスター発表しました。`;
        }
        return `${venueWithLocation}発表${title}。`;
      }
    }
  }
  switch (item.kind) {
    case "submitted":
      if (item.paper.isResubmission) return `Resubmitted a manuscript to ${item.paper.fullName}.`;
      return `Submitted to ${v}.`;
    case "accepted":
      if (titleEn) return `${v} accepted “${titleEn}”.`;
      return `${v} — paper accepted.`;
    case "rejected":
      return `${v} — paper not accepted.`;
    case "presented": {
      const loc = item.paper.location ? ` (${item.paper.location})` : "";
      const venue = item.paper.venueDescription
        ? `${v}${loc}, ${item.paper.venueDescription}`
        : `${v}${loc}`;
      const title = titleEn ? ` — ${titleEn}` : "";
      if (item.paper.presentationFormat === "oral") {
        const language = item.paper.presentationLanguage === "en" ? " in English" : "";
        return `Gave an oral presentation${language} at ${venue}${title}.`;
      }
      if (item.paper.presentationFormat === "poster") {
        const language = item.paper.presentationLanguage === "en" ? " in English" : "";
        return `Gave a poster presentation${language} at ${venue}${title}.`;
      }
      return `Presented at ${venue}${title}.`;
    }
  }
}

export function newsText(item: NewsItem, lang: "en" | "ja"): string {
  if (item.kind === "milestone" || item.kind === "application") {
    return lang === "ja" ? item.textJa : item.textEn;
  }
  if (item.kind === "kaggle") {
    const e = item.entry;
    const series = e.series ?? e.title;
    if (e.rank != null && e.teams != null) {
      const pct = percentile(e.rank, e.teams).toFixed(1);
      const teamsStr = e.teams.toLocaleString();
      if (lang === "ja") {
        return `Kaggle ${series} で ${e.rank} / ${teamsStr} 位（上位 ${pct}%）で終了。`;
      }
      return `Finished Kaggle ${series} at ${e.rank} / ${teamsStr} (top ${pct}%).`;
    }
    return lang === "ja" ? `Kaggle ${series} に参加。` : `Entered Kaggle ${series}.`;
  }
  if (item.kind === "award") {
    const a = item.award;
    if (lang === "ja") {
      return `${a.venueJa} の ${a.nameJa}。発表題目「${a.title}」。`;
    }
    return `${a.name} at ${a.venue} for “${a.title}”.`;
  }
  return paperNewsText(item, lang);
}

export function newsHref(item: NewsItem): string | undefined {
  if (item.kind === "milestone" || item.kind === "application") return item.href;
  if (item.kind === "kaggle") return item.entry.href;
  if (item.kind === "award") return item.award.href;
  return item.paper.href;
}

export function newsLinks(item: NewsItem, lang: "en" | "ja") {
  if (item.kind === "milestone") {
    return item.links?.map((link) => ({
      href: link.href,
      label: lang === "ja" ? link.labelJa ?? link.label : link.label,
    }));
  }
  if (item.kind === "presented") return paperResources(item.paper, lang);
  return undefined;
}
