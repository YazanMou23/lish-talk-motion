import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import {
  BORDER_WIDTHS,
  BRAND_COLORS,
  DEFAULT_TEXT_DIRECTION,
  PRIMARY_LAYOUT_PROFILE,
  RADII,
  SEMANTIC_COLORS,
  SPACING,
  useBrandFonts,
} from "../brand";
import {
  BodyText,
  Headline,
  HighlightText,
  HookText,
  SourceText,
  StatLabel,
  StatNumber,
  Subheadline,
  SupportingText,
} from "../components/typography";

export const TYPOGRAPHY_TEST_COMPOSITION_ID = "TypographyTest";

/**
 * Static layout specimen for validating the LISH.TALK Arabic-first typography
 * hierarchy, bidi mixed-language isolation, numeral styles, and vertical
 * 1080x1920 safe areas in Remotion Studio.
 *
 * NOTE: Copy is intentionally non-factual sample text about everyday life in
 * Germany for visual typography verification only.
 */
export const TypographyTestScreen: React.FC = () => {
  const layout = PRIMARY_LAYOUT_PROFILE;
  const fontSnapshot = useBrandFonts();

  return (
    <AbsoluteFill
      dir={DEFAULT_TEXT_DIRECTION}
      style={{
        backgroundColor: SEMANTIC_COLORS.background.canvas,
        color: SEMANTIC_COLORS.text.primary,
        overflow: "hidden",
      }}
    >
      {/* Top-left diagnostic meta strip (strictly clear of the reserved top-right logo area) */}
      <div
        style={{
          position: "absolute",
          top: layout.safeArea.top,
          left: layout.safeArea.left,
          height: layout.logoArea.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: SPACING[1],
        }}
      >
        <SupportingText
          direction="ltr"
          align="left"
          fontSize={20}
          color="muted"
          maxWidth={layout.contentWidth - layout.logoArea.width - SPACING[6]}
          style={{ letterSpacing: "0.06em", textTransform: "uppercase" }}
        >
          LISH.TALK · Typography Specimen (1080×1920)
        </SupportingText>
        <SupportingText
          direction="ltr"
          align="left"
          fontSize={18}
          color="muted"
          maxWidth={layout.contentWidth - layout.logoArea.width - SPACING[6]}
        >
          {`Fonts: ${fontSnapshot.status} (${fontSnapshot.usingFallback ? "system fallback active" : "local loaded"})`}
        </SupportingText>
      </div>

      {/* Primary content container — begins below reserved logo band and clears 320px bottom safe area */}
      <div
        style={{
          position: "absolute",
          top: layout.logoArea.contentTopOffset,
          right: layout.safeArea.right,
          left: layout.safeArea.left,
          width: layout.contentWidth,
          maxHeight: layout.primaryContentHeight,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {/* 1. Eyebrow + Large Arabic Hook */}
        <div style={{ display: "flex", flexDirection: "column", gap: SPACING[3] }}>
          <SupportingText fontSize={26} color="accent">
            اختبار نظام الطباعة — الحياة اليومية في ألمانيا
          </SupportingText>
          <HookText fontSize={68} lineHeight={1.18}>
            لماذا تبدو الأوراق اليومية في ألمانيا معقّدة في البداية؟
          </HookText>
        </div>

        {/* Structural editorial rule */}
        <div
          style={{
            width: "100%",
            height: BORDER_WIDTHS.regular,
            backgroundColor: SEMANTIC_COLORS.border.medium,
          }}
        />

        {/* 2. Two-line Arabic Headline */}
        <Headline fontSize={50} lineHeight={1.24}>
          {"من تسجيل العنوان إلى بطاقة المواصلات\nقراءة واضحة للتفاصيل اليومية"}
        </Headline>

        {/* 3. Arabic Body Text with Highlighted Arabic Phrase */}
        <BodyText fontSize={32} lineHeight={1.65}>
          {"عند الانتقال إلى مدينة جديدة، يصبح "}
          <HighlightText variant="marker">ترتيب الخطوات والمواعيد</HighlightText>
          {" وسيلة بسيطة لتخفيف التوتر أثناء التعامل مع المعاملات والمواصلات اليومية."}
        </BodyText>

        {/* 4. Mixed Arabic + English / German in One Line */}
        <div
          style={{
            backgroundColor: SEMANTIC_COLORS.background.surface,
            border: `${BORDER_WIDTHS.regular}px solid ${SEMANTIC_COLORS.border.subtle}`,
            borderRight: `${BORDER_WIDTHS.accentBar}px solid ${BRAND_COLORS.accentRed}`,
            borderRadius: RADII.md,
            padding: `${SPACING[6]}px ${SPACING[8]}px`,
            display: "flex",
            flexDirection: "column",
            gap: SPACING[3],
          }}
        >
          <Subheadline fontSize={30} color="primary">
            اختبار النص المختلط في سطر واحد
          </Subheadline>
          <BodyText variant="emphasis" fontSize={30} lineHeight={1.55}>
            في الحياة اليومية قد تقرأ عبارات مثل Anmeldung و City Registration و
            DB Navigator داخل جملة عربية واحدة.
          </BodyText>
        </div>

        {/* 5. Large Statistic + Western & Arabic-Indic Numerals */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: SPACING[6],
            width: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: SEMANTIC_COLORS.background.surfaceElevated,
              border: `${BORDER_WIDTHS.regular}px solid ${SEMANTIC_COLORS.border.subtle}`,
              borderRadius: RADII.md,
              padding: `${SPACING[6]}px ${SPACING[6]}px`,
              display: "flex",
              flexDirection: "column",
              gap: SPACING[3],
            }}
          >
            <StatNumber
              variant="hero"
              fontSize={92}
              color="accent"
              value="14"
              suffix="+"
              numeralSystem="western"
            />
            <StatLabel fontSize={26} color="primary">
              نموذج رقم إحصائي كبير
            </StatLabel>
            <SupportingText fontSize={22} color="muted">
              أرقام غربية: 14 · 08:30 · 2026
            </SupportingText>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: SEMANTIC_COLORS.background.surfaceElevated,
              border: `${BORDER_WIDTHS.regular}px solid ${SEMANTIC_COLORS.border.subtle}`,
              borderRadius: RADII.md,
              padding: `${SPACING[6]}px ${SPACING[6]}px`,
              display: "flex",
              flexDirection: "column",
              gap: SPACING[3],
            }}
          >
            <StatNumber
              variant="figure"
              fontSize={92}
              color="primary"
              value="08:30"
              numeralSystem="arabic-indic"
            />
            <StatLabel fontSize={26} color="primary">
              أرقام عربية-هندية
            </StatLabel>
            <SupportingText fontSize={22} color="muted">
              مثال عرض: ١٤ يوماً · ١٢ محطة · ٢٠٢٦
            </SupportingText>
          </div>
        </div>

        {/* 6. Source / Citation Line */}
        <div
          style={{
            paddingTop: SPACING[4],
            borderTop: `${BORDER_WIDTHS.hairline}px solid ${SEMANTIC_COLORS.border.subtle}`,
          }}
        >
          <SourceText prefix="المصدر:" fontSize={24} lineHeight={1.45}>
            نص تجريبي لاختبار نظام الطباعة والهوامش في LISH.TALK — لا يمثل بيانات
            أو إحصائيات فعلية.
          </SourceText>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const TypographyTestComposition: React.FC = () => {
  return (
    <Composition
      id={TYPOGRAPHY_TEST_COMPOSITION_ID}
      component={TypographyTestScreen}
      durationInFrames={150}
      fps={30}
      width={PRIMARY_LAYOUT_PROFILE.width}
      height={PRIMARY_LAYOUT_PROFILE.height}
    />
  );
};
