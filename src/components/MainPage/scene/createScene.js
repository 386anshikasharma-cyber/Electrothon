import * as THREE from "three";
import { SCENE_CONFIG } from "./config";

function createPetalTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cy = canvas.height / 2;
    const grad = ctx.createLinearGradient(6, cy, 58, cy);
    grad.addColorStop(0, "rgba(255, 245, 248, 0.96)");
    grad.addColorStop(0.55, "rgba(255, 255, 255, 1)");
    grad.addColorStop(1, "rgba(255, 224, 232, 0.9)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(6, cy);
    ctx.bezierCurveTo(10, 6, 36, 4, 57, 13);
    ctx.quadraticCurveTo(49, cy, 57, 35);
    ctx.bezierCurveTo(36, 44, 10, 42, 6, cy);
    ctx.closePath();
    ctx.shadowColor = "rgba(255, 255, 255, 0.35)";
    ctx.shadowBlur = 2;
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPetalMaterial(petalTexture, petalCfg, doorway) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: petalTexture },
      uColor: { value: new THREE.Color(petalCfg.color) },
      uBaseOpacity: { value: petalCfg.opacity },
      uDoorClip: { value: new THREE.Vector3(doorway.x0, doorway.x1, doorway.y0) },
      uIndoorClipY: { value: -petalCfg.indoorClipY },
    },
    vertexShader: `
      attribute float aAlpha;
      varying vec2 vUv;
      varying float vAlpha;
      varying vec2 vWorldPos;
      void main() {
        vUv = uv;
        vAlpha = aAlpha;
        vec4 localPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        vec4 worldPos = modelMatrix * localPos;
        vWorldPos = worldPos.xy;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uBaseOpacity;
      uniform vec3 uDoorClip;
      uniform float uIndoorClipY;
      varying vec2 vUv;
      varying float vAlpha;
      varying vec2 vWorldPos;
      void main() {
        if (vWorldPos.y > uIndoorClipY) {
          if (vWorldPos.x < uDoorClip.x || vWorldPos.x > uDoorClip.y || vWorldPos.y > -uDoorClip.z) {
            discard;
          }
        }
        vec4 tex = texture2D(uMap, vUv);
        float alpha = tex.a * uBaseOpacity * vAlpha;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(tex.rgb * uColor, alpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
  });
}

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function pickCanopy(canopies, isPortrait) {
  let total = 0;
  for (let i = 0; i < canopies.length; i++) {
    total += isPortrait ? canopies[i].portraitWeight : canopies[i].weight;
  }
  let r = Math.random() * total;
  for (let i = 0; i < canopies.length; i++) {
    r -= isPortrait ? canopies[i].portraitWeight : canopies[i].weight;
    if (r <= 0) return canopies[i];
  }
  return canopies[canopies.length - 1];
}

function easeInOutCubic(k) {
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

/**
 * Framework-free Three.js hero scene controller.
 * @param {object} options
 */
export async function createScene({
  canvas,
  getLayout,
  assets,
  reducedMotion,
  onFirstFrame,
  onUiReveal,
  onPerf,
}) {
  const {
    designWidth: W,
    designHeight: H,
    bgColor,
    openDelay,
    openTime,
    uiRevealK,
    petalRevealK,
    doorway,
    cats: catsCfg,
    lanterns: lanCfg,
    petals: petalCfg,
    renderOrder,
    frameCapMs,
    maxDt,
    adaptiveDpr,
  } = SCENE_CONFIG;

  let disposed = false;
  let running = false;
  let rafId = 0;
  let contextLost = false;
  let firstFrameReported = false;
  let uiRevealed = false;

  let currentDpr = Math.min(
    typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
    adaptiveDpr.maxDpr
  );

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(currentDpr);
  renderer.setClearColor(bgColor, 1);
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);

  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin(undefined);
  const loadedTextures = [];

  try {
    const entries = Object.entries(assets);
    const results = await Promise.all(
      entries.map(async ([key, url]) => {
        try {
          const tex = await loader.loadAsync(url);
          tex.colorSpace = THREE.SRGBColorSpace;
          if (key === "bg" || key === "door") {
            tex.generateMipmaps = false;
            tex.minFilter = THREE.LinearFilter;
            tex.magFilter = THREE.LinearFilter;
          } else {
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          }
          return [key, tex];
        } catch (err) {
          console.error(`[MainPage] Failed to load ${key} texture (${url})`, err);
          return [key, null];
        }
      })
    );

    if (disposed) {
      for (const [, tex] of results) {
        tex?.dispose();
      }
      renderer.dispose();
      return {
        start() {},
        stop() {},
        resize() {},
        dispose() {},
      };
    }

    const textures = Object.fromEntries(results);
    loadedTextures.push(...Object.values(textures).filter(Boolean));

    function makePlane(w, h, map, zOrder, materialOpts = {}) {
      const geometry = new THREE.PlaneGeometry(w, h);
      const material = new THREE.MeshBasicMaterial({
        map,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        ...materialOpts,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.renderOrder = zOrder;
      scene.add(mesh);
      return mesh;
    }

    function setPos(obj, x, y) {
      obj.position.set(x, -y, 0);
    }

    // 1. Background (5W x H, mirrored repeat)
    if (textures.bg) {
      textures.bg.wrapS = THREE.MirroredRepeatWrapping;
      const bgMesh = makePlane(W * 5, H, textures.bg, renderOrder.bg, {
        transparent: false,
      });
      setPos(bgMesh, W / 2, H / 2);
      const bgUv = bgMesh.geometry.attributes.uv;
      for (let i = 0; i < bgUv.count; i++) {
        bgUv.setX(i, bgUv.getX(i) * 5 - 2);
      }
    }

    const initialLayout = getLayout();

    // 2. Sliding doors clipped to [X0, X1]
    const clipPlanes = [
      new THREE.Plane(new THREE.Vector3(1, 0, 0), -doorway.x0),
      new THREE.Plane(new THREE.Vector3(-1, 0, 0), doorway.x1),
    ];
    let doorLeft = null;
    let doorRight = null;
    if (textures.door) {
      textures.door.repeat.x = 0.618 / 0.689;
      textures.door.offset.x = (1 - textures.door.repeat.x) / 2;
      doorLeft = makePlane(
        doorway.width,
        doorway.height,
        textures.door,
        renderOrder.door,
        { transparent: false, clippingPlanes: clipPlanes }
      );
      doorRight = makePlane(
        doorway.width,
        doorway.height,
        textures.door,
        renderOrder.door,
        { transparent: false, clippingPlanes: clipPlanes }
      );
    }
    const doorCenterY = (doorway.y0 + doorway.y1) / 2;

    // 3. Cats
    const catGeometry = new THREE.PlaneGeometry(catsCfg.width, catsCfg.height);
    const catMaterial = new THREE.MeshBasicMaterial({
      map: textures.cat,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const catMeshes = [];
    for (let i = 0; textures.cat && i < 4; i++) {
      const cat = new THREE.Mesh(catGeometry, catMaterial);
      cat.renderOrder = renderOrder.cats;
      const x = catsCfg.groupCenterX + (i - 1.5) * catsCfg.pitch;
      cat.scale.set(initialLayout.fit, initialLayout.fit, 1);
      setPos(cat, x, catsCfg.y);
      scene.add(cat);
      catMeshes.push(cat);
    }

    // 4. Petals (back deck layer + front floor layer, spawned directly from tree canopies)
    const petalTexture = createPetalTexture();
    loadedTextures.push(petalTexture);
    const petalMat = createPetalMaterial(petalTexture, petalCfg, doorway);
    const petalDummy = new THREE.Object3D();

    const backMaxCount = Math.round(petalCfg.maxCount * (1 - petalCfg.frontRatio));
    const frontMaxCount = petalCfg.maxCount - backMaxCount;
    const backCanopies = petalCfg.canopies.filter(
      (c) => c.layer === "back" || c.layer === "both"
    );
    const frontCanopies = petalCfg.canopies.filter(
      (c) => c.layer === "front" || c.layer === "both"
    );

    function getTargetGroundY(p, layerName) {
      if (
        layerName === "front" &&
        p.x >= petalCfg.floorGround.centerMinX &&
        p.x <= petalCfg.floorGround.centerMaxX
      ) {
        return Math.max(p.groundY, petalCfg.floorGround.yMinCenter);
      }
      return p.groundY;
    }

    function spawnPetal(p, layerName, isPortrait, preseed = false) {
      const pool = layerName === "back" ? backCanopies : frontCanopies;
      const canopy = pickCanopy(pool, isPortrait);
      const sx = randomRange(canopy.x0, canopy.x1);
      const sy = randomRange(canopy.y0, canopy.y1);
      const doorMidX = (doorway.x0 + doorway.x1) / 2;

      p.x = sx;
      p.y = sy;
      p.vy = petalCfg.minSpeed + Math.random() * petalCfg.speedRange;
      // Gentle inward bias keeps petals inside the doorway breeze instead of vanishing behind side walls
      const inward = sx < doorMidX ? randomRange(2, 16) : randomRange(-16, -2);
      p.vx = inward + randomRange(-6, 6);
      p.phase = Math.random() * Math.PI * 2;
      p.swayAmp = petalCfg.swayAmp * randomRange(0.75, 1.3);
      p.spinX = randomRange(1.2, 2.2);
      p.spinY = randomRange(1.4, 2.5);
      p.spinZ = randomRange(0.8, 1.6);
      p.scale =
        layerName === "front" ? randomRange(0.95, 1.25) : randomRange(0.8, 1.05);
      p.landAngle = randomRange(-0.55, 0.55);
      p.restDuration = randomRange(petalCfg.restMinTime, petalCfg.restMaxTime);
      p.age = petalCfg.fadeInTime;
      p.landedTime = 0;

      if (layerName === "back") {
        p.groundY = randomRange(petalCfg.deckGround.yMin, petalCfg.deckGround.yMax);
      } else {
        p.groundY = randomRange(
          petalCfg.floorGround.yMinSide,
          petalCfg.floorGround.yMax
        );
      }

      if (preseed) {
        const roll = Math.random();
        if (roll < 0.18) {
          // Some petals start already settled on the deck/floor
          p.y = getTargetGroundY(p, layerName);
          p.landedTime = randomRange(0, p.restDuration * 0.75);
        } else {
          const frac = randomRange(0.08, 0.92);
          const targetY = getTargetGroundY(p, layerName);
          p.y = sy + (targetY - sy) * frac;
          p.x = clamp(
            sx + p.vx * ((p.y - sy) / p.vy),
            doorway.x0 + 18,
            doorway.x1 - 18
          );
          p.age = randomRange(0.1, petalCfg.fadeInTime);
        }
      } else {
        p.age = 0;
      }
    }

    function createPetalLayer(layerName, maxCount, order) {
      const geom = new THREE.PlaneGeometry(petalCfg.width, petalCfg.height);
      const alphaArray = new Float32Array(maxCount);
      const alphaAttr = new THREE.InstancedBufferAttribute(alphaArray, 1);
      alphaAttr.setUsage(THREE.DynamicDrawUsage);
      geom.setAttribute("aAlpha", alphaAttr);

      const mesh = new THREE.InstancedMesh(geom, petalMat, maxCount);
      mesh.renderOrder = order;
      mesh.frustumCulled = false;
      scene.add(mesh);

      const items = Array.from({ length: maxCount }, () => {
        const p = {};
        spawnPetal(p, layerName, initialLayout.isPortrait, true);
        return p;
      });

      return {
        layerName,
        maxCount,
        mesh,
        alphaArray,
        alphaAttr,
        items,
        activeCount: maxCount,
      };
    }

    const backPetalLayer = createPetalLayer(
      "back",
      backMaxCount,
      renderOrder.backPetals
    );
    const frontPetalLayer = createPetalLayer(
      "front",
      frontMaxCount,
      renderOrder.petals
    );
    const petalLayers = [backPetalLayer, frontPetalLayer];

    // 5. Lantern pivot groups
    function createLantern(cfg, mirrored = false) {
      const group = new THREE.Group();
      const geom = new THREE.PlaneGeometry(cfg.width, cfg.height);
      const mat = new THREE.MeshBasicMaterial({
        map: textures.lantern,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.renderOrder = renderOrder.lanterns;
      mesh.position.set(0, -cfg.height / 2, 0);
      if (mirrored) mesh.scale.x = -1;
      group.add(mesh);
      scene.add(group);
      return { group, cfg };
    }

    const lanternLeft = textures.lantern ? createLantern(lanCfg.left) : null;
    const lanternRight = textures.lantern ? createLantern(lanCfg.right, true) : null;

    let layout = initialLayout;

    function applyLayout(nextLayout) {
      layout = nextLayout;
      renderer.setSize(layout.vw, layout.vh, false);

      camera.left = layout.left;
      camera.right = layout.right;
      camera.top = layout.top;
      camera.bottom = layout.bottom;
      camera.updateProjectionMatrix();

      const catY = nextLayout.isPortrait ? catsCfg.portraitY : catsCfg.y;
      catMeshes.forEach((cat, i) => {
        cat.scale.set(layout.fit, layout.fit, 1);
        setPos(
          cat,
          catsCfg.groupCenterX + (i - 1.5) * catsCfg.pitch * layout.fit,
          catY
        );
      });

      const topClip = Math.max(0, -layout.top);
      if (lanternLeft && lanternRight) {
        const lanternScale =
          layout.fit * (nextLayout.isPortrait ? lanCfg.portraitScale : 1);
        let leftY0 = nextLayout.isPortrait
          ? lanternLeft.cfg.portraitY0
          : lanternLeft.cfg.y0;
        let rightY0 = nextLayout.isPortrait
          ? lanternRight.cfg.portraitY0
          : lanternRight.cfg.y0;

        if (nextLayout.isPortrait) {
          const titleTop =
            lanCfg.portraitTitleCenterY - lanCfg.portraitTitleCapHalf * layout.fit;
          const maxBottom = titleTop - lanCfg.portraitMinTitleGap;
          leftY0 = Math.max(
            lanCfg.portraitMinY0,
            Math.min(leftY0, maxBottom - lanternLeft.cfg.height * lanternScale)
          );
          rightY0 = Math.max(
            lanCfg.portraitMinY0,
            Math.min(rightY0, maxBottom - lanternRight.cfg.height * lanternScale)
          );
        }

        lanternLeft.group.scale.set(lanternScale, lanternScale, 1);
        lanternRight.group.scale.set(lanternScale, lanternScale, 1);
        lanternLeft.group.position.set(
          layout.left + lanternLeft.cfg.edgeOffset * lanternScale,
          -(leftY0 + topClip),
          0
        );
        lanternRight.group.position.set(
          layout.right - lanternRight.cfg.edgeOffset * lanternScale,
          -(rightY0 + topClip),
          0
        );
      }

      const totalActive = clamp(
        Math.round(
          (petalCfg.baseCount * Math.max(layout.visibleWidth, 680)) / W
        ),
        12,
        petalCfg.maxCount
      );
      const frontActive = clamp(
        Math.round(totalActive * petalCfg.frontRatio),
        1,
        frontPetalLayer.maxCount
      );
      const backActive = clamp(
        totalActive - frontActive,
        1,
        backPetalLayer.maxCount
      );
      backPetalLayer.activeCount = backActive;
      backPetalLayer.mesh.count = backActive;
      frontPetalLayer.activeCount = frontActive;
      frontPetalLayer.mesh.count = frontActive;
    }

    applyLayout(initialLayout);

    let elapsed = 0;
    let lastFrameTime = 0;
    let frameSumMs = 0;
    let frameCount = 0;
    let slowWindows = 0;
    let perfFrames = 0;
    let perfSumMs = 0;
    let perfLastReport = 0;

    function updateSceneState(t, dt) {
      const k = reducedMotion
        ? 1
        : clamp((t - openDelay) / openTime, 0, 1);
      const e = easeInOutCubic(k);

      if (doorLeft && doorRight) {
        setPos(doorLeft, doorway.x0 + doorway.width / 2 - e * doorway.width, doorCenterY);
        setPos(doorRight, doorway.x1 - doorway.width / 2 + e * doorway.width, doorCenterY);
        doorLeft.visible = doorRight.visible = k < 1;
      }

      if (!uiRevealed && k > uiRevealK) {
        uiRevealed = true;
        onUiReveal?.();
      }

      if (reducedMotion) {
        if (lanternLeft && lanternRight) {
          lanternLeft.group.rotation.z = 0;
          lanternRight.group.rotation.z = 0;
        }
      } else {
        if (lanternLeft && lanternRight) {
          lanternLeft.group.rotation.z =
            Math.sin(t * 1.5) * 0.055 + Math.sin(t * 2.7) * 0.015;
          lanternRight.group.rotation.z =
            Math.sin(t * 1.35 + 1.8) * 0.055 + Math.sin(t * 2.4) * 0.015;
        }
      }

      const showPetals = k > petalRevealK;
      const globalWind = Math.sin(t * 0.22) * petalCfg.driftX;

      for (let l = 0; l < petalLayers.length; l++) {
        const layer = petalLayers[l];
        layer.mesh.visible = showPetals;
        if (!showPetals) continue;

        for (let i = 0; i < layer.activeCount; i++) {
          const p = layer.items[i];

          if (!reducedMotion && dt > 0) {
            const targetGroundY = getTargetGroundY(p, layer.layerName);
            p.age += dt;
            if (p.y < targetGroundY) {
              const airFactor = clamp((targetGroundY - p.y) / 70, 0, 1);
              const fallFactor = 0.35 + 0.65 * airFactor;
              p.y = Math.min(targetGroundY, p.y + p.vy * fallFactor * dt);
              p.x += (p.vx + globalWind) * airFactor * dt;

              // Gently keep airborne petals inside the open doorway
              if (
                p.y < petalCfg.indoorClipY &&
                (p.x < doorway.x0 - 12 || p.x > doorway.x1 + 12)
              ) {
                spawnPetal(p, layer.layerName, layout.isPortrait, false);
              }
            } else {
              p.y = targetGroundY;
              p.landedTime += dt;
              if (p.landedTime >= p.restDuration + petalCfg.fadeOutTime) {
                spawnPetal(p, layer.layerName, layout.isPortrait, false);
              }
            }
          }

          const finalGroundY = getTargetGroundY(p, layer.layerName);
          const airFactor = clamp((finalGroundY - p.y) / 70, 0, 1);
          const swayX = reducedMotion
            ? 0
            : Math.sin(t * 1.5 + p.phase) * p.swayAmp * airFactor;

          const spawnAlpha = clamp(p.age / petalCfg.fadeInTime, 0, 1);
          const fadeOutT =
            p.landedTime > p.restDuration
              ? clamp(
                  (p.landedTime - p.restDuration) / petalCfg.fadeOutTime,
                  0,
                  1
                )
              : 0;
          layer.alphaArray[i] = spawnAlpha * (1 - fadeOutT);

          const scale = p.scale * (0.65 + 0.35 * spawnAlpha);
          petalDummy.position.set(p.x + swayX, -p.y, 0);
          petalDummy.scale.set(scale, scale, 1);
          petalDummy.rotation.set(
            Math.sin(t * p.spinX + p.phase) * 0.75 * airFactor +
              1.08 * (1 - airFactor),
            Math.sin(t * p.spinY + p.phase * 1.7) * 0.65 * airFactor,
            p.landAngle + Math.sin(t * p.spinZ + p.phase) * 0.9 * airFactor
          );
          petalDummy.updateMatrix();
          layer.mesh.setMatrixAt(i, petalDummy.matrix);
        }
        layer.mesh.instanceMatrix.needsUpdate = true;
        layer.alphaAttr.needsUpdate = true;
      }

      return k;
    }

    function renderFrame(t, dt) {
      if (disposed || contextLost) return;
      const k = updateSceneState(t, dt);
      renderer.render(scene, camera);

      if (!firstFrameReported) {
        firstFrameReported = true;
        onFirstFrame?.();
      }
      return k;
    }

    function maybeAdaptDpr(frameMs, k) {
      if (k < 1 || currentDpr <= adaptiveDpr.minDpr) return;
      frameSumMs += frameMs;
      frameCount += 1;
      if (frameCount >= adaptiveDpr.windowFrames) {
        const avgMs = frameSumMs / frameCount;
        frameSumMs = 0;
        frameCount = 0;
        if (avgMs > adaptiveDpr.slowFrameMs) {
          slowWindows += 1;
          if (slowWindows >= adaptiveDpr.requiredSlowWindows) {
            currentDpr = Math.max(
              adaptiveDpr.minDpr,
              currentDpr - adaptiveDpr.step
            );
            renderer.setPixelRatio(currentDpr);
            renderer.setSize(layout.vw, layout.vh, false);
            slowWindows = 0;
          }
        } else {
          slowWindows = 0;
        }
      }
    }

    function reportPerf(now, frameMs) {
      if (!onPerf) return;
      if (perfLastReport === 0) perfLastReport = now;
      perfFrames += 1;
      perfSumMs += frameMs;
      const span = now - perfLastReport;
      if (span >= 500) {
        onPerf({
          fps: Math.round((perfFrames * 1000) / span),
          frameMs: Number((perfSumMs / perfFrames).toFixed(1)),
          dpr: currentDpr,
          calls: renderer.info.render.calls,
        });
        perfFrames = 0;
        perfSumMs = 0;
        perfLastReport = now;
      }
    }

    function loop(now) {
      if (!running || disposed || contextLost) return;
      rafId = window.requestAnimationFrame(loop);

      if (lastFrameTime === 0) {
        lastFrameTime = now;
        const k = renderFrame(elapsed, 0);
        reportPerf(now, 0);
        if (k !== undefined) maybeAdaptDpr(0, k);
        return;
      }

      const rawMs = now - lastFrameTime;
      if (rawMs < frameCapMs) return;

      lastFrameTime = now;
      const dt = Math.min(rawMs / 1000, maxDt);
      elapsed += dt;

      const k = renderFrame(elapsed, dt);
      if (k !== undefined) {
        maybeAdaptDpr(rawMs, k);
      }
      reportPerf(now, rawMs);
    }

    function start() {
      if (disposed || contextLost) return;
      if (reducedMotion) {
        renderFrame(openDelay + openTime, 0);
        return;
      }
      if (running) return;
      running = true;
      lastFrameTime = 0;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    }

    function resize() {
      if (disposed) return;
      applyLayout(getLayout());
      if (reducedMotion || !running) {
        renderFrame(elapsed, 0);
      }
    }

    function handleContextLost(event) {
      event.preventDefault();
      contextLost = true;
      stop();
    }

    function handleContextRestored() {
      contextLost = false;
      applyLayout(getLayout());
      start();
    }

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    function dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      for (const tex of loadedTextures) {
        tex.dispose();
      }
      renderer.dispose();
      renderer.forceContextLoss();
    }

    return {
      start,
      stop,
      resize,
      dispose,
    };
  } catch (err) {
    for (const tex of loadedTextures) {
      tex.dispose();
    }
    renderer.dispose();
    throw err;
  }
}
