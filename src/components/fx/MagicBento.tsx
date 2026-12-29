"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  Check,
  Code2,
  Database,
  Fingerprint,
  GitBranch,
  KeyRound,
  Layers,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import "./MagicBento.css";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const MIN_CELL = 150;
const MIN_PAIR = 200;
const STAGGER = 80;
const CHART = [3.1, 3.8, 3.5, 4.9, 4.4, 5.8, 5.3, 6.9, 6.5, 8.2, 9.4, 12.4];
const BARS = [42, 58, 49, 71, 63, 88, 76];

const cssVars = (map: Record<string, string | number>): CSSProperties =>
  map as unknown as CSSProperties;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function buildCurve(values: number[], width: number, height: number) {
  const top = 6;
  const bottom = 2;
  const low = Math.min(...values) * 0.7;
  const high = Math.max(...values);
  const points: Array<[number, number]> = values.map((val, idx) => [
    (idx / (values.length - 1)) * width,
    top + (1 - (val - low) / (high - low)) * (height - top - bottom),
  ]);
  const n = points.length;
  const slopes: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    slopes.push((points[i + 1][1] - points[i][1]) / (points[i + 1][0] - points[i][0]));
  }
  const tangents = points.map((_, i) => {
    if (i === 0) return slopes[0];
    if (i === n - 1) return slopes[n - 2];
    return slopes[i - 1] * slopes[i] > 0 ? (slopes[i - 1] + slopes[i]) / 2 : 0;
  });
  let line = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;
  const samples: Array<[number, number]> = [];
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    const third = (x1 - x0) / 3;
    const c1 = [x0 + third, y0 + tangents[i] * third];
    const c2 = [x1 - third, y1 - tangents[i + 1] * third];
    line += ` C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${x1.toFixed(2)},${y1.toFixed(2)}`;
    for (let step = 0; step < 12; step++) {
      const t = step / 12;
      const u = 1 - t;
      samples.push([
        u * u * u * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x1,
        u * u * u * y0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * y1,
      ]);
    }
  }
  samples.push(points[n - 1]);
  return {
    line,
    area: `${line} L${width.toFixed(2)},${height.toFixed(2)} L0,${height.toFixed(2)} Z`,
    samples,
  };
}

function sampleAt(samples: Array<[number, number]>, x: number) {
  let i = 1;
  while (i < samples.length - 1 && samples[i][0] < x) i++;
  const [x0, y0] = samples[i - 1];
  const [x1, y1] = samples[i];
  const t = x1 === x0 ? 0 : clamp((x - x0) / (x1 - x0), 0, 1);
  return y0 + (y1 - y0) * t;
}

function AnalyticsVisual({ note }: { note: string }) {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const plotRef = useRef<HTMLDivElement | null>(null);
  const scrubRef = useRef<HTMLSpanElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const valueRef = useRef<HTMLSpanElement | null>(null);
  const noteRef = useRef<HTMLSpanElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useIsomorphicLayoutEffect(() => {
    const plot = plotRef.current;
    if (!plot) return;
    const update = () => {
      const next = { width: plot.clientWidth, height: plot.clientHeight };
      setSize((prev) =>
        prev && prev.width === next.width && prev.height === next.height ? prev : next
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(plot);
    return () => ro.disconnect();
  }, []);

  const shape = useMemo(
    () => (size && size.width > 4 && size.height > 4 ? buildCurve(CHART, size.width, size.height) : null),
    [size]
  );

  const scrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const plot = plotRef.current;
    const chart = chartRef.current;
    if (!shape || !plot || !chart || !scrubRef.current || !dotRef.current || !valueRef.current || !noteRef.current) return;
    const rect = plot.getBoundingClientRect();
    const x = clamp(e.clientX - rect.left, 0, rect.width);
    const y = sampleAt(shape.samples, x);
    const pos = (x / Math.max(1, rect.width)) * (CHART.length - 1);
    const idx = Math.floor(pos);
    const next = Math.min(CHART.length - 1, idx + 1);
    const val = CHART[idx] + (CHART[next] - CHART[idx]) * (pos - idx);
    chart.dataset.scrub = "";
    scrubRef.current.style.transform = `translateX(${x.toFixed(1)}px)`;
    dotRef.current.style.transform = `translateY(${y.toFixed(1)}px)`;
    valueRef.current.textContent = `${val.toFixed(1)}k`;
    noteRef.current.textContent = `${Math.round(pos) + 1}`;
  };

  const rest = () => {
    if (chartRef.current) delete chartRef.current.dataset.scrub;
    if (valueRef.current) valueRef.current.textContent = `${CHART[CHART.length - 1].toFixed(1)}k`;
    if (noteRef.current) noteRef.current.textContent = note;
  };

  return (
    <div
      ref={chartRef}
      className="magic-bento__chart"
      onPointerMove={scrub}
      onPointerDown={scrub}
      onPointerLeave={rest}
    >
      <div className="magic-bento__figure">
        <span ref={valueRef} className="magic-bento__figure-value">
          {CHART[CHART.length - 1].toFixed(1)}k
        </span>
        <span ref={noteRef} className="magic-bento__figure-note">
          {note}
        </span>
      </div>
      <div ref={plotRef} className="magic-bento__plot">
        {shape && size ? (
          <svg viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
            <path className="magic-bento__chart-area" d={shape.area} />
            <path className="magic-bento__chart-line" d={shape.line} pathLength="1" />
          </svg>
        ) : null}
        <span ref={scrubRef} className="magic-bento__scrub">
          <span ref={dotRef} className="magic-bento__scrub-dot" />
        </span>
      </div>
    </div>
  );
}

function DashboardVisual({ label }: { label: string }) {
  return (
    <div className="magic-bento__bars">
      <div className="magic-bento__figure">
        <span className="magic-bento__figure-value">+$48k</span>
        <span className="magic-bento__figure-note">{label}</span>
      </div>
      <div className="magic-bento__bars-plot">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="magic-bento__bar"
            data-peak={h === Math.max(...BARS) ? "" : undefined}
            style={cssVars({ "--h": h / 100, "--i": i })}
          />
        ))}
      </div>
    </div>
  );
}

const ARROW_SVG = (
  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
    <path
      d="M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

function CollaborationVisual({ docTitle }: { docTitle: string }) {
  return (
    <div className="magic-bento__collab magic-bento__well">
      <span className="magic-bento__doc-title">{docTitle}</span>
      <div className="magic-bento__lines">
        <span className="magic-bento__line" style={cssVars({ "--w": "92%" })} />
        <span className="magic-bento__line" style={cssVars({ "--w": "78%" })} />
        <span className="magic-bento__line" style={cssVars({ "--w": "86%" })} />
        <span className="magic-bento__line" style={cssVars({ "--w": "44%" })} />
        <span className="magic-bento__line magic-bento__line--gap" style={cssVars({ "--w": "88%" })} />
        <span className="magic-bento__line" style={cssVars({ "--w": "70%" })}>
          <span
            className="magic-bento__selection"
            style={cssVars({ "--from": "18%", "--span": "58%" })}
          >
            <span className="magic-bento__caret" />
          </span>
        </span>
        <span className="magic-bento__line" style={cssVars({ "--w": "82%" })} />
      </div>
      <span
        className="magic-bento__cursor magic-bento__cursor--primary"
        style={cssVars({ "--x": "58%", "--y": "52%", "--i": 0, "--path": "magic-bento-path-a" })}
      >
        {ARROW_SVG}
        <span className="magic-bento__cursor-name">Ana</span>
      </span>
      <span
        className="magic-bento__cursor magic-bento__cursor--secondary"
        style={cssVars({ "--x": "30%", "--y": "24%", "--i": 1, "--path": "magic-bento-path-b" })}
      >
        {ARROW_SVG}
        <span className="magic-bento__cursor-name">Luis</span>
      </span>
    </div>
  );
}

function AutomationVisual({
  branchLabel,
  steps,
}: {
  branchLabel: string;
  steps: Array<{ label: string; time: string }>;
}) {
  return (
    <div className="magic-bento__flow" style={cssVars({ "--n": steps.length })}>
      <div className="magic-bento__flow-trigger magic-bento__tile">
        <span className="magic-bento__flow-glyph">
          <GitBranch className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="magic-bento__flow-copy">
          <span className="magic-bento__flow-name">{branchLabel}</span>
          <span className="magic-bento__flow-meta">main · CI/CD</span>
        </span>
      </div>
      <ol className="magic-bento__steps magic-bento__well">
        <span className="magic-bento__rail" aria-hidden="true">
          <span className="magic-bento__rail-fill" />
        </span>
        {steps.map((step, i) => (
          <li key={step.label} className="magic-bento__step" style={cssVars({ "--i": i })}>
            <span className="magic-bento__status">
              <span className="magic-bento__pending" />
              <span className="magic-bento__spinner" />
              <span className="magic-bento__done">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
            </span>
            {step.label}
            <span className="magic-bento__step-time">{step.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const HUB_APPS = [
  { Icon: MessageSquare, x: "17%", y: "24%" },
  { Icon: Code2, x: "83%", y: "24%" },
  { Icon: Layers, x: "17%", y: "78%" },
  { Icon: Database, x: "83%", y: "78%" },
] as const;

function IntegrationVisual() {
  return (
    <div className="magic-bento__hub">
      <svg
        className="magic-bento__hub-links"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {HUB_APPS.map((app) => (
          <line
            key={app.x + app.y}
            x1={parseFloat(app.x)}
            y1={parseFloat(app.y)}
            x2="50"
            y2="51"
            pathLength="1"
          />
        ))}
      </svg>
      {HUB_APPS.map((app, i) => (
        <span
          key={`packet-${i}`}
          className="magic-bento__packet"
          style={cssVars({ "--x": app.x, "--y": app.y, "--i": i })}
        />
      ))}
      {HUB_APPS.map((app, i) => {
        const Icon = app.Icon;
        return (
          <span
            key={app.x + app.y}
            className="magic-bento__hub-node magic-bento__tile"
            style={cssVars({ "--x": app.x, "--y": app.y, "--s": "26px", "--i": i + 1 })}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        );
      })}
      <span
        className="magic-bento__hub-node magic-bento__tile"
        style={cssVars({ "--x": "50%", "--y": "51%", "--s": "34px", "--i": 0 })}
      >
        <Sparkles className="h-4 w-4 text-[#ff2e3a]" aria-hidden="true" />
      </span>
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="magic-bento__shield">
      <div className="magic-bento__setting magic-bento__tile">
        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="magic-bento__setting-label">SSO</span>
        <span className="magic-bento__switch" style={cssVars({ "--i": 0 })} />
      </div>
      <div className="magic-bento__setting magic-bento__tile">
        <Fingerprint className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="magic-bento__setting-label">2FA</span>
        <span className="magic-bento__switch" style={cssVars({ "--i": 1 })} />
      </div>
    </div>
  );
}

const REPLAY_NAMES = new Set([
  "magic-bento-draw",
  "magic-bento-fade",
  "magic-bento-grow",
  "magic-bento-pop",
  "magic-bento-select",
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-switch-track",
  "magic-bento-switch-knob",
]);

const FLOW_NAMES = new Set([
  "magic-bento-wait",
  "magic-bento-run",
  "magic-bento-check",
  "magic-bento-rail",
  "magic-bento-fade",
]);

interface BentoItem {
  id: string;
  title: string;
  description: string;
  colSpan?: number;
  rowSpan?: number;
  visual: React.ReactNode;
}

export function MagicBento() {
  const { locale } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [cols, setCols] = useState(4);

  const items: BentoItem[] = useMemo(() => {
    const isEn = locale === "en";
    return [
      {
        id: "analytics",
        title: isEn ? "Analytics" : "Analítica",
        description: isEn ? "Track real growth" : "Mide tu crecimiento",
        visual: <AnalyticsVisual note="+18%" />,
      },
      {
        id: "dashboard",
        title: isEn ? "Dashboards" : "Tableros",
        description: isEn ? "Clear metrics at a glance" : "Métricas claras al instante",
        visual: <DashboardVisual label={isEn ? "Weekly" : "Semanal"} />,
      },
      {
        id: "collab",
        title: isEn ? "Collaboration" : "Colaboración",
        description: isEn
          ? "Direct communication every week"
          : "Comunicación directa cada semana",
        colSpan: 2,
        rowSpan: 2,
        visual: (
          <CollaborationVisual
            docTitle={isEn ? "Launch plan" : "Plan de lanzamiento"}
          />
        ),
      },
      {
        id: "automation",
        title: isEn ? "Automation" : "Automatización",
        description: isEn
          ? "Reliable deploys without manual steps"
          : "Despliegues confiables sin pasos manuales",
        colSpan: 2,
        rowSpan: 2,
        visual: (
          <AutomationVisual
            branchLabel={isEn ? "Push to main" : "Envío a producción"}
            steps={
              isEn
                ? [
                    { label: "Install", time: "8s" },
                    { label: "Build", time: "12s" },
                    { label: "Test", time: "18s" },
                    { label: "Deploy", time: "9s" },
                  ]
                : [
                    { label: "Instalar", time: "8s" },
                    { label: "Compilar", time: "12s" },
                    { label: "Probar", time: "18s" },
                    { label: "Publicar", time: "9s" },
                  ]
            }
          />
        ),
      },
      {
        id: "integration",
        title: isEn ? "Integrations" : "Integraciones",
        description: isEn ? "Connect your tools" : "Conecta tus sistemas",
        visual: <IntegrationVisual />,
      },
      {
        id: "security",
        title: isEn ? "Security" : "Seguridad",
        description: isEn ? "Built-in protection" : "Protección desde la base",
        visual: <SecurityVisual />,
      },
    ];
  }, [locale]);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = !reduced;
    if (motion) {
      root.dataset.motion = "";
      root.dataset.intro = "";
    }

    const pointer = { x: -1e5, y: -1e5, inside: false, down: -1 };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const states: Array<{
      hot: number;
      press: number;
      vpress: number;
      active: boolean;
      written: Record<string, string>;
    }> = [];
    const wave = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let rects: Array<DOMRect | null> = [];
    let bounds: DOMRect | null = null;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let visible = true;
    let entered = !motion;
    let settleTimer = 0;
    let introTimer = 0;
    const lastFlow: number[] = [];

    const stateFor = (i: number) => {
      if (!states[i]) {
        states[i] = { hot: 0, press: 1, vpress: 0, active: false, written: {} };
      }
      return states[i];
    };

    const write = (
      el: HTMLElement,
      st: (typeof states)[number],
      k: string,
      v: string
    ) => {
      if (st.written[k] === v) return;
      st.written[k] = v;
      el.style.setProperty(k, v);
    };

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cellRefs.current.map((c) => (c ? c.getBoundingClientRect() : null));
    };

    const replay = (card: HTMLElement, filter: Set<string>) => {
      if (!motion || !card.getAnimations) return;
      for (const anim of card.getAnimations({ subtree: true })) {
        const name = (anim as CSSAnimation).animationName || "";
        const timing = anim.effect?.getTiming?.();
        if (!filter.has(name) || !timing || timing.iterations === Infinity) continue;
        const target =
          anim.effect instanceof KeyframeEffect ? anim.effect.target : null;
        if (target instanceof Element && target.classList.contains("magic-bento__cursor")) continue;
        anim.currentTime = 0;
        anim.play();
      }
    };

    const startWave = (x: number, y: number, duration: number) => {
      if (!motion || !bounds) return;
      wave.x = x;
      wave.y = y;
      wave.t = 0;
      wave.duration = duration;
      wave.reach =
        Math.max(
          Math.hypot(x - bounds.left, y - bounds.top),
          Math.hypot(x - bounds.right, y - bounds.top),
          Math.hypot(x - bounds.left, y - bounds.bottom),
          Math.hypot(x - bounds.right, y - bounds.bottom)
        ) + 140;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();

      const spotlightRadius = 300;
      const margin = spotlightRadius * 0.5;
      const autoOrbit = motion && visible && entered && !pointer.inside && !!bounds;
      const tSec = now / 1000;
      const targetX = autoOrbit
        ? bounds!.left + bounds!.width * (0.5 + 0.36 * Math.sin(tSec * 0.55))
        : pointer.x;
      const targetY = autoOrbit
        ? bounds!.top + bounds!.height * (0.5 + 0.32 * Math.sin(tSec * 1.1 + 0.8))
        : pointer.y;

      const near = autoOrbit
        ? 0.92
        : pointer.inside &&
            bounds &&
            pointer.x > bounds.left - margin &&
            pointer.x < bounds.right + margin &&
            pointer.y > bounds.top - margin &&
            pointer.y < bounds.bottom + margin
          ? 1
          : 0;

      if (!light.ready && near) {
        light.x = targetX;
        light.y = targetY;
        light.ready = true;
      }

      let busy = autoOrbit;
      const follow = 1 - Math.exp(-dt / (autoOrbit ? 0.14 : 0.05));
      light.x += (targetX - light.x) * follow;
      light.y += (targetY - light.y) * follow;
      const fade = 1 - Math.exp(-dt / (near > light.near ? 0.12 : 0.4));
      light.near += (near - light.near) * fade;
      if (Math.abs(near - light.near) < 0.002) light.near = near;
      else busy = true;
      if (Math.abs(targetX - light.x) + Math.abs(targetY - light.y) > 0.3) busy = true;

      let waveRadius = 0;
      let waveAlpha = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const p = Math.min(1, wave.t / wave.duration);
        waveRadius = wave.reach * (1 - Math.pow(1 - p, 2.2));
        waveAlpha = Math.pow(1 - p, 1.3);
        if (p >= 1) {
          wave.t = -1;
          waveAlpha = 0;
        } else busy = true;
      }

      cardRefs.current.forEach((card, i) => {
        const rect = rects[i];
        if (!card || !rect) return;
        const st = stateFor(i);
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = (autoOrbit ? light.x : pointer.x) - rect.left;
        const py = (autoOrbit ? light.y : pointer.y) - rect.top;
        const inside =
          entered &&
          (pointer.inside || autoOrbit) &&
          px >= 0 &&
          py >= 0 &&
          px <= rect.width &&
          py <= rect.height;

        if (inside !== st.active) {
          st.active = inside;
          if (inside) {
            card.dataset.active = "";
            if (
              now - (lastFlow[i] || -1e9) > 3200 &&
              card.querySelector(".magic-bento__steps")
            ) {
              lastFlow[i] = now;
              replay(card, FLOW_NAMES);
            }
          } else {
            delete card.dataset.active;
          }
        }

        const hotTarget = inside ? 1 : 0;
        st.hot += (hotTarget - st.hot) * (1 - Math.exp(-dt / (hotTarget > st.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - st.hot) < 0.002) st.hot = hotTarget;
        else busy = true;

        const pressTarget = pointer.down === i && motion ? 0.985 : 1;
        st.vpress += (420 * (pressTarget - st.press) - 28 * st.vpress) * dt;
        st.press += st.vpress * dt;
        if (Math.abs(pressTarget - st.press) < 0.0005 && Math.abs(st.vpress) < 0.005) {
          st.press = pressTarget;
          st.vpress = 0;
        } else busy = true;

        write(card, st, "--mb-x", `${lx.toFixed(1)}px`);
        write(card, st, "--mb-y", `${ly.toFixed(1)}px`);
        write(card, st, "--mb-near", light.near.toFixed(3));
        write(card, st, "--mb-hot", st.hot.toFixed(3));
        write(card, st, "--mb-press", st.press.toFixed(4));
        write(card, st, "--mb-wx", `${(wave.x - rect.left).toFixed(1)}px`);
        write(card, st, "--mb-wy", `${(wave.y - rect.top).toFixed(1)}px`);
        write(card, st, "--mb-wr", `${waveRadius.toFixed(1)}px`);
        write(card, st, "--mb-wa", waveAlpha.toFixed(3));
      });

      if (busy && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const cardIndex = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return -1;
      const card = target.closest(".magic-bento__card");
      return card instanceof HTMLDivElement ? cardRefs.current.indexOf(card) : -1;
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      wake();
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      pointer.inside = false;
      pointer.down = -1;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
      pointer.down = cardIndex(e.target);
      wake();
    };
    const onUp = () => {
      if (pointer.down < 0) return;
      pointer.down = -1;
      wake();
    };
    const onClick = (e: MouseEvent) => {
      const idx = cardIndex(e.target);
      const card = cardRefs.current[idx];
      if (!card) return;
      if (dirty) measure();
      startWave(e.clientX, e.clientY, 1.1);
      replay(card, REPLAY_NAMES);
      lastFlow[idx] = performance.now();
      wake();
    };
    const onScroll = () => {
      dirty = true;
      wake();
    };

    const ro = new ResizeObserver(() => {
      const w = root.clientWidth;
      const cellW = (count: number) => (w - 12 * (count - 1)) / count;
      const next = cellW(4) >= MIN_CELL ? 4 : cellW(2) >= MIN_PAIR ? 2 : 1;
      setCols(next);
      dirty = true;
      wake();
    });
    ro.observe(root);

    const enter = () => {
      entered = true;
      cellRefs.current.forEach((cell, i) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", `${i * STAGGER}ms`);
        cell.dataset.state = "in";
      });
      if (dirty) measure();
      introTimer = window.setTimeout(() => {
        if (bounds) startWave(bounds.left, bounds.top, 1.6);
        wake();
      }, 240);
      settleTimer = window.setTimeout(() => {
        cellRefs.current.forEach((cell) => cell?.style.setProperty("--mb-delay", "0ms"));
      }, items.length * STAGGER + 2200);
      wake();
    };

    let gate: IntersectionObserver | null = null;
    if (motion && typeof IntersectionObserver !== "undefined") {
      gate = new IntersectionObserver(
        (entries, obs) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          obs.disconnect();
          enter();
        },
        { threshold: 0.15 }
      );
      gate.observe(root);
    } else {
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", "0ms");
        cell.dataset.state = "in";
      });
    }

    const visObs = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) {
        dirty = true;
        wake();
      }
    });
    visObs.observe(root);

    let cycleCursor = 0;
    const autoReplayTimer = motion
      ? window.setInterval(() => {
          if (!visible || !entered || document.hidden) return;
          const total = cardRefs.current.length;
          if (!total) return;
          const idx = cycleCursor % total;
          cycleCursor += 1;
          const card = cardRefs.current[idx];
          if (card) {
            replay(card, card.querySelector(".magic-bento__steps") ? FLOW_NAMES : REPLAY_NAMES);
            lastFlow[idx] = performance.now();
          }
        }, 4200)
      : 0;

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("pointerout", onOut);
    root.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      window.clearTimeout(introTimer);
      if (autoReplayTimer) window.clearInterval(autoReplayTimer);
      gate?.disconnect();
      visObs.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointerout", onOut);
      root.removeEventListener("click", onClick);
    };
  }, [items.length]);

  const span = Math.max(1, cols);

  return (
    <div
      ref={rootRef}
      className="magic-bento"
      data-autohide=""
      style={{
        ...cssVars({
          "--mb-surface": "linear-gradient(180deg, #1b0d10 0%, #0f0709 100%)",
          "--mb-edge": "rgba(255, 255, 255, 0.08)",
          "--mb-highlight": "rgba(255, 255, 255, 0.08)",
          "--mb-shadow":
            "0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)",
          "--mb-tile": "linear-gradient(180deg, #32161b 0%, #1d0c0f 100%)",
          "--mb-tile-edge": "rgba(255, 255, 255, 0.08)",
          "--mb-tile-highlight": "rgba(255, 255, 255, 0.12)",
          "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
          "--mb-well": "rgba(255, 255, 255, 0.03)",
          "--mb-well-edge": "rgba(255, 255, 255, 0.07)",
          "--mb-ink": "#f7f3f3",
          "--mb-muted": "rgba(247, 243, 243, 0.64)",
          "--mb-faint": "rgba(247, 243, 243, 0.3)",
          "--mb-line": "rgba(247, 243, 243, 0.12)",
          "--mb-secondary": "#d4b5b7",
          "--mb-secondary-ink": "#160709",
          "--mb-cursor-stroke": "rgba(18, 8, 10, 0.9)",
          "--mb-ring": "rgba(18, 8, 10, 0.85)",
          "--mb-focus": "rgba(255, 42, 56, 0.6)",
          "--mb-glow-alpha": 0.9,
          "--mb-spot-alpha": 0.085,
          "--mb-glow-rgb": "255, 36, 50",
          "--mb-accent-rgb": "255, 36, 50",
          "--mb-accent-ink": "#ffffff",
          "--mb-radius": "20px",
          "--mb-inner-radius": "10px",
          "--mb-pad": "17px",
          "--mb-spot-size": "300px",
          "--mb-border-size": "225px",
        }),
        gridTemplateColumns: `repeat(${span}, minmax(0, 1fr))`,
        gridAutoRows: span === 1 ? "minmax(200px, auto)" : "200px",
        gap: "12px",
      }}
    >
      {items.map((item, i) => (
        <div
          key={item.id}
          ref={(el) => {
            cellRefs.current[i] = el;
          }}
          className="magic-bento__cell"
          style={{
            gridColumn: `span ${Math.min(span, item.colSpan ?? 1)}`,
            gridRow: `span ${item.rowSpan ?? 1}`,
          }}
        >
          <div
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="magic-bento__card"
            data-clickable=""
          >
            <span className="magic-bento__light" />
            <div className="magic-bento__content">
              <div className="magic-bento__visual" aria-hidden="true">
                {item.visual}
              </div>
              <div className="magic-bento__text">
                <h3 className="magic-bento__title">{item.title}</h3>
                <p className="magic-bento__description">{item.description}</p>
              </div>
            </div>
            <span className="magic-bento__rim" />
            <span className="magic-bento__border" />
          </div>
        </div>
      ))}
    </div>
  );
}
