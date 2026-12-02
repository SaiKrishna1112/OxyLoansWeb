import * as THREE from "three";
import { makeStudio } from "./studio";
import { buildSet } from "./sets";
import { chapterSeconds, duration } from "./story";

export function mountFilm({
  host,
  edition,
  progress,
  onChapter,
  onEnd,
  onUnavailable,
  onReady,
  reduced,
  startTime = 0,
  initialPaused = false,
}) {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 50);
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);
  const studio = makeStudio(scene, renderer);
  const compose = buildSet(studio, scene, edition);
  const canvas = renderer.domElement;
  let time = startTime,
    last = null,
    frame = 0,
    lastChapter = -1;
  let visible = false,
    loaded = false,
    disposed = false,
    playing = !reduced && !initialPaused,
    angle = 0,
    goal = 0;
  let drag = null;
  let quality = 1,
    slowFrames = 0;
  function draw() {
    if (!loaded || disposed) return;
    const chapter = Math.min(5, Math.floor(time / chapterSeconds));
    compose(
      camera,
      chapter,
      Math.min(1, (time - chapter * chapterSeconds) / chapterSeconds),
      camera.aspect,
      angle,
    );
    renderer.render(scene, camera);
    if (chapter !== lastChapter) {
      lastChapter = chapter;
      onChapter(chapter);
    }
    progress.style.transform = "scaleX(" + time / duration + ")";
  }
  function queue() {
    if (
      !frame &&
      loaded &&
      visible &&
      !document.hidden &&
      !disposed &&
      (playing || Math.abs(goal - angle) > 0.002)
    )
      frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const delta = last === null ? 0 : (now - last) / 1000;
    last = now;
    if (delta > 0.048 && delta < 0.8) slowFrames++;
    else slowFrames = 0;
    if (slowFrames >= 8 && quality > 0.65) {
      quality = Math.max(0.65, quality - 0.18);
      slowFrames = 0;
      resize();
    }
    if (playing) {
      time = Math.min(duration, time + delta);
      if (time === duration) {
        playing = false;
        onEnd();
      }
    }
    angle += (goal - angle) * (1 - Math.exp(-12 * delta));
    draw();
    queue();
  }
  function suspend() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
  }
  function visibility() {
    suspend();
    queue();
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  io.observe(host);
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setPixelRatio(
      quality *
        Math.min(window.devicePixelRatio || 1, width < 500 ? 1.25 : 1.5),
    );
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  function down(event) {
    if (edition !== "mobile" || reduced || event.button !== 0) return;
    drag = { x: event.clientX, from: goal };
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (drag) {
      goal = THREE.MathUtils.clamp(
        drag.from + (event.clientX - drag.x) / 110,
        -1,
        1,
      );
      queue();
    }
  }
  function up() {
    drag = null;
  }
  function lost(event) {
    event.preventDefault();
    suspend();
    onUnavailable();
  }
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", up);
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", visibility);
  studio.ready
    .then(() => {
      if (disposed) return;
      loaded = true;
      resize();
      draw();
      onReady();
      queue();
    })
    .catch(() => {
      if (!disposed) onUnavailable();
    });
  return {
    seekAt(value) {
      time = THREE.MathUtils.clamp(value, 0, duration);
      last = null;
      draw();
    },
    seek(index) {
      time = (index + 0.55) * chapterSeconds;
      last = null;
      draw();
    },
    play(value) {
      if (value && time >= duration) time = 0;
      playing = value;
      suspend();
      draw();
      queue();
    },
    turn(value) {
      goal = THREE.MathUtils.clamp(goal + value, -1, 1);
      if (reduced) {
        angle = goal;
        draw();
      } else queue();
    },
    dispose() {
      disposed = true;
      suspend();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("webglcontextlost", lost);
      studio.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
