// Shared styles load first so section styles win at equal specificity.
import "./landing.css";
import React from "react";
import Hero from "./Hero.jsx";
import Workbench from "./Workbench.jsx";
import Crate from "./Crate.jsx";
import AppTheatre from "./AppTheatre.jsx";
import Shelf from "./Shelf.jsx";
import Finale from "./Finale.jsx";

export default function Landing(props) {
  return (
    <div className="tl">
      <main>
        <Hero {...props} />
        <Workbench {...props} />
        <Crate {...props} />
        <AppTheatre {...props} />
        <Shelf {...props} />
      </main>
      {/* Outside main, so its footer is the page's contentinfo landmark. */}
      <Finale {...props} />
    </div>
  );
}
