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

interface NodeCoords {
  readonly x3: number;
  readonly y3: number;
  readonly z3: number;
  readonly x2: number;
  readonly y2: number;
}

const NODE_COORDS: Record<string, NodeCoords> = {
  opencode: { x3: 0, y3: 0, z3: 0, x2: 240, y2: 165 },
  devin: { x3: -2.35, y3: 1.35, z3: 0.45, x2: 88, y2: 64 },
  antigravity: { x3: -2.55, y3: 0.1, z3: -0.4, x2: 72, y2: 146 },
  "claude-acp": { x3: -2.1, y3: -1.25, z3: 0.55, x2: 96, y2: 248 },
  cursor: { x3: -0.35, y3: 1.9, z3: -0.5, x2: 224, y2: 46 },
  copilot: { x3: -0.45, y3: -1.85, z3: -0.35, x2: 222, y2: 282 },
  agents: { x3: 2.15, y3: -1.05, z3: 0.5, x2: 392, y2: 240 },
  substrate: { x3: 2.2, y3: 1.15, z3: -0.3, x2: 392, y2: 86 },
};

const EDGES: ReadonlyArray<readonly [string, string]> = [
  ["opencode", "devin"],
  ["opencode", "antigravity"],
  ["opencode", "claude-acp"],
  ["opencode", "cursor"],
  ["opencode", "copilot"],
  ["opencode", "agents"],
  ["opencode", "substrate"],
  ["antigravity", "agents"],
  ["substrate", "antigravity"],
  ["substrate", "cursor"],
];

function groupHexColor(group: NodeGroup): number {
  switch (group) {
    case "host":
      return 0xf4f6fa;
    case "harness":
      return 0xff6b2b;
    case "agent":
      return 0x10b981;
    case "substrate":
      return 0x38bdf8;
  }
}

function groupCssVar(group: NodeGroup): string {
  switch (group) {
    case "host":
      return "#F4F6FA";
    case "harness":
      return "var(--accent-steward)";
    case "agent":
      return "var(--accent-verified)";
    case "substrate":
      return "var(--accent-substrate)";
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

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 260);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = styles.webglCanvas ?? "";
    renderer.domElement.setAttribute("aria-hidden", "true");

    host.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);
    camera.lookAt(0, 0, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.8);
    keyLight.position.set(4, 5, 6);
    const rimLight = new THREE.DirectionalLight(0xff6b2b, 1.4);
    rimLight.position.set(-5, -3, 4);
    scene.add(ambient, keyLight, rimLight);

    const ringGeo = new THREE.RingGeometry(2.35, 2.38, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    rootGroup.add(orbitRing);

    const clickableMeshes: Array<THREE.Mesh> = [];
    const nodeObjects = new Map<
      string,
      { mesh: THREE.Mesh; halo: THREE.Mesh; baseScale: number }
    >();

    for (const node of nodes) {
      const coord = NODE_COORDS[node.id] ?? { x3: 0, y3: 0, z3: 0, x2: 240, y2: 165 };
      const isHost = node.group === "host";
      const radius = isHost ? 0.36 : 0.21;
      const geo = isHost
        ? new THREE.OctahedronGeometry(radius, 1)
        : new THREE.IcosahedronGeometry(radius, 1);
      const color = groupHexColor(node.group);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: isHost ? 0.32 : 0.24,
        roughness: 0.3,
        metalness: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(coord.x3, coord.y3, coord.z3);
      mesh.userData = { nodeId: node.id };

      const haloGeo = new THREE.RingGeometry(radius * 1.45, radius * 1.72, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(mesh.position);
      rootGroup.add(mesh, halo);

      clickableMeshes.push(mesh);
      nodeObjects.set(node.id, { mesh, halo, baseScale: 1 });
    }

    const edgeLines: Array<{
      from: string;
      to: string;
      line: THREE.Line;
      packet: THREE.Mesh;
      phase: number;
      start: THREE.Vector3;
      end: THREE.Vector3;
    }> = [];

    EDGES.forEach(([fromId, toId], idx) => {
      const fromCoord = NODE_COORDS[fromId];
      const toCoord = NODE_COORDS[toId];
      if (!fromCoord || !toCoord) return;
      const start = new THREE.Vector3(fromCoord.x3, fromCoord.y3, fromCoord.z3);
      const end = new THREE.Vector3(toCoord.x3, toCoord.y3, toCoord.z3);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([start, end]);
      const lineMat = new THREE.LineBasicMaterial({
        color: toId === "substrate" || fromId === "substrate" ? 0x38bdf8 : 0xff6b2b,
        transparent: true,
        opacity: 0.28,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      const packetGeo = new THREE.SphereGeometry(0.055, 10, 10);
      const packetMat = new THREE.MeshBasicMaterial({
        color: toId === "substrate" || fromId === "substrate" ? 0x7dd3fc : 0xffb28e,
      });
      const packet = new THREE.Mesh(packetGeo, packetMat);
      rootGroup.add(line, packet);
      edgeLines.push({
        from: fromId,
        to: toId,
        line,
        packet,
        phase: (idx * 0.19) % 1,
        start,
        end,
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let targetRotX = 0.08;
    let targetRotY = -0.14;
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
      targetRotY = pointer.x * 0.28 - 0.08;
      targetRotX = -pointer.y * 0.16 + 0.06;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (renderer) {
        renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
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
      const nextWidth = Math.max(container.clientWidth, 300);
      const nextHeight = Math.max(container.clientHeight, 260);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      if (!renderer || disposed || !isVisible) return;
      if (!announcedReady) {
        announcedReady = true;
        setWebglReady(true);
      }
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      const activeId = selectedIdRef.current;

      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        targetRotY + Math.sin(elapsed * 0.35) * 0.12,
        0.06,
      );
      rootGroup.rotation.x = THREE.MathUtils.lerp(
        rootGroup.rotation.x,
        targetRotX,
        0.06,
      );

      for (const [nodeId, obj] of nodeObjects) {
        const selected = nodeId === activeId;
        const targetScale = selected ? 1.32 : 1.0;
        const nextScale = THREE.MathUtils.lerp(obj.mesh.scale.x, targetScale, 0.14);
        obj.mesh.scale.setScalar(nextScale);
        obj.mesh.rotation.y += delta * (selected ? 1.1 : 0.35);
        obj.halo.lookAt(camera.position);
        const haloMat = obj.halo.material as THREE.MeshBasicMaterial;
        haloMat.opacity = selected ? 0.78 : 0.2;
        obj.halo.scale.setScalar(selected ? 1.25 : 1.0);
      }

      for (const edge of edgeLines) {
        const activeEdge = edge.from === activeId || edge.to === activeId;
        const lineMat = edge.line.material as THREE.LineBasicMaterial;
        lineMat.opacity = activeEdge ? 0.85 : 0.2;
        const t = (elapsed * (activeEdge ? 0.55 : 0.25) + edge.phase) % 1;
        edge.packet.position.lerpVectors(edge.start, edge.end, t);
        edge.packet.scale.setScalar(activeEdge ? 1.35 : 0.8);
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
          object instanceof THREE.Line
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
    <div className={styles.panel} data-testid="hero-topology" data-mode={renderMode}>
      <div className={styles.panelHeader}>
        <span className={styles.panelTitle}>{label}</span>
        <span
          className={`mono-chip ${renderMode === "webgl" ? "mono-chip--substrate" : ""}`}
          data-testid="topology-mode-badge"
        >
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
            viewBox="0 0 480 330"
            role="img"
            aria-label={label}
            data-testid="topology-svg-fallback"
          >
            <defs>
              <radialGradient id="topology-glow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.16)" />
                <stop offset="100%" stopColor="rgba(7, 9, 13, 0)" />
              </radialGradient>
            </defs>
            <circle cx="240" cy="165" r="145" fill="url(#topology-glow)" />
            <circle
              cx="240"
              cy="165"
              r="116"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 4"
            />
            {EDGES.map(([fromId, toId]) => {
              const a = NODE_COORDS[fromId];
              const b = NODE_COORDS[toId];
              if (!a || !b) return null;
              const isHighlighted = fromId === selectedId || toId === selectedId;
              const isSubstrateEdge = fromId === "substrate" || toId === "substrate";
              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={a.x2}
                  y1={a.y2}
                  x2={b.x2}
                  y2={b.y2}
                  stroke={isSubstrateEdge ? "#38BDF8" : "#FF6B2B"}
                  strokeWidth={isHighlighted ? 2.2 : 1.1}
                  strokeOpacity={isHighlighted ? 0.9 : 0.28}
                />
              );
            })}
            {nodes.map((node) => {
              const coord = NODE_COORDS[node.id] ?? { x2: 240, y2: 165 };
              const selected = node.id === selectedId;
              const fill = groupCssVar(node.group);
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
                  <circle
                    cx={coord.x2}
                    cy={coord.y2}
                    r={selected ? 16 : 11}
                    fill="rgba(7, 9, 13, 0.9)"
                    stroke={fill}
                    strokeWidth={selected ? 2.5 : 1.6}
                  />
                  <circle
                    cx={coord.x2}
                    cy={coord.y2}
                    r={selected ? 6 : 4}
                    fill={fill}
                  />
                  <text
                    x={coord.x2}
                    y={coord.y2 + (coord.y2 > 220 ? 28 : -18)}
                    textAnchor="middle"
                    fill={selected ? "#F4F6FA" : "#94A3B8"}
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : null}
      </div>

      <div className={styles.nodeStrip} role="group" aria-label={hint}>
        {nodes.map((node) => {
          const selected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              className={styles.nodePill}
              data-group={node.group}
              data-selected={selected ? "true" : "false"}
              aria-pressed={selected}
              data-testid={`topology-node-${node.id}`}
              onClick={() => setSelectedId(node.id)}
            >
              <span className={styles.nodeDot} aria-hidden="true" />
              <span>{node.label}</span>
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <div className={styles.detailBox} data-testid="topology-detail">
          <div className={styles.detailHead}>
            <strong className={styles.detailTitle}>{activeNode.label}</strong>
            <span className={styles.detailSub}>{activeNode.sublabel}</span>
          </div>
          <p className={styles.detailBody}>{activeNode.detail}</p>
        </div>
      ) : null}
    </div>
  );
}
