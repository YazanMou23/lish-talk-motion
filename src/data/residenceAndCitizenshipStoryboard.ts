/**
 * LISH.TALK Sample Storyboard — الإقامة والجنسية في ألمانيا
 *
 * Visual architecture demonstration (NOT legal advice).
 *
 * FACTUAL & ASSET POLICY:
 * - Contains zero invented eligibility periods, legal requirements, exceptions,
 *   or unverified legal claims.
 * - All official source fields and photographic cutout `publicPath` fields are
 *   kept configurable so verified German official references and transparent
 *   PNG/WebP cutouts can be attached later without modifying scene components.
 *
 * Timeline summary (30 FPS, Vertical 1080x1920):
 * - 9 scenes covering all 8 scene categories
 * - Total duration: 1,080 frames = 36.0 seconds
 */

import {
  getTotalDurationInFrames,
  type StoryboardConfig,
} from "../scenes/types";

export const RESIDENCE_AND_CITIZENSHIP_STORYBOARD: StoryboardConfig = {
  id: "residence-and-citizenship-germany",
  title: "الإقامة والجنسية في ألمانيا",
  subtitle: "شو الفرق بين الإقامة والجنسية؟ وشو لازم تعرف قبل ما تفكر بالتقديم؟",
  fps: 30,
  layoutProfile: "vertical",
  scenes: [
    // Scene 1 — Hook (0–119, 4.0s)
    {
      id: "scene-1-hook",
      type: "hook",
      layout: "dual-cutout",
      durationInFrames: 120,
      eyebrow: "الإقامة والجنسية في ألمانيا",
      headline: "عايش بألمانيا؟ في فرق كبير بين الإقامة والجنسية!",
      supportingText:
        "شو الفرق بين الإقامة والجنسية؟ وشو لازم تعرف قبل ما تفكر بالتقديم؟",
      emphasis: {
        phrases: ["الإقامة والجنسية"],
        variant: "marker",
      },
      background: {
        color: "canvas",
        textureIntensity: 0.34,
        textureSeed: 11,
      },
      asset: {
        id: "german-residence-permit-cutout",
        label: "German residence document transparent cutout (PNG/WebP)",
        caption: "وثيقة الإقامة (مساحة صورة مقصوصة)",
        kind: "document",
        rotation: 2.5,
      },
      secondaryAsset: {
        id: "german-passport-cutout",
        label: "German passport transparent cutout (PNG/WebP)",
        caption: "جواز السفر الألماني (مساحة صورة مقصوصة)",
        kind: "document",
        rotation: -2.8,
      },
    },

    // Scene 2 — Question (120–239, 4.0s)
    {
      id: "scene-2-question",
      type: "question",
      layout: "split-layers",
      durationInFrames: 120,
      eyebrow: "السؤال الأساسي",
      premise: "كثير من الناس بيخلطوا بين حق الإقامة وبين حمل الجنسية.",
      headline: "بس هل الإقامة معناها إنك صرت مواطن ألماني؟",
      emphasis: {
        phrases: ["مواطن ألماني"],
        variant: "underline",
      },
      contrastLabel: "خلينا نوضح الفرق بين المفهومين خطوة بخطوة.",
      background: {
        color: "canvas",
        textureIntensity: 0.3,
        textureSeed: 23,
      },
    },

    // Scene 3 — Explanation: Residence (240–374, 4.5s)
    {
      id: "scene-3-explanation-residence",
      type: "explanation",
      layout: "cutout-below",
      durationInFrames: 135,
      eyebrow: "أولاً: الإقامة",
      headline: "الإقامة بتحدد حقك في العيش بألمانيا وفق نوع التصريح وشروطه.",
      supportingText:
        "كل تصريح إقامة له غرض محدد وإطار تنظيمي خاص فيه يحدد تفاصيل وضعك القانوني.",
      emphasis: {
        phrases: ["نوع التصريح وشروطه"],
        variant: "marker",
      },
      keyPoints: [
        "ترتبط الإقامة بالتصريح الممنوح والغرض منه.",
        "تختلف التفاصيل والشروط باختلاف نوع الإقامة.",
      ],
      background: {
        color: "canvas",
        textureIntensity: 0.32,
        textureSeed: 37,
      },
      asset: {
        id: "residence-document-detail-cutout",
        label: "German residence permit close-up cutout (PNG/WebP)",
        caption: "تصريح الإقامة — مساحة لأصل فوتوغرافي مقصوص",
        kind: "document",
        rotation: -1.6,
      },
    },

    // Scene 4 — Comparison (375–524, 5.0s)
    {
      id: "scene-4-comparison",
      type: "comparison",
      layout: "editorial-diptych",
      durationInFrames: 150,
      eyebrow: "المقارنة الأساسية",
      headline: "الإقامة والجنسية مو نفس الشي.",
      supportingText: "الفرق بينهما يبدأ من طبيعة الوضع القانوني نفسه.",
      emphasis: {
        phrases: ["مو نفس الشي"],
        variant: "accent",
      },
      background: {
        color: "canvas",
        textureIntensity: 0.3,
        textureSeed: 49,
      },
      primaryItem: {
        badge: "الإقامة",
        title: "تصريح للعيش",
        description:
          "إطار ينظم إقامتك في ألمانيا بناءً على نوع التصريح وشروطه المعتمدة.",
        points: [
          "مرتبطة بنوع التصريح",
          "تخضع لشروط الإقامة المعمول بها",
        ],
        accentColor: "accent",
        asset: {
          id: "comparison-residence-slot",
          label: "Residence permit cutout (PNG/WebP)",
          kind: "document",
          rotation: 1.5,
        },
      },
      secondaryItem: {
        badge: "الجنسية",
        title: "صفة المواطنة",
        description:
          "انتماء قانوني كامل كمواطن ألماني يترتب عليه إطار مختلف من الحقوق والمسؤوليات.",
        points: [
          "صفة المواطنة الألمانية",
          "حقوق ومسؤوليات مختلفة",
        ],
        accentColor: "logo",
        asset: {
          id: "comparison-passport-slot",
          label: "German passport cutout (PNG/WebP)",
          kind: "document",
          rotation: -1.5,
        },
      },
    },

    // Scene 5 — Explanation: Citizenship (525–659, 4.5s)
    {
      id: "scene-5-explanation-citizenship",
      type: "explanation",
      layout: "dual-cutout-collage",
      durationInFrames: 135,
      eyebrow: "ثانياً: الجنسية",
      headline:
        "الجنسية بتعني اكتساب صفة المواطن الألماني، وبتترتب عليها حقوق ومسؤوليات مختلفة.",
      emphasis: {
        phrases: ["صفة المواطن الألماني"],
        variant: "marker",
      },
      keyPoints: [
        "الجنسية تختلف جوهرياً عن مجرد حمل تصريح إقامة.",
        "إجراءات التجنّس تخضع لمعايير رسمية تحددها الجهات المختصة.",
      ],
      background: {
        color: "canvas",
        textureIntensity: 0.32,
        textureSeed: 61,
      },
      asset: {
        id: "citizenship-passport-cutout",
        label: "German passport transparent cutout (PNG/WebP)",
        caption: "جواز السفر (مساحة أصل مقصوص)",
        kind: "document",
        rotation: 2.2,
      },
      secondaryAsset: {
        id: "citizenship-certificate-cutout",
        label: "Citizenship certificate transparent cutout (PNG/WebP)",
        caption: "شهادة التجنيس (مساحة أصل مقصوص)",
        kind: "document",
        rotation: -2.4,
      },
    },

    // Scene 6 — Statistics: Conceptual 2-status visual anchor (660–764, 3.5s)
    {
      id: "scene-6-statistics",
      type: "statistics",
      layout: "hero-figure",
      durationInFrames: 105,
      eyebrow: "تذكّر الصورة الكاملة",
      headline: "نقطة البداية قبل أي خطوة",
      statValue: 2,
      statLabel: "وضعان قانونيان مختلفان: الإقامة والتجنّس",
      numeralSystem: "western",
      supportingText:
        "لكل مسار إجراءاته وشروطه الرسمية الخاصة — لذلك لا يمكن التعامل معهما كخطوة واحدة.",
      background: {
        color: "canvas",
        textureIntensity: 0.3,
        textureSeed: 73,
      },
    },

    // Scene 7 — Warning / Important note (765–884, 4.0s)
    {
      id: "scene-7-warning",
      type: "warning",
      layout: "torn-banner",
      durationInFrames: 120,
      warningLabel: "ملاحظة مهمة قبل التقديم",
      headline: "مو كل شخص عنده إقامة بيكون مستوفي شروط التجنّس.",
      supportingText:
        "وجود الإقامة وحده لا يعني استيفاء المتطلبات تلقائياً؛ تقييم الأهلية يعتمد على القوانين السارية وحالة كل متقدم.",
      detailNote:
        "تأكد دائماً من الشروط المحدثة لدى الجهة الرسمية المختصة قبل اتخاذ أي قرار.",
      background: {
        color: "canvas",
        textureIntensity: 0.34,
        textureSeed: 89,
      },
    },

    // Scene 8 — Source (885–989, 3.5s)
    {
      id: "scene-8-source",
      type: "source",
      layout: "archival-sheet",
      durationInFrames: 105,
      eyebrow: "المصادر الرسمية",
      headline: "الشروط والتفاصيل لازم تتأكد منها من المصادر الرسمية الألمانية.",
      supportingText:
        "القوانين والتعليمات قد تتحدث بمرور الوقت — اعتمد دائماً على البوابات الحكومية الرسمية.",
      sources: [
        {
          name: "الجهة الرسمية الألمانية المختصة بالهجرة والتجنّس (قابل للتحديث)",
          url: "[official-german-authority-url]",
          note: "مساحة مخصصة لإدراج اسم الجهة والرابط الرسمي المعتمد بعد المراجعة.",
        },
        {
          name: "دائرة التجنّس المحلية في مدينتك أو ولايتك (Einbürgerungsbehörde)",
          url: "[local-authority-portal-url]",
          note: "لمراجعة الإجراءات والمستندات المطلوبة بحسب مكان السكن.",
        },
      ],
      disclaimer:
        "هذا العرض نموذج توضيحي لبنية المشاهد ولا يشكّل استشارة قانونية. تُحدّث المصادر والروابط الرسمية قبل النشر.",
      background: {
        color: "canvas",
        textureIntensity: 0.28,
        textureSeed: 103,
      },
    },

    // Scene 9 — Outro (990–1079, 3.0s)
    {
      id: "scene-9-outro",
      type: "outro",
      layout: "collage-finale",
      durationInFrames: 90,
      eyebrow: "الخلاصة",
      headline: "افهم وضعك أولاً، وتأكد من الشروط قبل ما تقدم.",
      supportingText: "خطوة واضحة مبنية على معلومة رسمية توفر عليك الوقت والجهد.",
      ctaText: "تابع LISH.TALK لمزيد من الشروحات الواضحة عن الحياة في ألمانيا",
      brandName: "LISH.TALK",
      emphasis: {
        phrases: ["افهم وضعك أولاً"],
        variant: "underline",
      },
      background: {
        color: "canvas",
        textureIntensity: 0.34,
        textureSeed: 127,
      },
    },
  ],
};

export const RESIDENCE_AND_CITIZENSHIP_TOTAL_FRAMES = getTotalDurationInFrames(
  RESIDENCE_AND_CITIZENSHIP_STORYBOARD.scenes,
);
