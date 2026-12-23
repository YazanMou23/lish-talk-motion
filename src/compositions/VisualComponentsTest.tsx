import React from "react";
import { Composition } from "remotion";
import {
  PRIMARY_LAYOUT_PROFILE,
  SPACING,
  useBrandFonts,
} from "../brand";
import {
  Arrow,
  BodyText,
  Circle,
  ComparisonCard,
  Divider,
  InfoCard,
  Line,
  PaperBackground,
  PaperCutout,
  PaperLayer,
  PaperSurface,
  QuoteCard,
  Rectangle,
  RoundedRectangle,
  StatisticCard,
  Subheadline,
  SupportingText,
  TornPaperEdge,
} from "../components";

export const VISUAL_COMPONENTS_TEST_COMPOSITION_ID = "VisualComponentsTest";

/**
 * Static visual system showcase composition for inspecting LISH.TALK paper
 * backgrounds, surfaces, geometric shapes, editorial cards, paper layers,
 * cutouts, and torn edges within the vertical 1080x1920 safe areas.
 *
 * NOTE: All copy is non-factual sample text for visual layout verification.
 */
export const VisualComponentsTestScreen: React.FC = () => {
  const layout = PRIMARY_LAYOUT_PROFILE;
  useBrandFonts();

  return (
    <PaperBackground color="canvas" textureIntensity={0.34} vignette fullFrame>
      {/* Top-left diagnostic header (strictly clear of the reserved top-right logo zone) */}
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
          LISH.TALK · Visual Components (1080×1920)
        </SupportingText>
        <SupportingText
          direction="ltr"
          align="left"
          fontSize={18}
          color="muted"
          maxWidth={layout.contentWidth - layout.logoArea.width - SPACING[6]}
        >
          Phase 4 — Paper · Shapes · Cards · Cutouts
        </SupportingText>
      </div>

      {/* Primary content area: starts below logo band (208px) and clears bottom safe area (320px) */}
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
          gap: SPACING[5],
        }}
      >
        {/* 1. Paper Surfaces + Geometric Shapes */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: SPACING[4],
            alignItems: "stretch",
          }}
        >
          {/* Paper surface tones */}
          <PaperSurface
            color="surface"
            padding={4}
            radius="md"
            borderColor="subtle"
            style={{ flex: 1 }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[3],
              }}
            >
              <SupportingText fontSize={20} color="muted" maxWidth="100%">
                درجات الورق (PaperSurface)
              </SupportingText>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: SPACING[2],
                }}
              >
                <PaperSurface
                  color="canvas"
                  padding={3}
                  radius="sm"
                  borderColor="medium"
                  style={{ flex: 1 }}
                >
                  <SupportingText
                    align="center"
                    fontSize={16}
                    color="primary"
                    maxWidth="100%"
                  >
                    ورق
                  </SupportingText>
                </PaperSurface>
                <PaperSurface
                  color="surfaceElevated"
                  padding={3}
                  radius="sm"
                  borderColor="medium"
                  style={{ flex: 1 }}
                >
                  <SupportingText
                    align="center"
                    fontSize={16}
                    color="primary"
                    maxWidth="100%"
                  >
                    فاتح
                  </SupportingText>
                </PaperSurface>
                <PaperSurface
                  color="inverse"
                  padding={3}
                  radius="sm"
                  borderColor="strong"
                  textureIntensity={0.08}
                  style={{ flex: 1 }}
                >
                  <SupportingText
                    align="center"
                    fontSize={16}
                    color="onDark"
                    maxWidth="100%"
                  >
                    حبر
                  </SupportingText>
                </PaperSurface>
              </div>
            </div>
          </PaperSurface>

          {/* Geometric shapes */}
          <PaperSurface
            color="surfaceElevated"
            padding={4}
            radius="md"
            borderColor="subtle"
            style={{ flex: 1.25 }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[3],
              }}
            >
              <SupportingText fontSize={20} color="muted" maxWidth="100%">
                الأشكال الهندسية (Shapes)
              </SupportingText>
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: SPACING[3],
                }}
              >
                <Circle size={44} fill="accent" stroke="ink" strokeWidth="regular" />
                <Rectangle width={54} height={40} fill="ink" />
                <RoundedRectangle
                  width={76}
                  height={40}
                  radius="sm"
                  fill="paper"
                  stroke="accent"
                  strokeWidth="medium"
                />
                <Line length={54} color="strong" thickness="medium" dashed />
                <Arrow direction="left" length={64} headSize={16} color="accent" />
              </div>
              <Divider variant="accent" color="medium" thickness="regular" />
            </div>
          </PaperSurface>
        </div>

        {/* 2. InfoCard */}
        <InfoCard
          eyebrow="بطاقة معلومات — InfoCard"
          title="تصميم تحريري منظّم على ورق دافئ"
          accentBar
          accentColor="accent"
          padding={5}
          footer="نص تجريبي — لا يمثل معلومة أو إحصائية فعلية"
        >
          تجمع البطاقة بين أسطح الورق المتدرجة ونظام الطباعة العربي لتقديم الأفكار
          بوضوح ضمن الهوامش الآمنة.
        </InfoCard>

        {/* 3. QuoteCard + StatisticCard */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: SPACING[5],
            alignItems: "stretch",
          }}
        >
          <QuoteCard
            author="نموذج اقتباس تحريري"
            source="QuoteCard · عينة عرض"
            padding={5}
            style={{ flex: 1.25 }}
          >
            الوضوح البصري يجعل المعلومة اليومية أسهل للفهم والتذكر من النظرة
            الأولى.
          </QuoteCard>

          <StatisticCard
            value="24"
            suffix="+"
            label="نموذج رقم تجريبي"
            description="StatisticCard · أرقام واضحة"
            statSize={84}
            padding={5}
            style={{ flex: 0.9 }}
          />
        </div>

        {/* 4. ComparisonCard */}
        <ComparisonCard
          header="بطاقة مقارنة — ComparisonCard"
          padding={5}
          primary={{
            badge: "النموذج أ",
            title: "تدرّج بصري واضح",
            accentColor: "accent",
            content: "عناصر متوازنة بهوامش ثابتة تسهل القراءة السريعة على الهاتف.",
          }}
          secondary={{
            badge: "النموذج ب",
            title: "ازدحام في التفاصيل",
            accentColor: "ink",
            content: "مسافات غير موحدة تشتت الانتباه عن الرسالة الأساسية.",
          }}
        />

        {/* 5. PaperLayer + PaperCutout + TornPaperEdge */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: SPACING[5],
            alignItems: "stretch",
          }}
        >
          {/* Layered paper sheets */}
          <PaperLayer
            color="surfaceElevated"
            backingColor="ink"
            backingOffsetX={SPACING[2]}
            backingOffsetY={SPACING[2]}
            rotation={-0.6}
            padding={5}
            style={{ flex: 1 }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: SPACING[2],
              }}
            >
              <SupportingText fontSize={20} color="accent" maxWidth="100%">
                PaperLayer
              </SupportingText>
              <Subheadline fontSize={28} maxWidth="100%">
                طبقات ورقية متراكبة
              </Subheadline>
              <BodyText fontSize={22} color="secondary" maxWidth="100%">
                ورقة أمامية بإزاحة خلفية ثابتة وزاوية خفيفة دون عشوائية.
              </BodyText>
            </div>
          </PaperLayer>

          {/* Torn paper cutout + standalone torn edge strip */}
          <div
            style={{
              flex: 1.15,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: SPACING[3],
            }}
          >
            <PaperCutout
              edges={["top", "bottom"]}
              color="surfaceElevated"
              padding={4}
              tearDepth={10}
              segments={34}
              seed={101}
              shadow="crisp"
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: SPACING[1],
                }}
              >
                <SupportingText fontSize={20} color="accent" maxWidth="100%">
                  PaperCutout
                </SupportingText>
                <BodyText fontSize={22} color="primary" maxWidth="100%">
                  قصاصة ورقية بحواف ممزّقة حتمية المسار (Deterministic SVG/CSS).
                </BodyText>
              </div>
            </PaperCutout>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <PaperSurface
                color="surface"
                padding={3}
                radius="none"
                borderWidth="none"
                textureIntensity={0.14}
              >
                <SupportingText fontSize={19} color="muted" maxWidth="100%">
                  TornPaperEdge — حافة ورقية سفلية مستقلة
                </SupportingText>
              </PaperSurface>
              <TornPaperEdge
                edge="bottom"
                color="surface"
                thickness={22}
                amplitude={12}
                segments={42}
                seed={77}
                strokeColor="medium"
                strokeWidth="hairline"
              />
            </div>
          </div>
        </div>
      </div>
    </PaperBackground>
  );
};

export const VisualComponentsTestComposition: React.FC = () => {
  return (
    <Composition
      id={VISUAL_COMPONENTS_TEST_COMPOSITION_ID}
      component={VisualComponentsTestScreen}
      durationInFrames={150}
      fps={30}
      width={PRIMARY_LAYOUT_PROFILE.width}
      height={PRIMARY_LAYOUT_PROFILE.height}
    />
  );
};
