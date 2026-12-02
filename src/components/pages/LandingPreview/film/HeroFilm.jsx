import React, { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaRedo } from "react-icons/fa";
import { chapters } from "./story";
import { openFilm } from "./playback";
import { usePreviewReducedMotion } from "../useScrollChoreography";
import lender from "./lender.webp";
import borrower from "./borrower.webp";
import platform from "../assets/hero-platform.webp";
import "./film.css";

export default function HeroFilm() {
  const reduced = usePreviewReducedMotion();
  const host = useRef(null),
    progress = useRef(null),
    projector = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [ended, setEnded] = useState(false);
  const [state, setState] = useState("loading");
  useEffect(() => {
    setIndex(0);
    setEnded(false);
    setPlaying(!reduced);
    setState("loading");
    function unavailable() {
      projector.current?.dispose();
      projector.current = null;
      setState("still");
      setPlaying(false);
    }
    try {
      projector.current = openFilm({
        host: host.current,
        progress: progress.current,
        reduced,
        onChapter: setIndex,
        onEnd: () => {
          setEnded(true);
          setPlaying(false);
        },
        onReady: () => setState("ready"),
        onBlocked: () => setPlaying(false),
        onUnavailable: unavailable,
      });
    } catch {
      unavailable();
    }
    return () => {
      projector.current?.dispose();
      projector.current = null;
    };
  }, [reduced]);
  function select(i) {
    projector.current?.play(false);
    projector.current?.seek(i);
    setPlaying(false);
    setEnded(false);
    setIndex(i);
  }
  function toggle() {
    setEnded(false);
    projector.current?.play(!playing);
    setPlaying(!playing);
  }
  return (
    <section
      className="oxy-film-lab"
      data-film-state={state}
      aria-label="The crossing – OxyLoans film"
    >
      <div className="oxy-film-lab-picture">
        <div className="oxy-film-lab-backdrop" aria-hidden="true" />
        <div
          ref={host}
          className="oxy-film-lab-canvas"
          role="img"
          aria-label={chapters[index][1]}
        />
        {state !== "ready" && (
          <div className="oxy-film-lab-still" aria-hidden="true">
            <img src={lender} alt="" />
            <img src={platform} alt="" />
            <img src={borrower} alt="" />
          </div>
        )}
      </div>
      <div className="oxy-film-lab-caption">
        <strong>The crossing</strong>
        <span>{chapters[index][1]}</span>
      </div>
      <div className="oxy-film-lab-track" aria-hidden="true">
        <i ref={progress} />
      </div>
      <div
        className="oxy-film-lab-controls"
        role="group"
        aria-label="Film chapters and playback"
      >
        {state === "ready" && (
          <button
            className="oxy-film-lab-play"
            type="button"
            onClick={toggle}
            aria-label={
              ended ? "Replay film" : playing ? "Pause film" : "Play film"
            }
          >
            {ended ? <FaRedo /> : playing ? <FaPause /> : <FaPlay />}
          </button>
        )}
        <div className="oxy-film-lab-chapters">
          {chapters.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-label={"Chapter " + (i + 1) + ": " + label}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
