import * as React from "react";
import { Image as ImageIcon } from "lucide-react";
import {
  CATEGORY_TABS,
  DEFAULT_PORTFOLIO_CONFIG,
  type PortfolioConfig,
  SPREADS,
  type SpreadId,
} from "../types/portfolio";

const SETTLE_MS = 460;
const COMPLETE_THRESHOLD = 0.28;
let topZ = 35;

function DraggableSticker({
  children,
  rotate = 0,
  style,
}: {
  children: React.ReactNode;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [dragging, setDragging] = React.useState(false);
  const [z, setZ] = React.useState<number | undefined>(
    typeof style?.zIndex === "number" ? style.zIndex : undefined
  );
  const startRef = React.useRef<{
    px: number;
    py: number;
    ox: number;
    oy: number;
  } | null>(null);

  return (
    <div
      data-draggable-sticker="true"
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        topZ += 1;
        setZ(topZ);
        startRef.current = {
          px: e.clientX,
          py: e.clientY,
          ox: offset.x,
          oy: offset.y,
        };
        setDragging(true);
      }}
      onPointerMove={(e) => {
        if (!startRef.current) return;
        e.stopPropagation();
        setOffset({
          x: startRef.current.ox + (e.clientX - startRef.current.px),
          y: startRef.current.oy + (e.clientY - startRef.current.py),
        });
      }}
      onPointerUp={(e) => {
        if (!startRef.current) return;
        e.stopPropagation();
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        startRef.current = null;
        setDragging(false);
      }}
      onPointerCancel={(e) => {
        if (!startRef.current) return;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        startRef.current = null;
        setDragging(false);
      }}
      style={{
        ...style,
        zIndex: z,
        touchAction: "none",
        cursor: dragging ? "grabbing" : "grab",
        userSelect: "none",
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${
          dragging ? rotate * 0.35 : rotate
        }deg) scale(${dragging ? 1.04 : 1})`,
        transition: dragging
          ? "none"
          : "transform 200ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
}

function TapedPlate({
  src,
  title,
  tint,
  compact = false,
  rotate = 1.4,
}: {
  src: string;
  title: string;
  tint: string;
  compact?: boolean;
  rotate?: number;
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  React.useEffect(() => {
    setImgFailed(false);
  }, [src]);

  return (
    <DraggableSticker
      rotate={rotate}
      style={{
        width: "100%",
        maxWidth: compact ? 248 : 290,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          paddingTop: compact ? 7 : 9,
          paddingRight: compact ? 7 : 9,
          paddingBottom: compact ? 13 : 18,
          paddingLeft: compact ? 7 : 9,
          borderRadius: 4,
          boxShadow: "0 14px 26px -10px rgba(20,24,36,0.34)",
          position: "relative",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: -9,
            left: "50%",
            transform: "translateX(-50%) rotate(-3deg)",
            width: compact ? 58 : 68,
            height: compact ? 14 : 16,
            background: "rgba(247,240,219,0.88)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.14)",
          }}
        />
        {src && !imgFailed ? (
          <img
            src={src}
            alt={title}
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              maxHeight: compact ? "24vh" : "34vh",
              objectFit: "cover",
              display: "block",
              borderRadius: 2,
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              aspectRatio: "4 / 3",
              maxHeight: compact ? "24vh" : "34vh",
              background: tint,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              fontFamily: "'Fraunces', Georgia, serif",
              color: "#3F3F46",
              fontSize: 13,
              borderRadius: 2,
            }}
          >
            <ImageIcon className="w-5 h-5 opacity-60" />
            <span>{title}</span>
          </div>
        )}
        <div
          style={{
            marginTop: compact ? 5 : 7,
            fontSize: 12,
            fontWeight: 600,
            color: "#18181B",
            fontFamily: "'Fraunces', Georgia, serif",
          }}
        >
          {title}
        </div>
      </div>
    </DraggableSticker>
  );
}

function PageFolio({
  number,
  align,
}: {
  number: string;
  align: "left" | "right";
}) {
  return (
    <div
      style={{
        fontSize: 11,
        fontVariantNumeric: "tabular-nums",
        color: "rgba(24,24,27,0.45)",
        textAlign: align,
        marginTop: "auto",
        paddingTop: 8,
      }}
    >
      {number}
    </div>
  );
}

export interface SketchbookPortfolioProps extends Partial<PortfolioConfig> {
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  navigationSignal?: { target: number; seq: number } | null;
}

export default function SketchbookPortfolio({
  studioName = DEFAULT_PORTFOLIO_CONFIG.studioName,
  editorialImage = DEFAULT_PORTFOLIO_CONFIG.editorialImage,
  editorialTitle = DEFAULT_PORTFOLIO_CONFIG.editorialTitle,
  editorialNote = DEFAULT_PORTFOLIO_CONFIG.editorialNote,
  editorialSecondImage = DEFAULT_PORTFOLIO_CONFIG.editorialSecondImage,
  editorialSecondTitle = DEFAULT_PORTFOLIO_CONFIG.editorialSecondTitle,
  editorialSecondNote = DEFAULT_PORTFOLIO_CONFIG.editorialSecondNote,
  graphicsImage = DEFAULT_PORTFOLIO_CONFIG.graphicsImage,
  graphicsTitle = DEFAULT_PORTFOLIO_CONFIG.graphicsTitle,
  graphicsNote = DEFAULT_PORTFOLIO_CONFIG.graphicsNote,
  photographyImage = DEFAULT_PORTFOLIO_CONFIG.photographyImage,
  photographyTitle = DEFAULT_PORTFOLIO_CONFIG.photographyTitle,
  photographyNote = DEFAULT_PORTFOLIO_CONFIG.photographyNote,
  illustrationImage = DEFAULT_PORTFOLIO_CONFIG.illustrationImage,
  illustrationTitle = DEFAULT_PORTFOLIO_CONFIG.illustrationTitle,
  illustrationNote = DEFAULT_PORTFOLIO_CONFIG.illustrationNote,
  typographyImage = DEFAULT_PORTFOLIO_CONFIG.typographyImage,
  typographyTitle = DEFAULT_PORTFOLIO_CONFIG.typographyTitle,
  typographyNote = DEFAULT_PORTFOLIO_CONFIG.typographyNote,
  backgroundColor = DEFAULT_PORTFOLIO_CONFIG.backgroundColor,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  navigationSignal,
}: SketchbookPortfolioProps) {
  const [internalIndex, setInternalIndex] = React.useState(0);
  const activeIndex = controlledIndex ?? internalIndex;
  const setActiveIndex = React.useCallback(
    (next: number) => {
      setInternalIndex(next);
      onActiveIndexChange?.(next);
    },
    [onActiveIndexChange]
  );

  const [stage, setStage] = React.useState({ width: 1200, height: 760 });
  const [typeSample, setTypeSample] = React.useState("Form follows feeling");
  const [flip, setFlip] = React.useState<{
    from: number;
    to: number;
    dir: "next" | "prev";
    progress: number;
    isDragging: boolean;
    isSettling: boolean;
  } | null>(null);
  const [portraitDragX, setPortraitDragX] = React.useState(0);
  const [portraitDragging, setPortraitDragging] = React.useState(false);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const bookRef = React.useRef<HTMLDivElement | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const dragRef = React.useRef<{
    id: number;
    startX: number;
    lastX: number;
    lastTime: number;
    dir: "next" | "prev";
    width: number;
    moved: boolean;
  } | null>(null);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setStage({ width: r.width, height: r.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isDesktop = stage.width >= 820 && stage.width >= stage.height * 0.92;
  const isTabletPortrait = !isDesktop && stage.width >= 580;

  const desktopW = Math.round(
    Math.min(
      940,
      Math.max(520, stage.width - 210),
      Math.max(360, stage.height - 96) * 1.6
    )
  );
  const desktopH = Math.round(
    Math.min(590, Math.max(360, stage.height - 96), desktopW / 1.56)
  );

  const tabOffset = isTabletPortrait ? 84 : 38;
  const portraitW = Math.round(
    Math.min(
      isTabletPortrait ? 660 : 520,
      Math.max(260, stage.width - tabOffset - 16)
    )
  );
  const portraitH = Math.round(
    Math.min(isTabletPortrait ? 760 : 680, Math.max(380, stage.height - 88))
  );

  const goTo = React.useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(SPREADS.length - 1, target));
      if (next === activeIndex || flip?.isSettling) return;
      if (!isDesktop) {
        setActiveIndex(next);
        return;
      }
      const dir: "next" | "prev" = next > activeIndex ? "next" : "prev";
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setFlip({
        from: activeIndex,
        to: next,
        dir,
        progress: 0,
        isDragging: false,
        isSettling: true,
      });
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          setFlip((p) => (p ? { ...p, progress: 1 } : null))
        )
      );
      timerRef.current = window.setTimeout(() => {
        setActiveIndex(next);
        setFlip(null);
      }, SETTLE_MS);
    },
    [activeIndex, flip?.isSettling, isDesktop, setActiveIndex]
  );

  React.useEffect(() => {
    if (!navigationSignal) return;
    goTo(navigationSignal.target);
  }, [navigationSignal, goTo]);

  const isInteractive = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    Boolean(
      target.closest(
        'button, a, input, textarea, label, [data-draggable-sticker="true"]'
      )
    );

  const onBookDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || flip?.isSettling) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (isInteractive(e.target)) return;
    const rect = bookRef.current?.getBoundingClientRect();
    if (!rect) return;
    const half = rect.width / 2;

    if (activeIndex === 0) {
      // Closed notebook sits in the right half of the frame
      if (e.clientX < rect.left + half) return;
      dragRef.current = {
        id: e.pointerId,
        startX: e.clientX,
        lastX: e.clientX,
        lastTime: performance.now(),
        dir: "next",
        width: half,
        moved: false,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    const dir: "next" | "prev" =
      e.clientX - rect.left >= half ? "next" : "prev";
    if (dir === "next" && activeIndex >= SPREADS.length - 1) return;
    if (dir === "prev" && activeIndex <= 0) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      dir,
      width: half,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onBookMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < 6) return;
    d.moved = true;
    d.lastX = e.clientX;
    d.lastTime = performance.now();
    const raw =
      d.dir === "next" ? -dx / (d.width * 1.15) : dx / (d.width * 1.15);
    setFlip({
      from: activeIndex,
      to: d.dir === "next" ? activeIndex + 1 : activeIndex - 1,
      dir: d.dir,
      progress: Math.max(0, Math.min(1, raw)),
      isDragging: true,
      isSettling: false,
    });
  };

  const onBookUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!d.moved) {
      setFlip(null);
      if (activeIndex === 0) {
        goTo(1);
      }
      return;
    }
    const dx = e.clientX - d.startX;
    const progress = Math.max(
      0,
      Math.min(
        1,
        d.dir === "next" ? -dx / (d.width * 1.15) : dx / (d.width * 1.15)
      )
    );
    const dt = Math.max(16, performance.now() - d.lastTime);
    const vx = (e.clientX - d.lastX) / dt;
    const flicked = d.dir === "next" ? vx < -0.35 : vx > 0.35;
    const complete = progress >= COMPLETE_THRESHOLD || flicked;
    const target = d.dir === "next" ? activeIndex + 1 : activeIndex - 1;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setFlip({
      from: activeIndex,
      to: target,
      dir: d.dir,
      progress: complete ? 1 : 0,
      isDragging: false,
      isSettling: true,
    });
    timerRef.current = window.setTimeout(() => {
      if (complete) setActiveIndex(target);
      setFlip(null);
    }, SETTLE_MS);
  };

  const onPortraitDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDesktop || isInteractive(e.target)) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      dir: "next",
      width: e.currentTarget.clientWidth || 340,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setPortraitDragging(true);
  };

  const onPortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) < 6) return;
    d.moved = true;
    const resist =
      (activeIndex === 0 && dx > 0) ||
      (activeIndex === SPREADS.length - 1 && dx < 0);
    setPortraitDragX(resist ? dx * 0.25 : dx);
  };

  const onPortraitUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const dx = e.clientX - d.startX;
    setPortraitDragging(false);
    setPortraitDragX(0);
    if (d.moved && Math.abs(dx) > 55) {
      goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    } else if (!d.moved && activeIndex === 0) {
      goTo(1);
    }
  };

  const renderClosedCover = (compact = false) => (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#F5F0E6",
        boxSizing: "border-box",
        padding: compact ? "22px 22px 22px 34px" : "34px 32px 30px 44px",
        background:
          "linear-gradient(155deg, #2D2926 0%, #23201D 58%, #1C1917 100%)",
        borderRadius: "4px 16px 16px 4px",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -2px 6px rgba(0,0,0,0.4)",
        overflow: "hidden",
      }}
    >
      {/* Pressed spine hinge groove */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: compact ? 18 : 22,
          background:
            "linear-gradient(90deg, #171412 0%, #2A2521 55%, #161311 88%, rgba(255,255,255,0.06) 100%)",
          borderRight: "1px solid rgba(0,0,0,0.55)",
        }}
      />

      {/* Debossed inner cover border */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 16,
          bottom: 16,
          right: 16,
          left: compact ? 30 : 36,
          border: "1px solid rgba(245,240,230,0.14)",
          borderRadius: 10,
          pointerEvents: "none",
        }}
      />

      {/* Elastic bookmark band detail on the right */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: compact ? 22 : 28,
          width: 10,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.28), #473932 25%, #372C26 75%, rgba(0,0,0,0.35))",
          boxShadow: "-2px 0 6px rgba(0,0,0,0.35)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, paddingRight: 18 }}>
        <div
          style={{
            fontSize: 12,
            letterSpacing: "0.02em",
            color: "#C5BEB2",
          }}
        >
          Archive · Vol. 04
        </div>
        <h1
          style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: compact ? 30 : 36,
            lineHeight: 1.06,
            color: "#F8F4EC",
            margin: "12px 0 12px",
            textWrap: "balance",
          }}
        >
          {studioName}
        </h1>
        <p
          style={{
            fontSize: 14,
            lineHeight: 1.55,
            color: "#B9B1A4",
            margin: 0,
            maxWidth: "28ch",
          }}
        >
          A tactile sketchbook of editorial systems, risograph graphics, 35mm
          film, ink illustration, and letterpress type.
        </p>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 12,
          paddingRight: 20,
        }}
      >
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 22,
            color: "#E2C29B",
            margin: 0,
          }}
        >
          {isDesktop ? "click or drag to open →" : "tap or swipe to open →"}
        </p>

        <DraggableSticker rotate={-4} style={{ zIndex: 30 }}>
          <div
            style={{
              background: "#FDFCF8",
              padding: "7px 13px",
              borderRadius: 7,
              boxShadow: "0 10px 22px rgba(0,0,0,0.38)",
              fontFamily: "'Caveat', cursive",
              fontSize: 19,
              color: "#E11D48",
              whiteSpace: "nowrap",
            }}
          >
            drag me anywhere!
          </div>
        </DraggableSticker>
      </div>
    </div>
  );

  const renderPage = (id: SpreadId, side: "left" | "right" | "portrait") => {
    if (id === "cover") {
      return renderClosedCover(side === "portrait");
    }

    if (id === "editorial-1") {
      const l = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div style={{ fontSize: 12, color: "#6B655B" }}>
            01 · Editorial · Spread 1 of 2
          </div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 28,
              color: "#18181B",
              margin: "10px 0",
              textWrap: "balance",
            }}
          >
            Editorial Systems
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.58,
              color: "#3F3F46",
              margin: 0,
              maxWidth: "34ch",
            }}
          >
            {editorialNote}
          </p>
          <PageFolio number="01" align="left" />
        </div>
      );
      const r = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ margin: "auto 0" }}>
            <TapedPlate
              src={editorialImage}
              title={editorialTitle}
              tint="#E7E2D8"
            />
          </div>
          <PageFolio number="02" align="right" />
        </div>
      );
      return side === "portrait" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            gap: 12,
          }}
        >
          {l}
          {r}
        </div>
      ) : side === "left" ? (
        l
      ) : (
        r
      );
    }

    if (id === "editorial-2") {
      const l = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ margin: "auto 0" }}>
            <TapedPlate
              src={editorialSecondImage}
              title={editorialSecondTitle}
              tint="#E3DDD1"
              rotate={-1.2}
            />
          </div>
          <PageFolio number="03" align="left" />
        </div>
      );
      const r = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div style={{ fontSize: 12, color: "#6B655B" }}>
            01 · Editorial · Spread 2 of 2
          </div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 28,
              color: "#18181B",
              margin: "10px 0",
              textWrap: "balance",
            }}
          >
            Monograph &amp; Rhythm
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.58,
              color: "#3F3F46",
              margin: 0,
              maxWidth: "34ch",
            }}
          >
            {editorialSecondNote}
          </p>
          <PageFolio number="04" align="right" />
        </div>
      );
      return side === "portrait" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            gap: 12,
          }}
        >
          {r}
          {l}
        </div>
      ) : side === "left" ? (
        l
      ) : (
        r
      );
    }

    if (id === "graphics") {
      const l = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div style={{ fontSize: 12, color: "#52525B" }}>02 · Graphics</div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 28,
              color: "#18181B",
              margin: "10px 0",
              textWrap: "balance",
            }}
          >
            Cut Paper &amp; Soy Ink
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.58,
              color: "#3F3F46",
              margin: 0,
              maxWidth: "34ch",
            }}
          >
            {graphicsNote}
          </p>
          <PageFolio number="05" align="left" />
        </div>
      );
      const r = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ margin: "auto 0" }}>
            <TapedPlate
              src={graphicsImage}
              title={graphicsTitle}
              tint="#EBD1AD"
            />
          </div>
          <PageFolio number="06" align="right" />
        </div>
      );
      return side === "portrait" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            gap: 12,
          }}
        >
          {l}
          {r}
        </div>
      ) : side === "left" ? (
        l
      ) : (
        r
      );
    }

    if (id === "photography") {
      const l = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          <div style={{ margin: "auto 0" }}>
            <TapedPlate
              src={photographyImage}
              title={photographyTitle}
              tint="#DCE3E8"
              rotate={-1.1}
            />
          </div>
          <PageFolio number="07" align="left" />
        </div>
      );
      const r = (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div style={{ fontSize: 12, color: "#52525B" }}>03 · Photography</div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 28,
              color: "#18181B",
              margin: "10px 0",
              textWrap: "balance",
            }}
          >
            Light &amp; 35mm Grain
          </h2>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.58,
              color: "#3F3F46",
              margin: 0,
              maxWidth: "34ch",
            }}
          >
            {photographyNote}
          </p>
          <PageFolio number="08" align="right" />
        </div>
      );
      return side === "portrait" ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            gap: 12,
          }}
        >
          {r}
          {l}
        </div>
      ) : side === "left" ? (
        l
      ) : (
        r
      );
    }

    // Final spread: Illustration (1 page left) + Typography (1 page right)
    const illustrationPage = (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          gap: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: "#8A4A5B", fontWeight: 500 }}>
            04 · Illustration
          </div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 24,
              color: "#18181B",
              margin: "6px 0",
              textWrap: "balance",
            }}
          >
            Ink &amp; Gouache
          </h2>
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.48,
              color: "#3F3F46",
              margin: 0,
              maxWidth: "34ch",
            }}
          >
            {illustrationNote}
          </p>
        </div>

        <div style={{ margin: "auto 0" }}>
          <TapedPlate
            src={illustrationImage}
            title={illustrationTitle}
            tint="#F4E5DF"
            compact
            rotate={-1.3}
          />
        </div>

        <PageFolio number="09" align="left" />
      </div>
    );

    const typographyPage = (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          gap: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 12, color: "#6B655B" }}>05 · Typography</div>
          <h2
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: 24,
              color: "#18181B",
              margin: "6px 0",
              textWrap: "balance",
            }}
          >
            Live Specimen
          </h2>
          <label htmlFor={`type-specimen-${side}`} className="sr-only">
            Type specimen text
          </label>
          <input
            id={`type-specimen-${side}`}
            value={typeSample}
            onChange={(e) => setTypeSample(e.target.value)}
            placeholder="Type to test serif..."
            style={{
              width: "100%",
              fontFamily: "'Fraunces', Georgia, serif",
              fontStyle: "italic",
              fontSize: 22,
              color: "#18181B",
              background: "transparent",
              borderTop: "none",
              borderRight: "none",
              borderLeft: "none",
              borderBottom: "1px solid rgba(24,24,27,0.25)",
              paddingBottom: 4,
              outline: "none",
            }}
          />
          <p
            style={{
              fontSize: 13,
              lineHeight: 1.48,
              color: "#4A463E",
              margin: "8px 0 0",
              maxWidth: "34ch",
            }}
          >
            {typographyNote}
          </p>
        </div>

        <div style={{ margin: "auto 0" }}>
          <TapedPlate
            src={typographyImage}
            title={typographyTitle}
            tint="#F3EEE0"
            compact
            rotate={1.2}
          />
        </div>

        <PageFolio number="10" align="right" />
      </div>
    );

    if (side === "portrait") {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            overflowY: "auto",
            gap: 20,
            paddingRight: 2,
          }}
        >
          {illustrationPage}
          <hr style={{ borderTop: "1px solid rgba(24,24,27,0.1)", borderRight: "none", borderBottom: "none", borderLeft: "none", margin: 0 }} />
          {typographyPage}
        </div>
      );
    }

    return side === "left" ? illustrationPage : typographyPage;
  };

  // Determine open fraction (0 = closed centered, 1 = open two-page spread)
  const openFraction = !flip
    ? activeIndex === 0
      ? 0
      : 1
    : flip.from === 0
      ? flip.progress
      : flip.to === 0
        ? 1 - flip.progress
        : 1;

  const bookShiftPct = -25 * (1 - openFraction);

  const isCoverClosedResting = !flip && activeIndex === 0;
  const isOpeningFromCover = Boolean(flip && flip.from === 0);
  const isClosingToCover = Boolean(flip && flip.to === 0);

  const showLeftUnderlay =
    !isCoverClosedResting && !isOpeningFromCover && !isClosingToCover;

  const leftUnderlying =
    flip && flip.dir === "prev" ? SPREADS[flip.to] : SPREADS[activeIndex];
  const rightUnderlying =
    flip && flip.dir === "next" ? SPREADS[flip.to] : SPREADS[activeIndex];

  const angle = flip
    ? flip.dir === "next"
      ? -flip.progress * 180
      : flip.progress * 180
    : 0;
  const shadowOp = flip ? Math.sin(flip.progress * Math.PI) * 0.42 : 0;

  return (
    <div
      ref={rootRef}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: backgroundColor,
        fontFamily: "'DM Sans', system-ui, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        transition: "background-color 240ms ease",
      }}
    >
      {!isDesktop ? (
        <div
          style={{
            position: "relative",
            paddingRight: tabOffset,
            paddingLeft: 8,
          }}
        >
          <div
            style={{
              position: "relative",
              width: portraitW,
              height: portraitH,
            }}
          >
            {/* Right peeking category tabs (no Cover tab) */}
            <div
              role="tablist"
              aria-label="Sketchbook sections"
              style={{
                position: "absolute",
                right: -(tabOffset - 2),
                top: 18,
                bottom: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 5,
                zIndex: 10,
              }}
            >
              {CATEGORY_TABS.map((tab) => {
                const active = tab.activeIndices.includes(activeIndex);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goTo(tab.targetIndex)}
                    className="focus-visible:outline-2 focus-visible:outline-white"
                    style={{
                      flex: 1,
                      width: isTabletPortrait ? 88 : 40,
                      borderRadius: "0 8px 8px 0",
                      borderTop: "1px solid rgba(0,0,0,0.14)",
                      borderRight: "1px solid rgba(0,0,0,0.14)",
                      borderBottom: "1px solid rgba(0,0,0,0.14)",
                      borderLeft: "none",
                      background: active ? tab.tabActiveBg : tab.tabBg,
                      color: tab.tabText,
                      fontSize: 11,
                      fontWeight: active ? 700 : 500,
                      writingMode: isTabletPortrait
                        ? "horizontal-tb"
                        : "vertical-rl",
                      transform: `translateX(${active ? 3 : -2}px)`,
                      cursor: "pointer",
                      boxShadow: "4px 4px 12px rgba(12,16,28,0.28)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              onPointerDown={onPortraitDown}
              onPointerMove={onPortraitMove}
              onPointerUp={onPortraitUp}
              onPointerCancel={onPortraitUp}
              style={{
                position: "relative",
                zIndex: 20,
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                background: SPREADS[activeIndex].leftBg,
                borderRadius: activeIndex === 0 ? "6px 18px 18px 6px" : 18,
                padding: activeIndex === 0 ? 0 : 20,
                boxShadow: "0 20px 44px -12px rgba(12,16,30,0.58)",
                transform: portraitDragging
                  ? `translate3d(${portraitDragX}px, 0, 0) rotate(${
                      portraitDragX * 0.024
                    }deg)`
                  : "none",
                cursor: portraitDragging
                  ? "grabbing"
                  : activeIndex === 0
                    ? "pointer"
                    : "grab",
                touchAction: "none",
                userSelect: "none",
                overflow: "hidden",
              }}
            >
              {renderPage(SPREADS[activeIndex].id, "portrait")}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: "relative", paddingLeft: 64, paddingRight: 98 }}>
          <div
            style={{
              position: "relative",
              width: desktopW,
              height: desktopH,
              transform: `translateX(${bookShiftPct}%)`,
              transition: flip?.isDragging
                ? "none"
                : `transform ${SETTLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            {/* Right peeking category tabs attached to fore-edge (no Cover tab) */}
            <div
              role="tablist"
              aria-label="Sketchbook sections"
              style={{
                position: "absolute",
                right: -98,
                top: 26,
                bottom: 26,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 6,
                zIndex: 10,
              }}
            >
              {CATEGORY_TABS.map((tab) => {
                const active = tab.activeIndices.includes(activeIndex);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goTo(tab.targetIndex)}
                    className="focus-visible:outline-2 focus-visible:outline-white"
                    style={{
                      flex: 1,
                      width: 108,
                      borderRadius: "0 12px 12px 0",
                      borderTop: "1px solid rgba(0,0,0,0.14)",
                      borderRight: "1px solid rgba(0,0,0,0.14)",
                      borderBottom: "1px solid rgba(0,0,0,0.14)",
                      borderLeft: "none",
                      background: active ? tab.tabActiveBg : tab.tabBg,
                      color: tab.tabText,
                      fontSize: 12,
                      fontWeight: active ? 700 : 500,
                      textAlign: "right",
                      paddingRight: 14,
                      cursor: "pointer",
                      transform: active
                        ? "translateX(8px) rotate(1deg)"
                        : "translateX(-4px)",
                      boxShadow: "8px 5px 16px rgba(12,16,28,0.3)",
                      transition:
                        "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Interactive 3D book */}
            <div
              ref={bookRef}
              onPointerDown={onBookDown}
              onPointerMove={onBookMove}
              onPointerUp={onBookUp}
              onPointerCancel={onBookUp}
              style={{
                position: "relative",
                zIndex: 20,
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                perspective: 2200,
                cursor: flip?.isDragging
                  ? "grabbing"
                  : activeIndex === 0
                    ? "pointer"
                    : "grab",
                userSelect: "none",
                touchAction: "none",
              }}
            >
              <div
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
                  gridTemplateRows: "minmax(0,1fr)",
                  width: "100%",
                  height: "100%",
                }}
              >
                {/* Left underlying page (hidden when cover is closed or opening/closing) */}
                <div
                  style={{
                    visibility: showLeftUnderlay ? "visible" : "hidden",
                    background: leftUnderlying.leftBg,
                    borderRadius: "18px 0 0 18px",
                    padding: 28,
                    minHeight: 0,
                    minWidth: 0,
                    position: "relative",
                    borderTop: "4px solid #2C2420",
                    borderBottom: "4px solid #2C2420",
                    borderLeft: "4px solid #2C2420",
                    borderRight: "none",
                    boxShadow:
                      "0 26px 55px -16px rgba(12,16,30,0.68), inset -18px 0 28px -18px rgba(0,0,0,0.22)",
                  }}
                >
                  {showLeftUnderlay &&
                    renderPage(leftUnderlying.id, "left")}
                </div>

                {/* Right underlying page or closed cover */}
                <div
                  style={{
                    background:
                      rightUnderlying.id === "cover"
                        ? "#23201D"
                        : rightUnderlying.rightBg,
                    borderRadius:
                      rightUnderlying.id === "cover"
                        ? "6px 18px 18px 6px"
                        : "0 18px 18px 0",
                    padding: rightUnderlying.id === "cover" ? 0 : 28,
                    minHeight: 0,
                    minWidth: 0,
                    position: "relative",
                    borderTop:
                      rightUnderlying.id === "cover"
                        ? "none"
                        : "4px solid #2C2420",
                    borderRight:
                      rightUnderlying.id === "cover"
                        ? "none"
                        : "4px solid #2C2420",
                    borderBottom:
                      rightUnderlying.id === "cover"
                        ? "none"
                        : "4px solid #2C2420",
                    borderLeft: "none",
                    boxShadow:
                      rightUnderlying.id === "cover"
                        ? "0 28px 58px -14px rgba(10,14,26,0.72), 6px 6px 0 -1px #EFE9DC, 7px 7px 0 0 rgba(0,0,0,0.25)"
                        : "0 26px 55px -16px rgba(12,16,30,0.68), inset 18px 0 28px -18px rgba(0,0,0,0.2)",
                  }}
                >
                  {renderPage(rightUnderlying.id, "right")}
                </div>

                {/* Dynamic drop shadow cast on underlying page */}
                {flip && !(isClosingToCover && flip.dir === "prev") && (
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      width: "50%",
                      right: flip.dir === "next" ? 0 : undefined,
                      left: flip.dir === "prev" ? 0 : undefined,
                      background: "rgba(0,0,0,0.4)",
                      opacity: shadowOp,
                      pointerEvents: "none",
                      borderRadius:
                        flip.dir === "next"
                          ? "0 18px 18px 0"
                          : "18px 0 0 18px",
                    }}
                  />
                )}

                {/* 3D Flipping leaf */}
                {flip && (
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      width: "50%",
                      right: flip.dir === "next" ? 0 : undefined,
                      left: flip.dir === "prev" ? 0 : undefined,
                      transformOrigin:
                        flip.dir === "next" ? "left center" : "right center",
                      transform: `rotateY(${angle}deg)`,
                      transformStyle: "preserve-3d",
                      transition: flip.isDragging
                        ? "none"
                        : `transform ${SETTLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      pointerEvents: "none",
                      zIndex: 40,
                    }}
                  >
                    {/* Front face of turning leaf */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        padding: SPREADS[flip.from].id === "cover" ? 0 : 28,
                        backfaceVisibility: "hidden",
                        background:
                          flip.dir === "next"
                            ? SPREADS[flip.from].rightBg
                            : SPREADS[flip.from].leftBg,
                        borderRadius:
                          SPREADS[flip.from].id === "cover"
                            ? "6px 18px 18px 6px"
                            : flip.dir === "next"
                              ? "0 18px 18px 0"
                              : "18px 0 0 18px",
                        borderTop:
                          SPREADS[flip.from].id === "cover"
                            ? "none"
                            : "4px solid #2C2420",
                        borderBottom:
                          SPREADS[flip.from].id === "cover"
                            ? "none"
                            : "4px solid #2C2420",
                        borderLeft:
                          SPREADS[flip.from].id === "cover"
                            ? "none"
                            : flip.dir === "next"
                              ? "none"
                              : "4px solid #2C2420",
                        borderRight:
                          SPREADS[flip.from].id === "cover"
                            ? "none"
                            : flip.dir === "prev"
                              ? "none"
                              : "4px solid #2C2420",
                      }}
                    >
                      {renderPage(
                        SPREADS[flip.from].id,
                        flip.dir === "next" ? "right" : "left"
                      )}
                    </div>

                    {/* Back face of turning leaf */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        padding: SPREADS[flip.to].id === "cover" ? 0 : 28,
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        background:
                          flip.dir === "next"
                            ? SPREADS[flip.to].leftBg
                            : SPREADS[flip.to].rightBg,
                        borderRadius:
                          SPREADS[flip.to].id === "cover"
                            ? "6px 18px 18px 6px"
                            : flip.dir === "next"
                              ? "18px 0 0 18px"
                              : "0 18px 18px 0",
                        borderTop:
                          SPREADS[flip.to].id === "cover"
                            ? "none"
                            : "4px solid #2C2420",
                        borderBottom:
                          SPREADS[flip.to].id === "cover"
                            ? "none"
                            : "4px solid #2C2420",
                        borderRight:
                          SPREADS[flip.to].id === "cover"
                            ? "none"
                            : flip.dir === "next"
                              ? "none"
                              : "4px solid #2C2420",
                        borderLeft:
                          SPREADS[flip.to].id === "cover"
                            ? "none"
                            : flip.dir === "prev"
                              ? "none"
                              : "4px solid #2C2420",
                      }}
                    >
                      {renderPage(
                        SPREADS[flip.to].id,
                        flip.dir === "next" ? "left" : "right"
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
