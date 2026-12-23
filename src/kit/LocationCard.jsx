"use client";
import React from "react";

// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
const BridleIcon = ({
  size = 24,
  color = "currentColor",
  children,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);
const MapPin = (props) => (
  <BridleIcon {...props}>
    <path d="M12 21.52C8.75 16.64 5.5 14.05 5.5 9.5A6.5 6.5 0 0 1 18.5 9.5C18.5 14.05 15.25 16.64 12 21.52ZM9.6 9.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0Z" />
  </BridleIcon>
);

export default function LocationCard({
  city = "Paris",
  address = "Champ de Mars",
} = {}) {
  return (
    <div className="f-location-card">
      <style>{`
.f-location-card { display:flex; align-items:center; justify-content:center; gap:10px; font:500 14px/1.4 Inter,system-ui,sans-serif; color:#17181b; position:relative; max-width:100%}
 .f-location-card * { box-sizing:border-box}
 .f-location-card :is(button,input,select,textarea) { font:inherit; color:inherit}
 .f-location-card button { cursor:pointer; border:0; background:none; padding:0; transition:.23s}
 .f-location-card button:active { scale:.96}
 .f-location-card { --p0:#060606; --p1:#0c0c0c; --chip:#151515; --ln:#ffffff15; --ln2:#ffffff24; --ln3:#ffffff33; --tx:#f4f5f3; --t4:#a3a8a5; --td:#8b908d; --acc:#2fe6a7; --ink:#00140c; --amber:#f5b84a; --red:#ff7a7a; --mono:"Geist Mono",ui-monospace,Menlo,monospace; --font-mono:var(--mono); --p2:#171818; --tm:#c9cdca; --heat:#ff793e; --ice:#91dafa; color-scheme:dark; color:var(--tx); font-family:"Inter Variable",Inter,system-ui,sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.017em; isolation:isolate}
.f-location-card :focus-visible { outline:2px solid var(--acc); outline-offset:2px}
.f-location-card button:disabled { opacity:.48; cursor:default}
.f-location-card { --acc:#ff793e}
.f-location-card { color-scheme:dark; color:#f4f4f6; background:linear-gradient(145deg,#202023,#18181b); border:1px solid #ffffff16; box-shadow:inset 0 1px #ffffff08,0 12px 35px #0004,0 2px 4px #0003; border-radius:18px; padding:18px; width:270px}
.f-location-card { flex-direction:column; align-items:stretch}
.f-location-card strong { font-size:23px; letter-spacing:-.04em}
.f-location-card small { color:#b0b1bc}
.f-location-card section { display:flex; align-items:center; justify-content:space-between; gap:8px}
.f-location-card p { margin:0}
.f-location-card a { color:#8ab3ff}
.f-location-card img { width:100%; object-fit:cover; border-radius:10px}
.f-location-card { letter-spacing:-.018em; font-size:13px}
.f-location-card input,.f-location-card select,.f-location-card textarea { outline-offset:2px; accent-color:#6ae5bb}
.f-location-card :is(input,textarea,select):focus-visible { outline:1px solid #6ae5bb}
.f-location-card button:disabled { opacity:.55; cursor:default}
.f-location-card { padding:0 18px 18px; overflow:hidden; gap:3px}
.f-location-card div { background:linear-gradient(24deg,transparent 35%,#263e51 36% 43%,transparent 44%),repeating-linear-gradient(45deg,transparent 0 32px,#ffffff19 33px 36px),repeating-linear-gradient(120deg,#1c2523 0 41px,#313b33 42px 44px); margin:0 -18px 10px; height:105px; display:grid; place-items:center}
.f-location-card div svg { color:#ff9562; fill:#592314; filter:drop-shadow(0 5px 10px #0008); width:38px; height:38px}
.f-location-card a { color:#ff9c70; font-size:12px; margin-top:9px}
.f-location-card { border-radius:14px; background:#080908; box-shadow:none}
.f-location-card>div { background-color:#151616; filter:saturate(.65)}
.f-location-card>div svg { outline:1px dashed var(--acc); outline-offset:13px; border-radius:50%}
.f-location-card a { color:var(--acc); font:12px var(--mono)}
 @media(prefers-reduced-motion:reduce) { .f-location-card,.f-location-card * { animation:none!important; transition:none!important}
}

`}</style>
      <div>
        <MapPin />
      </div>
      <strong>{city}</strong>
      {address}
      <a
        href={
          "https://maps.google.com/?q=" +
          encodeURIComponent(address + " " + city)
        }
      >
        View map ↗
      </a>
    </div>
  );
}
