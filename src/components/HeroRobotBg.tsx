import React, { useEffect, useRef } from 'react';

interface HeroRobotBgProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

type MotionMode = 'MOVC' | 'MOVJ' | 'SCAN';

interface Trajectory {
  mode: MotionMode;
  startTime: number;
  duration: number;
  dwellUntil: number;
  p0x: number;
  p0y: number;
  p1x: number;
  p1y: number;
  p2x: number;
  p2y: number;
  p3x: number;
  p3y: number;
  jStart1: number;
  jStart2: number;
  jEnd1: number;
  jEnd2: number;
  arcCx: number;
  arcCy: number;
  arcR: number;
  arcStartAng: number;
  arcSweep: number;
}

const normalizeAngle = (a: number) => {
  let out = a;
  while (out > Math.PI) out -= Math.PI * 2;
  while (out < -Math.PI) out += Math.PI * 2;
  return out;
};

/**
 * Full-bleed Hero background articulated robotic arm.
 * Uses 3-DOF planar IK (J2, J3, J5) where the wrist actively counter-rotates
 * to hold a constant vertical TCP orientation (+90 deg downward):
 * - Smoothly tracks the user's pointer when active inside the Hero.
 * - Runs varied non-linear autonomous trajectories (MOVC, MOVJ, SCAN) when idle.
 */
export const HeroRobotBg: React.FC<HeroRobotBgProps> = ({ containerRef }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const envOuterRef = useRef<SVGCircleElement | null>(null);
  const envMidRef = useRef<SVGCircleElement | null>(null);
  const envInnerRef = useRef<SVGCircleElement | null>(null);
  const datumVertRef = useRef<SVGLineElement | null>(null);
  const floorLineRef = useRef<SVGLineElement | null>(null);
  const floorTicksRef = useRef<SVGGElement | null>(null);
  const baseGlowRef = useRef<SVGCircleElement | null>(null);
  const tcpGlowRef = useRef<SVGCircleElement | null>(null);
  const baseGroupRef = useRef<SVGGElement | null>(null);

  const link1OuterRef = useRef<SVGLineElement | null>(null);
  const link1InnerRef = useRef<SVGLineElement | null>(null);
  const link2OuterRef = useRef<SVGLineElement | null>(null);
  const link2InnerRef = useRef<SVGLineElement | null>(null);
  const link3Ref = useRef<SVGLineElement | null>(null);
  const targetTetherRef = useRef<SVGLineElement | null>(null);

  const j2Ref = useRef<SVGGElement | null>(null);
  const j3Ref = useRef<SVGGElement | null>(null);
  const j5Ref = useRef<SVGGElement | null>(null);
  const tcpRef = useRef<SVGGElement | null>(null);
  const telemetryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 1200;
    let height = container.clientHeight || 620;

    // Constant target world-space TCP orientation: straight down (+90 deg in SVG coords)
    const TARGET_TCP_ORIENTATION = Math.PI / 2;

    const getGeometry = () => {
      const isCompact = width < 768;
      const bx = isCompact ? width * 0.84 : Math.min(width * 0.80, width - 130);
      const by = height - 34;
      const scale = Math.max(
        250,
        Math.min(width * (isCompact ? 0.68 : 0.62), height * 1.12, 680)
      );
      const l1 = scale * 0.54;
      const l2 = scale * 0.48;
      const l3 = scale * 0.125;
      return { bx, by, l1, l2, l3 };
    };

    let geom = getGeometry();

    // 3-DOF planar IK: places wrist center (J5) directly above TCP to preserve constant tool angle
    const solveIK = (tx: number, ty: number, desiredOrientation: number) => {
      const { bx, by, l1, l2, l3 } = geom;
      const clampedTcpY = Math.min(ty, by + 4);

      // Desired wrist center sits l3 behind TCP along desired tool orientation
      const desWx = tx - Math.cos(desiredOrientation) * l3;
      const desWy = clampedTcpY - Math.sin(desiredOrientation) * l3;

      const rawDx = desWx - bx;
      const rawDy = desWy - by;
      const rawDist = Math.hypot(rawDx, rawDy) || 1;

      const wMax = l1 + l2 - 5;
      const wMin = Math.abs(l1 - l2) + 18;
      const wDist = Math.max(wMin, Math.min(wMax, rawDist));

      const wx = bx + (rawDx / rawDist) * wDist;
      const wy = by + (rawDy / rawDist) * wDist;

      // Elbow-up Law of Cosines
      const phi = Math.atan2(wy - by, wx - bx);
      const cosA = Math.max(
        -1,
        Math.min(1, (l1 * l1 + wDist * wDist - l2 * l2) / (2 * l1 * wDist))
      );
      const angleA = Math.acos(cosA);
      const theta1 = phi + angleA;

      const j3x = bx + Math.cos(theta1) * l1;
      const j3y = by + Math.sin(theta1) * l1;
      const theta2 = Math.atan2(wy - j3y, wx - j3x);

      const j5x = j3x + Math.cos(theta2) * l2;
      const j5y = j3y + Math.sin(theta2) * l2;

      return {
        theta1,
        theta2,
        j3x,
        j3y,
        j5x,
        j5y,
        beyondReach: rawDist > wMax + 14,
        clampedTcpY,
      };
    };

    const solveFK = (theta1: number, theta2: number, wristWorldAngle: number) => {
      const { bx, by, l1, l2, l3 } = geom;
      const j3x = bx + Math.cos(theta1) * l1;
      const j3y = by + Math.sin(theta1) * l1;
      const j5x = j3x + Math.cos(theta2) * l2;
      const j5y = j3y + Math.sin(theta2) * l2;
      const finalTcpX = j5x + Math.cos(wristWorldAngle) * l3;
      const finalTcpY = j5y + Math.sin(wristWorldAngle) * l3;
      return { j3x, j3y, j5x, j5y, finalTcpX, finalTcpY };
    };

    const clampPointToWorkspace = (x: number, y: number) => {
      const { bx, by, l1, l2 } = geom;
      const reach = l1 + l2;
      const minX = Math.max(width * 0.1, bx - reach * 0.92);
      const maxX = Math.min(width * 0.92, bx + reach * 0.22);
      const minY = Math.max(height * 0.14, by - reach * 0.88);
      const maxY = by - 28;
      return {
        x: Math.max(minX, Math.min(maxX, x)),
        y: Math.max(minY, Math.min(maxY, y)),
      };
    };

    // Pointer tracking state
    let pointerActive = false;
    let lastPointerTime = 0;
    let pointerX = geom.bx - geom.l1 * 0.88;
    let pointerY = geom.by - geom.l1 * 0.55;

    let curX = pointerX;
    let curY = pointerY;
    const initIK = solveIK(curX, curY, TARGET_TCP_ORIENTATION);
    let curTheta1 = initIK.theta1;
    let curTheta2 = initIK.theta2;
    // Track actual J5 relative angle so wrist servo shows realistic active compensation
    let curWristRel = normalizeAngle(TARGET_TCP_ORIENTATION - curTheta2);

    let traj: Trajectory = {
      mode: 'MOVC',
      startTime: performance.now(),
      duration: 1800,
      dwellUntil: 0,
      p0x: curX,
      p0y: curY,
      p1x: curX,
      p1y: curY,
      p2x: curX,
      p2y: curY,
      p3x: curX,
      p3y: curY,
      jStart1: curTheta1,
      jStart2: curTheta2,
      jEnd1: curTheta1,
      jEnd2: curTheta2,
      arcCx: curX,
      arcCy: curY,
      arcR: 80,
      arcStartAng: 0,
      arcSweep: Math.PI * 0.7,
    };

    const pickRandomTarget = (fromX: number, fromY: number) => {
      const { bx, by, l1, l2, l3 } = geom;
      const maxReach = l1 + l2 - 18;
      const minReach = Math.max(Math.abs(l1 - l2) + 46, maxReach * 0.34);

      const minX = Math.max(width * 0.12, bx - maxReach * 0.94);
      const maxX = Math.min(width * 0.92, bx + maxReach * 0.22);
      const minY = Math.max(height * 0.16, by - maxReach * 0.88);
      const maxY = by - 32;

      let bestX = fromX;
      let bestY = fromY;
      let bestScore = -1;

      for (let i = 0; i < 20; i++) {
        const angle = (-174 + Math.random() * 110) * (Math.PI / 180);
        const radius = minReach + Math.random() * (maxReach - minReach);
        // Sample wrist position, then shift down by l3 to get reachable TCP
        const cx = bx + Math.cos(angle) * radius;
        const cy = by + Math.sin(angle) * radius + l3;

        if (cx < minX || cx > maxX || cy < minY || cy > maxY) continue;

        const travel = Math.hypot(cx - fromX, cy - fromY);
        const score = travel + Math.random() * 140;
        if (travel >= maxReach * 0.32 && score > bestScore) {
          bestScore = score;
          bestX = cx;
          bestY = cy;
        }
      }

      if (bestScore < 0) {
        bestX = minX + Math.random() * Math.max(40, maxX - minX);
        bestY = minY + Math.random() * Math.max(40, maxY - minY);
      }

      return { x: bestX, y: bestY };
    };

    const planNextTrajectory = (fromX: number, fromY: number, now: number) => {
      const end = pickRandomTarget(fromX, fromY);
      const dx = end.x - fromX;
      const dy = end.y - fromY;
      const dist = Math.hypot(dx, dy) || 1;

      const roll = Math.random();
      const mode: MotionMode = roll < 0.55 ? 'MOVC' : roll < 0.82 ? 'MOVJ' : 'SCAN';
      const dwell = 350 + Math.random() * 950;

      if (mode === 'SCAN') {
        const arcR = Math.max(65, Math.min(165, dist * (0.35 + Math.random() * 0.25)));
        const dirToEnd = Math.atan2(dy, dx);
        const side = Math.random() < 0.5 ? 1 : -1;
        const centerAngle = dirToEnd + side * (Math.PI / 2) * (0.65 + Math.random() * 0.35);
        const clampedCenter = clampPointToWorkspace(
          fromX + Math.cos(centerAngle) * arcR,
          fromY + Math.sin(centerAngle) * arcR
        );

        const actualR = Math.max(55, Math.hypot(fromX - clampedCenter.x, fromY - clampedCenter.y));
        const startAng = Math.atan2(fromY - clampedCenter.y, fromX - clampedCenter.x);
        const sweep = -side * (Math.PI * (0.45 + Math.random() * 0.65));
        const arcLen = Math.abs(sweep) * actualR;
        const duration = Math.max(1500, Math.min(3000, (arcLen / (190 + Math.random() * 70)) * 1000));

        traj = {
          ...traj,
          mode: 'SCAN',
          startTime: now,
          duration,
          dwellUntil: now + duration + dwell,
          p0x: fromX,
          p0y: fromY,
          p3x: clampedCenter.x + Math.cos(startAng + sweep) * actualR,
          p3y: clampedCenter.y + Math.sin(startAng + sweep) * actualR,
          arcCx: clampedCenter.x,
          arcCy: clampedCenter.y,
          arcR: actualR,
          arcStartAng: startAng,
          arcSweep: sweep,
        };
        return;
      }

      if (mode === 'MOVJ') {
        const startIK = solveIK(fromX, fromY, TARGET_TCP_ORIENTATION);
        const endIK = solveIK(end.x, end.y, TARGET_TCP_ORIENTATION);
        const duration = Math.max(1300, Math.min(2800, (dist / (220 + Math.random() * 80)) * 1000));

        traj = {
          ...traj,
          mode: 'MOVJ',
          startTime: now,
          duration,
          dwellUntil: now + duration + dwell,
          p0x: fromX,
          p0y: fromY,
          p3x: end.x,
          p3y: end.y,
          jStart1: startIK.theta1,
          jStart2: startIK.theta2,
          jEnd1: endIK.theta1,
          jEnd2: endIK.theta2,
        };
        return;
      }

      // MOVC: Cubic Bezier curved arc or subtle S-curve
      const perpX = -dy / dist;
      const perpY = dx / dist;
      const sCurve = Math.random() < 0.35;
      const sign1 = Math.random() < 0.5 ? 1 : -1;
      const sign2 = sCurve ? -sign1 : sign1;
      const bow1 = dist * (0.28 + Math.random() * 0.34) * sign1;
      const bow2 = dist * (0.24 + Math.random() * 0.32) * sign2;

      const cp1 = clampPointToWorkspace(
        fromX + dx * 0.32 + perpX * bow1,
        fromY + dy * 0.32 + perpY * bow1
      );
      const cp2 = clampPointToWorkspace(
        fromX + dx * 0.68 + perpX * bow2,
        fromY + dy * 0.68 + perpY * bow2
      );

      const approxLen = dist * 1.25;
      const duration = Math.max(1400, Math.min(3100, (approxLen / (210 + Math.random() * 85)) * 1000));

      traj = {
        ...traj,
        mode: 'MOVC',
        startTime: now,
        duration,
        dwellUntil: now + duration + dwell,
        p0x: fromX,
        p0y: fromY,
        p1x: cp1.x,
        p1y: cp1.y,
        p2x: cp2.x,
        p2y: cp2.y,
        p3x: end.x,
        p3y: end.y,
      };
    };

    const updateStaticChrome = () => {
      geom = getGeometry();
      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `0 0 ${width} ${height}`);
      }
      const totalReach = geom.l1 + geom.l2 + geom.l3;
      const midReach = totalReach * 0.68;
      const innerReach = Math.abs(geom.l1 - geom.l2) + geom.l3 + 30;

      if (envOuterRef.current) {
        envOuterRef.current.setAttribute('cx', String(geom.bx));
        envOuterRef.current.setAttribute('cy', String(geom.by));
        envOuterRef.current.setAttribute('r', String(totalReach));
      }
      if (envMidRef.current) {
        envMidRef.current.setAttribute('cx', String(geom.bx));
        envMidRef.current.setAttribute('cy', String(geom.by));
        envMidRef.current.setAttribute('r', String(midReach));
      }
      if (envInnerRef.current) {
        envInnerRef.current.setAttribute('cx', String(geom.bx));
        envInnerRef.current.setAttribute('cy', String(geom.by));
        envInnerRef.current.setAttribute('r', String(innerReach));
      }
      if (baseGlowRef.current) {
        baseGlowRef.current.setAttribute('cx', String(geom.bx - totalReach * 0.22));
        baseGlowRef.current.setAttribute('cy', String(geom.by - totalReach * 0.34));
        baseGlowRef.current.setAttribute('r', String(totalReach * 0.85));
      }
      if (datumVertRef.current) {
        datumVertRef.current.setAttribute('x1', String(geom.bx));
        datumVertRef.current.setAttribute('x2', String(geom.bx));
        datumVertRef.current.setAttribute('y1', '0');
        datumVertRef.current.setAttribute('y2', String(geom.by + 24));
      }
      if (floorLineRef.current) {
        floorLineRef.current.setAttribute('x1', '0');
        floorLineRef.current.setAttribute('x2', String(width));
        floorLineRef.current.setAttribute('y1', String(geom.by + 24));
        floorLineRef.current.setAttribute('y2', String(geom.by + 24));
      }
      if (floorTicksRef.current) {
        const yFloor = geom.by + 24;
        const step = 96;
        const lines: string[] = [];
        for (let x = geom.bx; x >= 24; x -= step) {
          const major = Math.round((geom.bx - x) / step) % 2 === 0;
          lines.push(
            `<line x1="${x}" y1="${yFloor}" x2="${x}" y2="${yFloor - (major ? 8 : 4)}" stroke="#334155" stroke-opacity="${major ? 0.55 : 0.3}" stroke-width="1" />`
          );
        }
        for (let x = geom.bx + step; x <= width - 24; x += step) {
          lines.push(
            `<line x1="${x}" y1="${yFloor}" x2="${x}" y2="${yFloor - 4}" stroke="#334155" stroke-opacity="0.3" stroke-width="1" />`
          );
        }
        floorTicksRef.current.innerHTML = lines.join('');
      }
      if (baseGroupRef.current) {
        baseGroupRef.current.setAttribute('transform', `translate(${geom.bx}, ${geom.by})`);
      }
      if (j2Ref.current) {
        j2Ref.current.setAttribute('transform', `translate(${geom.bx}, ${geom.by})`);
      }
    };

    updateStaticChrome();
    planNextTrajectory(curX, curY, performance.now());

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width || width;
        height = entry.contentRect.height || height;
        updateStaticChrome();
        if (!pointerActive) {
          planNextTrajectory(curX, curY, performance.now());
        }
      }
    });
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerActive = true;
      lastPointerTime = performance.now();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      if (pointerActive) {
        pointerActive = false;
        planNextTrajectory(curX, curY, performance.now());
      }
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const renderArm = (
      theta1: number,
      theta2: number,
      wristRelAngle: number,
      modeLabel: string,
      beyondReach: boolean,
      tetherX: number,
      tetherY: number
    ) => {
      const { bx, by } = geom;
      const wristWorldAngle = theta2 + wristRelAngle;
      const fk = solveFK(theta1, theta2, wristWorldAngle);

      if (link1OuterRef.current && link1InnerRef.current) {
        link1OuterRef.current.setAttribute('x1', String(bx));
        link1OuterRef.current.setAttribute('y1', String(by));
        link1OuterRef.current.setAttribute('x2', String(fk.j3x));
        link1OuterRef.current.setAttribute('y2', String(fk.j3y));

        link1InnerRef.current.setAttribute('x1', String(bx));
        link1InnerRef.current.setAttribute('y1', String(by));
        link1InnerRef.current.setAttribute('x2', String(fk.j3x));
        link1InnerRef.current.setAttribute('y2', String(fk.j3y));
      }

      if (link2OuterRef.current && link2InnerRef.current) {
        link2OuterRef.current.setAttribute('x1', String(fk.j3x));
        link2OuterRef.current.setAttribute('y1', String(fk.j3y));
        link2OuterRef.current.setAttribute('x2', String(fk.j5x));
        link2OuterRef.current.setAttribute('y2', String(fk.j5y));

        link2InnerRef.current.setAttribute('x1', String(fk.j3x));
        link2InnerRef.current.setAttribute('y1', String(fk.j3y));
        link2InnerRef.current.setAttribute('x2', String(fk.j5x));
        link2InnerRef.current.setAttribute('y2', String(fk.j5y));
      }

      if (link3Ref.current) {
        link3Ref.current.setAttribute('x1', String(fk.j5x));
        link3Ref.current.setAttribute('y1', String(fk.j5y));
        link3Ref.current.setAttribute('x2', String(fk.finalTcpX));
        link3Ref.current.setAttribute('y2', String(fk.finalTcpY));
      }

      if (j3Ref.current) {
        j3Ref.current.setAttribute('transform', `translate(${fk.j3x}, ${fk.j3y})`);
      }
      if (j5Ref.current) {
        j5Ref.current.setAttribute('transform', `translate(${fk.j5x}, ${fk.j5y})`);
      }
      if (tcpRef.current) {
        const deg = (wristWorldAngle * 180) / Math.PI;
        tcpRef.current.setAttribute(
          'transform',
          `translate(${fk.finalTcpX}, ${fk.finalTcpY}) rotate(${deg})`
        );
      }
      if (tcpGlowRef.current) {
        tcpGlowRef.current.setAttribute('cx', String(fk.finalTcpX));
        tcpGlowRef.current.setAttribute('cy', String(fk.finalTcpY));
      }

      if (targetTetherRef.current) {
        targetTetherRef.current.setAttribute('opacity', beyondReach ? '0.28' : '0');
        if (beyondReach) {
          targetTetherRef.current.setAttribute('x1', String(fk.finalTcpX));
          targetTetherRef.current.setAttribute('y1', String(fk.finalTcpY));
          targetTetherRef.current.setAttribute('x2', String(tetherX));
          targetTetherRef.current.setAttribute('y2', String(tetherY));
        }
      }

      if (telemetryRef.current) {
        const j2Deg = ((theta1 * 180) / Math.PI + 90).toFixed(1);
        const j3Deg = (normalizeAngle(theta2 - theta1) * (180 / Math.PI)).toFixed(1);
        const j5Deg = (normalizeAngle(wristRelAngle) * (180 / Math.PI)).toFixed(1);
        const relX = Math.round((fk.finalTcpX - bx) * 2.8);
        const relY = Math.round((by - fk.finalTcpY) * 2.8);
        telemetryRef.current.textContent = `${modeLabel}  ·  TCP ${relX}, ${relY} mm  ·  J2 ${j2Deg}°  J3 ${j3Deg}°  J5 ${j5Deg}°`;
      }

      return fk;
    };

    const tick = (now: number) => {
      const dt = Math.min(40, now - lastTime) / 16.667;
      lastTime = now;

      if (pointerActive && now - lastPointerTime > 3500) {
        pointerActive = false;
        planNextTrajectory(curX, curY, now);
      }

      // Wrist servo gain: fast, responsive active leveling with subtle physical servo feel
      const wristAlpha = 1 - Math.pow(0.74, dt);

      if (pointerActive) {
        const alpha = 1 - Math.pow(0.84, dt);
        curX += (pointerX - curX) * alpha;
        curY += (pointerY - curY) * alpha;

        const ik = solveIK(curX, curY, TARGET_TCP_ORIENTATION);
        curTheta1 = ik.theta1;
        curTheta2 = ik.theta2;

        // Keep TCP vertical inside workspace; gently lean toward cursor only when straining past reach
        let targetWorldOrient = TARGET_TCP_ORIENTATION;
        if (ik.beyondReach) {
          const toCursor = Math.atan2(ik.clampedTcpY - ik.j5y, curX - ik.j5x);
          const delta = normalizeAngle(toCursor - TARGET_TCP_ORIENTATION);
          const maxTilt = 0.36; // ~20 deg max strain tilt
          targetWorldOrient =
            TARGET_TCP_ORIENTATION + Math.max(-maxTilt, Math.min(maxTilt, delta * 0.45));
        }

        const desiredWristRel = normalizeAngle(targetWorldOrient - curTheta2);
        curWristRel += normalizeAngle(desiredWristRel - curWristRel) * wristAlpha;

        renderArm(
          curTheta1,
          curTheta2,
          curWristRel,
          'TRACK · LOCK',
          ik.beyondReach,
          curX,
          ik.clampedTcpY
        );
      } else {
        if (now >= traj.dwellUntil) {
          planNextTrajectory(curX, curY, now);
        }

        const rawU = Math.max(0, Math.min(1, (now - traj.startTime) / traj.duration));
        const s = rawU * rawU * rawU * (10 + rawU * (-15 + 6 * rawU));

        if (traj.mode === 'MOVJ') {
          const desiredJ1 = traj.jStart1 + (traj.jEnd1 - traj.jStart1) * s;
          const desiredJ2 = traj.jStart2 + (traj.jEnd2 - traj.jStart2) * s;
          const alpha = 1 - Math.pow(0.86, dt);
          curTheta1 += (desiredJ1 - curTheta1) * alpha;
          curTheta2 += (desiredJ2 - curTheta2) * alpha;

          // J5 actively counter-rotates to hold constant downward TCP orientation during MOVJ swing
          const desiredWristRel = normalizeAngle(TARGET_TCP_ORIENTATION - curTheta2);
          curWristRel += normalizeAngle(desiredWristRel - curWristRel) * wristAlpha;

          const fk = renderArm(
            curTheta1,
            curTheta2,
            curWristRel,
            'AUTO · MOVJ',
            false,
            0,
            0
          );
          curX = fk.finalTcpX;
          curY = fk.finalTcpY;
        } else {
          let desiredX: number;
          let desiredY: number;

          if (traj.mode === 'SCAN') {
            const ang = traj.arcStartAng + traj.arcSweep * s;
            desiredX = traj.arcCx + Math.cos(ang) * traj.arcR;
            desiredY = traj.arcCy + Math.sin(ang) * traj.arcR;
          } else {
            const inv = 1 - s;
            desiredX =
              inv * inv * inv * traj.p0x +
              3 * inv * inv * s * traj.p1x +
              3 * inv * s * s * traj.p2x +
              s * s * s * traj.p3x;
            desiredY =
              inv * inv * inv * traj.p0y +
              3 * inv * inv * s * traj.p1y +
              3 * inv * s * s * traj.p2y +
              s * s * s * traj.p3y;
          }

          const alpha = 1 - Math.pow(0.86, dt);
          curX += (desiredX - curX) * alpha;
          curY += (desiredY - curY) * alpha;

          const ik = solveIK(curX, curY, TARGET_TCP_ORIENTATION);
          curTheta1 = ik.theta1;
          curTheta2 = ik.theta2;

          const desiredWristRel = normalizeAngle(TARGET_TCP_ORIENTATION - curTheta2);
          curWristRel += normalizeAngle(desiredWristRel - curWristRel) * wristAlpha;

          renderArm(
            curTheta1,
            curTheta2,
            curWristRel,
            `AUTO · ${traj.mode}`,
            false,
            0,
            0
          );
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [containerRef]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg ref={svgRef} className="h-full w-full" fill="none">
        <defs>
          <radialGradient id="heroWorkEnvGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.11" />
            <stop offset="48%" stopColor="#1E3A5F" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#080A0F" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heroTcpSpotlight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF5722" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#FF5722" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#FF5722" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Atmospheric Work-Envelope Glow */}
        <circle ref={baseGlowRef} fill="url(#heroWorkEnvGlow)" />

        {/* Dynamic Subtle TCP Spotlight Following the Tool Tip */}
        <circle ref={tcpGlowRef} r="130" fill="url(#heroTcpSpotlight)" />

        {/* Kinematic Work Envelope Arcs */}
        <circle
          ref={envOuterRef}
          stroke="#38BDF8"
          strokeOpacity="0.13"
          strokeWidth="1"
          strokeDasharray="5 7"
        />
        <circle
          ref={envMidRef}
          stroke="#94A3B8"
          strokeOpacity="0.07"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
        <circle
          ref={envInnerRef}
          stroke="#94A3B8"
          strokeOpacity="0.07"
          strokeWidth="1"
          strokeDasharray="3 6"
        />

        {/* Vertical Base Datum Centerline */}
        <line
          ref={datumVertRef}
          stroke="#38BDF8"
          strokeOpacity="0.08"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Floor Datum Line & CAD Scale Ticks */}
        <line ref={floorLineRef} stroke="#232E42" strokeWidth="1" />
        <g ref={floorTicksRef} />

        {/* Faint tether when pointer extends past reach boundary */}
        <line
          ref={targetTetherRef}
          stroke="#FF5722"
          strokeWidth="1"
          strokeDasharray="3 5"
          opacity="0"
        />

        {/* Pedestal / J1 Base */}
        <g ref={baseGroupRef}>
          <rect
            x="-48"
            y="8"
            width="96"
            height="16"
            rx="2"
            fill="#0F1420"
            stroke="#334155"
            strokeWidth="1.2"
          />
          <path
            d="M-32 8 L-22 -14 L22 -14 L32 8 Z"
            fill="#131B2A"
            stroke="#475569"
            strokeWidth="1.2"
          />
        </g>

        {/* Link 1 — Upper Arm */}
        <line
          ref={link1OuterRef}
          stroke="#2A3548"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <line
          ref={link1InnerRef}
          stroke="#0B0F17"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Link 2 — Forearm */}
        <line
          ref={link2OuterRef}
          stroke="#36445C"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <line
          ref={link2InnerRef}
          stroke="#0D121D"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Link 3 — Wrist Axis (actively leveled vertical) */}
        <line
          ref={link3Ref}
          stroke="#FF5722"
          strokeOpacity="0.78"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* J2 Shoulder Joint */}
        <g ref={j2Ref}>
          <circle r="16" fill="#0A0E16" stroke="#475569" strokeWidth="1.8" />
          <circle r="7.5" fill="#0A0E16" stroke="#FF5722" strokeOpacity="0.75" strokeWidth="1.8" />
        </g>

        {/* J3 Elbow Joint */}
        <g ref={j3Ref}>
          <circle r="13" fill="#0A0E16" stroke="#475569" strokeWidth="1.6" />
          <circle r="5.5" fill="#0A0E16" stroke="#FF5722" strokeOpacity="0.8" strokeWidth="1.6" />
        </g>

        {/* J5 Wrist Joint */}
        <g ref={j5Ref}>
          <circle r="8.5" fill="#0A0E16" stroke="#38BDF8" strokeOpacity="0.7" strokeWidth="1.6" />
          <circle r="2.6" fill="#38BDF8" fillOpacity="0.85" />
        </g>

        {/* End-Effector / Parallel Tool Flange + TCP (makes constant vertical orientation unmistakable) */}
        <g ref={tcpRef}>
          {/* Tool mounting flange perpendicular to wrist axis */}
          <line
            x1="-4"
            y1="-9"
            x2="-4"
            y2="9"
            stroke="#94A3B8"
            strokeOpacity="0.85"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Parallel gripper / nozzle fingers */}
          <path
            d="M-4 -6.5 L4 -5 M-4 6.5 L4 5"
            stroke="#CBD5E1"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* TCP center point */}
          <circle cx="4" cy="0" r="9.5" fill="#FF5722" fillOpacity="0.14" />
          <circle cx="4" cy="0" r="3" fill="#FF5722" />
        </g>
      </svg>

      {/* Quiet Bottom-Right Telemetry */}
      <div
        ref={telemetryRef}
        className="absolute right-6 bottom-3 hidden font-mono text-[10.5px] tracking-wider text-slate-600 sm:block"
      />
    </div>
  );
};
