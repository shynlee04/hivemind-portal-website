"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./hero-topology.module.css";

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

type TopologyNode = PortalDictionary["home"]["hero"]["topologyNodes"][number];
type NodeGroup = TopologyNode["group"];

interface SlabSpec {
  readonly pos: readonly [number, number, number];
  readonly size: readonly [number, number, number];
  readonly svgX: number;
  readonly svgY: number;
  readonly svgW: number;
  readonly svgH: number;
}

const SLAB_SPECS: Record<string, SlabSpec> = {
  opencode: {
    pos: [0.15, 0.96, -0.05],
    size: [1.9, 0.36, 1.25],
    svgX: 280,
    svgY: 74,
    svgW: 164,
    svgH: 48,
  },
  devin: {
    pos: [-2.05, 0.02, -1.18],
    size: [0.98, 0.22, 0.48],
    svgX: 74,
    svgY: 138,
    svgW: 108,
    svgH: 34,
  },
  antigravity: {
    pos: [-2.18, 0.02, -0.52],
    size: [0.98, 0.22, 0.48],
    svgX: 64,
    svgY: 184,
    svgW: 118,
    svgH: 34,
  },
  "claude-acp": {
    pos: [-2.18, 0.02, 0.14],
    size: [0.98, 0.22, 0.48],
    svgX: 64,
    svgY: 230,
    svgW: 118,
    svgH: 34,
  },
  cursor: {
    pos: [-2.05, 0.02, 0.8],
    size: [0.98, 0.22, 0.48],
    svgX: 74,
    svgY: 276,
    svgW: 108,
    svgH: 34,
  },
  copilot: {
    pos: [-1.18, 0.02, 1.38],
    size: [1.08, 0.22, 0.48],
    svgX: 196,
    svgY: 314,
    svgW: 124,
    svgH: 34,
  },
  agents: {
    pos: [2.12, 0.02, 0.32],
    size: [1.28, 0.24, 0.72],
    svgX: 468,
    svgY: 192,
    svgW: 142,
    svgH: 44,
  },
  substrate: {
    pos: [0.15, -1.04, 0.08],
    size: [4.2, 0.24, 2.75],
    svgX: 280,
    svgY: 382,
    svgW: 268,
    svgH: 44,
  },
};

interface BusRoute {
  readonly from: string;
  readonly to: string;
  readonly points: ReadonlyArray<readonly [number, number, number]>;
  readonly accent: "cobalt" | "emerald" | "ink";
}

const BUS_ROUTES: ReadonlyArray<BusRoute> = [
  {
    from: "devin",
    to: "opencode",
    points: [
      [-1.56, 0.02, -1.18],
      [-0.58, 0.02, -1.18],
      [-0.58, 0.02, -0.35],
      [-0.58, 0.96, -0.35],
    ],
    accent: "cobalt",
  },
  {
    from: "antigravity",
    to: "opencode",
    points: [
      [-1.69, 0.02, -0.52],
      [-0.82, 0.02, -0.52],
      [-0.82, 0.96, -0.2],
    ],
    accent: "cobalt",
  },
  {
    from: "claude-acp",
    to: "opencode",
    points: [
      [-1.69, 0.02, 0.14],
      [-0.82, 0.02, 0.14],
      [-0.82, 0.96, 0.14],
    ],
    accent: "cobalt",
  },
  {
    from: "cursor",
    to: "opencode",
    points: [
      [-1.56, 0.02, 0.8],
      [-0.58, 0.02, 0.8],
      [-0.58, 0.02, 0.35],
      [-0.58, 0.96, 0.35],
    ],
    accent: "cobalt",
  },
  {
    from: "copilot",
    to: "opencode",
    points: [
      [-0.64, 0.02, 1.38],
      [0.05, 0.02, 1.38],
      [0.05, 0.02, 0.52],
      [0.05, 0.96, 0.52],
    ],
    accent: "cobalt",
  },
  {
    from: "opencode",
    to: "agents",
    points: [
      [1.1, 0.96, 0.12],
      [1.48, 0.96, 0.12],
      [1.48, 0.02, 0.32],
    ],
    accent: "emerald",
  },
  {
    from: "opencode",
    to: "substrate",
    points: [
      [0.15, 0.78, -0.05],
      [0.15, -0.92, -0.05],
    ],
    accent: "cobalt",
  },
  {
    from: "agents",
    to: "substrate",
    points: [
      [2.12, -0.1, 0.32],
      [2.12, -1.04, 0.32],
      [1.8, -1.04, 0.32],
    ],
    accent: "ink",
  },
];

function samplePolyline(
  pts: ReadonlyArray<THREE.Vector3>,
  t: number,
  out: THREE.Vector3,
): void {
  if (pts.length < 2) return;
  let total = 0;
  const lengths: Array<number> = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const len = pts[i]!.distanceTo(pts[i + 1]!);
    lengths.push(len);
    total += len;
  }
  if (total === 0) {
    out.copy(pts[0]!);
    return;
  }
  let dist = t * total;
  for (let i = 0; i < lengths.length; i++) {
    const segLen = lengths[i]!;
    if (dist <= segLen || i === lengths.length - 1) {
      const localT = segLen > 0 ? Math.min(1, Math.max(0, dist / segLen)) : 0;
      out.lerpVectors(pts[i]!, pts[i + 1]!, localT);
      return;
    }
    dist -= segLen;
  }
}

function slabMaterialPalette(group: NodeGroup): {
  readonly fill: number;
  readonly edge: number;
  readonly strip: number;
} {
  switch (group) {
    case "host":
      return { fill: 0x111827, edge: 0x7c97ff, strip: 0x3b66ff };
    case "harness":
      return { fill: 0xffffff, edge: 0x1e2636, strip: 0x2341e6 };
    case "agent":
      return { fill: 0x162030, edge: 0x34d399, strip: 0x10b981 };
    case "substrate":
      return { fill: 0xe6ecfc, edge: 0x2341e6, strip: 0x2341e6 };
  }
}

export function HeroTopology({
  nodes,
  label,
  hint,
  webglBadge,
  svgFallbackBadge,
  reducedMotionActive,
}: {
  readonly nodes: ReadonlyArray<TopologyNode>;
  readonly label: string;
  readonly hint: string;
  readonly webglBadge: string;
  readonly svgFallbackBadge: string;
  readonly reducedMotionActive: string;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const webglHostRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<string>(
    () => nodes[0]?.id ?? "opencode",
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [webglReady, setWebglReady] = useState(false);
  const renderMode: "svg" | "webgl" = !reducedMotion && webglReady ? "webgl" : "svg";

  const selectedIdRef = useRef(selectedId);
  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  const activeNode = useMemo(
    () => nodes.find((node) => node.id === selectedId) ?? nodes[0],
    [nodes, selectedId],
  );

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) {
      return;
    }

    const host = webglHostRef.current;
    const container = stageRef.current;
    if (!host || !container) return;

    const probeCanvas = document.createElement("canvas");
    const contextAttrs: WebGLContextAttributes = {
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    };
    const gl =
      probeCanvas.getContext("webgl2", contextAttrs) ||
      probeCanvas.getContext("webgl", contextAttrs);
    if (!gl) {
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: probeCanvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = styles.webglCanvas ?? "";
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, width / height, 0.1, 100);
    camera.position.set(4.75, 4.55, 7.25);
    camera.lookAt(0, -0.05, 0.08);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Architectural daylight studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e8, 1.35);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(6, 11, 7);
    const coolFill = new THREE.DirectionalLight(0x8aa4ff, 0.65);
    coolFill.position.set(-7, 4, -5);
    scene.add(hemi, keyLight, coolFill);

    // Subtle CAD floor coordinate grid
    const floorGrid = new THREE.GridHelper(9.6, 16, 0xc3cce0, 0xdfe4ee);
    floorGrid.position.set(0.1, -1.52, 0.05);
    const gridMaterials = Array.isArray(floorGrid.material)
      ? floorGrid.material
      : [floorGrid.material];
    for (const mat of gridMaterials) {
      mat.transparent = true;
      mat.opacity = 0.65;
    }
    rootGroup.add(floorGrid);

    // Subtle translucent bus plate uniting the middle tier
    const busDeckGeo = new THREE.BoxGeometry(5.8, 0.03, 3.35);
    const busDeckMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.42,
      roughness: 0.45,
      metalness: 0.05,
    });
    const busDeck = new THREE.Mesh(busDeckGeo, busDeckMat);
    busDeck.position.set(0.0, -0.1, 0.12);
    const busDeckEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(busDeckGeo),
      new THREE.LineBasicMaterial({
        color: 0x9aa6bc,
        transparent: true,
        opacity: 0.35,
      }),
    );
    busDeck.add(busDeckEdges);
    rootGroup.add(busDeck);

    // Machined architectural slabs per node
    const clickableMeshes: Array<THREE.Mesh> = [];
    const slabMap = new Map<
      string,
      {
        group: THREE.Group;
        baseY: number;
        edgeMat: THREE.LineBasicMaterial;
        stripMat: THREE.MeshBasicMaterial;
        baseEdgeColor: number;
      }
    >();

    for (const node of nodes) {
      const spec = SLAB_SPECS[node.id];
      if (!spec) continue;

      const palette = slabMaterialPalette(node.group);
      const nodeGroup = new THREE.Group();
      nodeGroup.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);

      const boxGeo = new THREE.BoxGeometry(
        spec.size[0],
        spec.size[1],
        spec.size[2],
      );
      const isVault = node.group === "substrate";
      const boxMat = new THREE.MeshStandardMaterial({
        color: palette.fill,
        roughness: isVault ? 0.35 : node.group === "host" ? 0.28 : 0.48,
        metalness: node.group === "host" ? 0.22 : 0.06,
        transparent: isVault,
        opacity: isVault ? 0.86 : 1,
      });
      const mesh = new THREE.Mesh(boxGeo, boxMat);
      mesh.userData = { nodeId: node.id };

      const edgeMat = new THREE.LineBasicMaterial({
        color: palette.edge,
        transparent: true,
        opacity: isVault ? 0.72 : 0.85,
      });
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), edgeMat);

      // Precision optical indicator strip recessed into the top face
      const stripGeo = new THREE.BoxGeometry(
        spec.size[0] * 0.68,
        0.025,
        Math.min(0.08, spec.size[2] * 0.2),
      );
      const stripMat = new THREE.MeshBasicMaterial({
        color: palette.strip,
        transparent: true,
        opacity: 0.45,
      });
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(0, spec.size[1] / 2 + 0.015, 0);

      nodeGroup.add(mesh, edges, strip);

      // Extra milled detail ring on the OpenCode V2 Host monolith
      if (node.group === "host") {
        const bezelGeo = new THREE.BoxGeometry(
          spec.size[0] * 0.82,
          0.03,
          spec.size[2] * 0.72,
        );
        const bezelEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(bezelGeo),
          new THREE.LineBasicMaterial({
            color: 0x2341e6,
            transparent: true,
            opacity: 0.75,
          }),
        );
        bezelEdges.position.set(0, spec.size[1] / 2 + 0.02, 0);
        nodeGroup.add(bezelEdges);
      }

      // Internal hall grid engraving on the Substrate base vault
      if (isVault) {
        for (let i = -1.35; i <= 1.35; i += 0.9) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(i, spec.size[1] / 2 + 0.008, -spec.size[2] * 0.42),
            new THREE.Vector3(i, spec.size[1] / 2 + 0.008, spec.size[2] * 0.42),
          ]);
          const hallLine = new THREE.Line(
            lineGeo,
            new THREE.LineBasicMaterial({
              color: 0x2341e6,
              transparent: true,
              opacity: 0.25,
            }),
          );
          nodeGroup.add(hallLine);
        }
      }

      rootGroup.add(nodeGroup);
      clickableMeshes.push(mesh);
      slabMap.set(node.id, {
        group: nodeGroup,
        baseY: spec.pos[1],
        edgeMat,
        stripMat,
        baseEdgeColor: palette.edge,
      });
    }

    // Orthogonal Manhattan bus conduits & optical packets
    const busAnimators: Array<{
      from: string;
      to: string;
      lineMat: THREE.LineBasicMaterial;
      packet: THREE.Mesh;
      pts: ReadonlyArray<THREE.Vector3>;
      phase: number;
    }> = [];

    BUS_ROUTES.forEach((route, idx) => {
      const pts = route.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const hex =
        route.accent === "emerald"
          ? 0x0e8259
          : route.accent === "ink"
            ? 0x475569
            : 0x2341e6;
      const lineMat = new THREE.LineBasicMaterial({
        color: hex,
        transparent: true,
        opacity: 0.32,
      });
      const line = new THREE.Line(lineGeo, lineMat);

      const packetGeo = new THREE.BoxGeometry(0.11, 0.055, 0.11);
      const packetMat = new THREE.MeshBasicMaterial({ color: hex });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      rootGroup.add(line, packet);

      busAnimators.push({
        from: route.from,
        to: route.to,
        lineMat,
        packet,
        pts,
        phase: (idx * 0.17) % 1,
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const packetPos = new THREE.Vector3();
    let targetRotY = -0.18;
    let targetRotX = 0.04;
    let isVisible = true;
    let disposed = false;
    let announcedReady = false;

    const updatePointer = (event: PointerEvent) => {
      if (!renderer) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      updatePointer(event);
      targetRotY = -0.18 + pointer.x * 0.2;
      targetRotX = 0.04 - pointer.y * 0.08;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (renderer) {
        renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "default";
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      const hitId = hits[0]?.object.userData?.nodeId;
      if (typeof hitId === "string") {
        setSelectedId(hitId);
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);

    const timer = new THREE.Timer();
    timer.connect(document);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      if (!disposed) {
        setWebglReady(false);
      }
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const onResize = () => {
      if (!renderer || !container || disposed) return;
      const nextW = Math.max(container.clientWidth, 320);
      const nextH = Math.max(container.clientHeight, 320);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      if (!renderer || disposed || !isVisible) return;
      if (!announcedReady) {
        announcedReady = true;
        setWebglReady(true);
      }
      timer.update();
      const elapsed = timer.getElapsed();
      const activeId = selectedIdRef.current;

      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        targetRotY + Math.sin(elapsed * 0.28) * 0.055,
        0.05,
      );
      rootGroup.rotation.x = THREE.MathUtils.lerp(
        rootGroup.rotation.x,
        targetRotX,
        0.05,
      );

      for (const [nodeId, slab] of slabMap) {
        const selected = nodeId === activeId;
        const lift = selected ? (nodeId === "substrate" ? 0.08 : 0.16) : 0;
        slab.group.position.y = THREE.MathUtils.lerp(
          slab.group.position.y,
          slab.baseY + lift,
          0.12,
        );
        slab.edgeMat.color.setHex(selected ? 0x2341e6 : slab.baseEdgeColor);
        slab.edgeMat.opacity = selected ? 1.0 : 0.65;
        slab.stripMat.opacity = selected ? 1.0 : 0.35;
      }

      for (const bus of busAnimators) {
        const activeBus = bus.from === activeId || bus.to === activeId;
        bus.lineMat.opacity = activeBus ? 0.92 : 0.24;
        const t = (elapsed * (activeBus ? 0.48 : 0.2) + bus.phase) % 1;
        samplePolyline(bus.pts, t, packetPos);
        bus.packet.position.copy(packetPos);
        bus.packet.scale.setScalar(activeBus ? 1.25 : 0.72);
      }

      renderer.render(scene, camera);
    };

    renderer.setAnimationLoop(animate);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !renderer || disposed) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          renderer.setAnimationLoop(animate);
        } else {
          renderer.setAnimationLoop(null);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      renderer?.domElement.removeEventListener("pointermove", onPointerMove);
      renderer?.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer?.domElement.removeEventListener("webglcontextlost", onContextLost);
      timer.dispose();
      renderer?.setAnimationLoop(null);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Line ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          for (const material of materials) {
            material.dispose();
          }
        }
      });
      renderer?.dispose();
      host.replaceChildren();
    };
  }, [nodes, reducedMotion]);

  return (
    <div className={styles.wrap} data-testid="hero-topology" data-mode={renderMode}>
      <div className={styles.stageBar}>
        <span className={styles.stageLabel}>{label}</span>
        <span className={styles.modeStatus} data-testid="topology-mode-badge">
          {reducedMotion
            ? reducedMotionActive
            : renderMode === "webgl"
              ? webglBadge
              : svgFallbackBadge}
        </span>
      </div>

      <div ref={stageRef} className={styles.stage}>
        <div
          ref={webglHostRef}
          className={`${styles.webglLayer} ${renderMode === "webgl" ? styles.webglVisible : styles.webglHidden}`}
        />

        {renderMode === "svg" ? (
          <svg
            className={styles.svgStage}
            viewBox="0 0 640 440"
            role="img"
            aria-label={label}
            data-testid="topology-svg-fallback"
          >
            {/* Precision architectural CAD grid */}
            <defs>
              <pattern
                id="cad-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="rgba(10, 13, 20, 0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="640" height="440" fill="url(#cad-grid)" />

            {/* Tier guidelines */}
            <line
              x1="32"
              y1="98"
              x2="608"
              y2="98"
              stroke="rgba(10, 13, 20, 0.08)"
              strokeDasharray="3 5"
            />
            <line
              x1="32"
              y1="382"
              x2="608"
              y2="382"
              stroke="rgba(35, 65, 230, 0.14)"
              strokeDasharray="3 5"
            />

            {/* Orthogonal architectural bus traces */}
            {[
              { id: "devin", d: "M 182 155 L 244 155 L 244 98 L 280 98" },
              { id: "antigravity", d: "M 182 201 L 256 201 L 256 98 L 280 98" },
              { id: "claude-acp", d: "M 182 247 L 268 247 L 268 122" },
              { id: "cursor", d: "M 182 293 L 280 293 L 280 122" },
              { id: "copilot", d: "M 320 331 L 348 331 L 348 122" },
              { id: "agents", d: "M 444 98 L 539 98 L 539 192" },
              { id: "substrate", d: "M 362 122 L 362 360" },
            ].map((trace) => {
              const active =
                selectedId === trace.id || selectedId === "opencode";
              return (
                <path
                  key={trace.id}
                  d={trace.d}
                  fill="none"
                  stroke={
                    trace.id === "agents"
                      ? "#0E8259"
                      : active
                        ? "#2341E6"
                        : "rgba(10, 13, 20, 0.22)"
                  }
                  strokeWidth={active ? 2 : 1.2}
                />
              );
            })}

            {/* Interactive architectural module blocks */}
            {nodes.map((node) => {
              const spec = SLAB_SPECS[node.id];
              if (!spec) return null;
              const selected = node.id === selectedId;
              const isHost = node.group === "host";
              const isAgent = node.group === "agent";
              const isVault = node.group === "substrate";
              const x = spec.svgX - spec.svgW / 2;
              const y = spec.svgY - spec.svgH / 2;

              const fill = isHost
                ? "#0B0E14"
                : isAgent
                  ? "#121722"
                  : isVault
                    ? "#EAF0FF"
                    : "#FFFFFF";
              const stroke = selected
                ? "#2341E6"
                : isVault
                  ? "#2341E6"
                  : isHost || isAgent
                    ? "#2B364D"
                    : "rgba(10, 13, 20, 0.24)";
              const textFill = isHost || isAgent ? "#F4F6FA" : "#0A0D14";

              return (
                <g
                  key={node.id}
                  className={styles.svgNode}
                  onClick={() => setSelectedId(node.id)}
                  tabIndex={0}
                  role="button"
                  aria-label={node.label}
                  aria-pressed={selected}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={spec.svgW}
                    height={spec.svgH}
                    rx="4"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={selected ? 2.2 : 1.2}
                  />
                  {selected ? (
                    <rect
                      x={x + 6}
                      y={y + 6}
                      width="4"
                      height={spec.svgH - 12}
                      rx="2"
                      fill={isAgent ? "#0E8259" : "#2341E6"}
                    />
                  ) : null}
                  <text
                    x={spec.svgX}
                    y={spec.svgY + 4}
                    textAnchor="middle"
                    fill={textFill}
                    fontSize="11.5"
                    fontWeight={selected ? "600" : "500"}
                    fontFamily="var(--font-sans-stack)"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : null}
      </div>

      {/* Minimal hairline index strip — zero pill clutter */}
      <div className={styles.indexStrip} role="group" aria-label={hint}>
        {nodes.map((node) => {
          const selected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              className={styles.indexBtn}
              data-group={node.group}
              data-selected={selected ? "true" : "false"}
              aria-pressed={selected}
              data-testid={`topology-node-${node.id}`}
              onClick={() => setSelectedId(node.id)}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <div className={styles.readout} data-testid="topology-detail">
          <div className={styles.readoutMeta}>
            <strong className={styles.readoutTitle}>{activeNode.label}</strong>
            <code className={styles.readoutSub}>{activeNode.sublabel}</code>
          </div>
          <p className={styles.readoutBody}>{activeNode.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
