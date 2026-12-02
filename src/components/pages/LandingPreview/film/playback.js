import world from "./world.webm";
import short from "./short.webm";
import mobile from "./mobile.webm";
import { chapterSeconds, duration } from "./story";

const movies = { world, short, mobile };

// Linear shots are rendered from the same Three.js sets used for device inspection.
export function openFilm(options) {
  const {
    host,
    edition,
    onChapter,
    onReady,
    onUnavailable,
    onEnd,
    onBlocked,
    progress,
    reduced,
  } = options;
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  host.appendChild(video);
  let wanted = !reduced,
    visible = false,
    disposed = false,
    ready = false,
    current = -1;
  let time = reduced ? chapterSeconds * 0.55 : 0;
  let live = null,
    liveMode = false,
    inspectOnly = false,
    request = 0,
    pendingAngle = 0;

  function update(value) {
    const index = Math.min(5, Math.floor(value / chapterSeconds));
    if (index !== current) {
      current = index;
      onChapter(index);
    }
    progress.style.transform = "scaleX(" + Math.min(1, value / duration) + ")";
  }
  function sync() {
    if (disposed || liveMode || !ready) return;
    if (wanted && visible && !document.hidden) {
      video.play().catch((error) => {
        if (error.name === "NotAllowedError" && !disposed) {
          wanted = false;
          onBlocked();
        }
      });
    } else video.pause();
  }
  function showVideo() {
    request++;
    live?.dispose();
    live = null;
    liveMode = false;
    inspectOnly = false;
    pendingAngle = 0;
    video.hidden = false;
  }
  async function openLive(inspect) {
    if (liveMode || disposed) return;
    liveMode = true;
    inspectOnly = inspect;
    video.pause();
    const ticket = ++request;
    try {
      const { mountFilm } = await import("./projector");
      if (disposed || ticket !== request) return;
      const player = mountFilm({
        ...options,
        initialPaused: inspect,
        startTime: time,
        onReady() {
          if (disposed || ticket !== request) return;
          video.hidden = true;
          player.seekAt(time);
          if (pendingAngle) {
            player.turn(pendingAngle);
            pendingAngle = 0;
          }
          player.play(wanted);
          onReady();
        },
        onUnavailable() {
          if (ready && inspect) {
            showVideo();
            onBlocked();
          } else onUnavailable();
        },
      });
      live = player;
    } catch {
      if (disposed || ticket !== request) return;
      if (ready && inspect) {
        showVideo();
        onBlocked();
      } else onUnavailable();
    }
  }
  video.onloadeddata = () => {
    if (disposed || ready) return;
    ready = true;
    if (time) video.currentTime = time;
    update(time);
    onReady();
    sync();
  };
  video.ontimeupdate = () => {
    if (!liveMode) {
      time = video.currentTime;
      update(time);
    }
  };
  video.onended = () => {
    if (!liveMode) {
      wanted = false;
      onEnd();
    }
  };
  video.onerror = () => {
    if (!disposed) openLive(false);
  };
  video.src = movies[edition];
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", sync);
  return {
    seek(i) {
      wanted = false;
      time = (i + 0.55) * chapterSeconds;
      if (inspectOnly) showVideo();
      if (liveMode) {
        live?.play(false);
        live?.seek(i);
      } else {
        video.pause();
        if (ready) video.currentTime = time;
      }
      update(time);
    },
    play(value) {
      wanted = value;
      if (inspectOnly && value) {
        showVideo();
        video.currentTime = time;
      }
      if (liveMode) {
        live?.play(value);
        return;
      }
      if (value && (video.ended || time >= duration - 0.01)) {
        time = 0;
        video.currentTime = 0;
      }
      sync();
    },
    turn(value) {
      wanted = false;
      if (live) {
        live.play(false);
        live.turn(value);
      } else {
        pendingAngle += value;
        openLive(true);
      }
    },
    dispose() {
      disposed = true;
      request++;
      live?.dispose();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.onloadeddata =
        video.ontimeupdate =
        video.onended =
        video.onerror =
          null;
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.remove();
    },
  };
}
