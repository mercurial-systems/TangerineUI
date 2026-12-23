// Bridle icons, MIT, (c) 2026 Verity. https://bridle.verity.dev
// Inlined so pages ship only the icons they use. Keep strokes at or under 1.4.
import React from "react";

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

// crafting-anvil
export function Anvil(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M12.5 5.5 16 2l2.5 2.5L15 8Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M4 11h13c0 2-1.5 3-3.5 3.5V17h2.5v3H8v-3h2.5v-2.5C7 14 4 13 4 11Z" />
      </g>
      <path d="M12.5 5.5 16 2l2.5 2.5L15 8ZM16.8 6.2 20.5 10M7 5.2Q7.5 6.5 8.8 7Q7.5 7.5 7 8.8Q6.5 7.5 5.2 7Q6.5 6.5 7 5.2Z" />
    </BridleIcon>
  );
}

// sparkle-square
export const AppWindow = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 3h9a4.5 4.5 0 0 1 4.5 4.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3ZM12 6.8Q13.46 10.54 17.2 12Q13.46 13.46 12 17.2Q10.54 13.46 6.8 12Q10.54 10.54 12 6.8Z" />
  </BridleIcon>
);

// arrow-left
export const ArrowLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </BridleIcon>
);

// arrow-right
export const ArrowRight = (props) => (
  <BridleIcon {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </BridleIcon>
);

// arrow-up
export const ArrowUp = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20V5M6 11l6-6 6 6" />
  </BridleIcon>
);

// arrow-up-right
export const ArrowUpRight = (props) => (
  <BridleIcon {...props}>
    <path d="M6 18 17.5 6.5M9 6h9v9" />
  </BridleIcon>
);

// bell
export function Bell(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M15.6 5.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M12 3a6 6 0 0 0-6 6v4l-1.8 3.2a.6.6 0 0 0 .5.9h14.6a.6.6 0 0 0 .5-.9L18 13V9a6 6 0 0 0-6-6ZM9.8 20.2a2.3 2.3 0 0 0 4.4 0" />
      </g>
      <path d="M15.6 5.2a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0Z" />
    </BridleIcon>
  );
}

// book
export const BookOpen = (props) => (
  <BridleIcon {...props}>
    <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2ZM4 20a2 2 0 0 0 2 2h13v-4M14 3v6l2-1.5 2 1.5V3Z" />
  </BridleIcon>
);

// bookmark
export const Bookmark = (props) => (
  <BridleIcon {...props}>
    <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4.5L6 21ZM12 6.6Q12.9 8.9 15.2 9.8Q12.9 10.7 12 13Q11.1 10.7 8.8 9.8Q11.1 8.9 12 6.6Z" />
  </BridleIcon>
);

// ai-agent
export function Bot(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M12 2Q12.62 3.58 14.2 4.2Q12.62 4.82 12 6.4Q11.38 4.82 9.8 4.2Q11.38 3.58 12 2ZM8 8h8a3.5 3.5 0 0 1 3.5 3.5v4.5a3.5 3.5 0 0 1 -3.5 3.5h-8a3.5 3.5 0 0 1 -3.5 -3.5v-4.5a3.5 3.5 0 0 1 3.5 -3.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M12 8V6.2" />
      </g>
      <path d="M12 2Q12.62 3.58 14.2 4.2Q12.62 4.82 12 6.4Q11.38 4.82 9.8 4.2Q11.38 3.58 12 2ZM8 8h8a3.5 3.5 0 0 1 3.5 3.5v4.5a3.5 3.5 0 0 1 -3.5 3.5h-8a3.5 3.5 0 0 1 -3.5 -3.5v-4.5a3.5 3.5 0 0 1 3.5 -3.5ZM3 12.5v3M21 12.5v3" />
      <path d="M9.5 13h.01" strokeWidth="2.6" />
      <path d="M14.5 13h.01" strokeWidth="2.6" />
      <path d="M10 16.5h4" />
    </BridleIcon>
  );
}

// block
export const Box = (props) => (
  <BridleIcon {...props}>
    <path d="M4.64 8.25L12 12.5L12 21L4.64 16.75ZM19.36 8.25L12 12.5L12 21L19.36 16.75ZM12 4L19.36 8.25L12 12.5L4.64 8.25Z" />
  </BridleIcon>
);

// blockchain
export function Boxes(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M12.34 12.6L16.5 15L16.5 19.8L12.34 17.4ZM20.66 12.6L16.5 15L16.5 19.8L20.66 17.4ZM16.5 10.2L20.66 12.6L16.5 15L12.34 12.6Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M3.34 6.6L7.5 9L7.5 13.8L3.34 11.4ZM11.66 6.6L7.5 9L7.5 13.8L11.66 11.4ZM7.5 4.2L11.66 6.6L7.5 9L3.34 6.6Z" />
      </g>
      <path d="M12.34 12.6L16.5 15L16.5 19.8L12.34 17.4ZM20.66 12.6L16.5 15L16.5 19.8L20.66 17.4ZM16.5 10.2L20.66 12.6L16.5 15L12.34 12.6ZM11.2 12.6l1.6 .9" />
    </BridleIcon>
  );
}

// chart-bar
export const ChartNoAxesColumn = (props) => (
  <BridleIcon {...props}>
    <path d="M5.2 12h1.6a1.2 1.2 0 0 1 1.2 1.2v5.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-5.6a1.2 1.2 0 0 1 1.2 -1.2ZM11.2 6h1.6a1.2 1.2 0 0 1 1.2 1.2v11.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-11.6a1.2 1.2 0 0 1 1.2 -1.2ZM17.2 9h1.6a1.2 1.2 0 0 1 1.2 1.2v8.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-8.6a1.2 1.2 0 0 1 1.2 -1.2ZM3 20.5h18" />
  </BridleIcon>
);

// check
export const Check = (props) => (
  <BridleIcon {...props}>
    <path d="M4.4 12.3l5.3 5.3L19.6 6.7" />
  </BridleIcon>
);

// down
export const ChevronDown = (props) => (
  <BridleIcon {...props}>
    <path d="M6 9l6 6 6-6" />
  </BridleIcon>
);

// left
export const ChevronLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M15 6l-6 6 6 6" />
  </BridleIcon>
);

// right
export const ChevronRight = (props) => (
  <BridleIcon {...props}>
    <path d="M9 6l6 6-6 6" />
  </BridleIcon>
);

// record
export const Circle = (props) => (
  <BridleIcon {...props}>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM7.5 12a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0Z" />
  </BridleIcon>
);

// code
export const Code2 = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM3 8h18M9.5 11.5 7 14l2.5 2.5M14.5 11.5 17 14l-2.5 2.5M13 11l-2 6" />
  </BridleIcon>
);
export { Code2 as CodeXml };

// command-key
export const Command = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 3h9a4.5 4.5 0 0 1 4.5 4.5v9a4.5 4.5 0 0 1 -4.5 4.5h-9a4.5 4.5 0 0 1 -4.5 -4.5v-9a4.5 4.5 0 0 1 4.5 -4.5ZM10.5 10.5H8.5A2 2 0 1 1 10.5 8.5V15.5A2 2 0 1 1 8.5 13.5H15.5A2 2 0 1 1 13.5 15.5V8.5A2 2 0 1 1 15.5 10.5Z" />
  </BridleIcon>
);

// compass
export const Compass = (props) => (
  <BridleIcon {...props}>
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM16 8l-2.6 5.4L8 16l2.6-5.4Z" />
    <path d="M12 12h.01" strokeWidth="2" />
  </BridleIcon>
);

// file-duplicate
export function Copy(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6 7h6l4 4v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 3h6l4 4v8.5a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      </g>
      <path d="M6 7h6l4 4v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM12 7v2.5a1.5 1.5 0 0 0 1.5 1.5H16" />
    </BridleIcon>
  );
}

// vinyl
export const Disc = (props) => (
  <BridleIcon {...props}>
    <path d="M2.5 13a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0ZM5.5 13a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0ZM8.5 13a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0ZM20.5 3v6l-4 4.5" />
  </BridleIcon>
);

// download
export const Download = (props) => (
  <BridleIcon {...props}>
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 3.5v11M7.5 10.5 12 15l4.5-4.5" />
  </BridleIcon>
);

// expand
export const Expand = (props) => (
  <BridleIcon {...props}>
    <path d="M20 4l-6 6M4 20l6-6M14 4h6v6M10 20H4v-6" />
  </BridleIcon>
);

// external-open
export const ExternalLink = (props) => (
  <BridleIcon {...props}>
    <path d="M10.5 4.5h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4M11.5 12.5 19.5 4.5M14 4h6v6" />
  </BridleIcon>
);

// eye
export const Eye = (props) => (
  <BridleIcon {...props}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z" />
    <path d="M12 12h.01" strokeWidth="2.6" />
  </BridleIcon>
);

// file-code
export const FileCode2 = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M10 12l-2.5 2.5L10 17M14 12l2.5 2.5L14 17M12.8 11.5l-1.6 6" />
  </BridleIcon>
);

// file-text
export const FileText = (props) => (
  <BridleIcon {...props}>
    <path d="M7 3h6.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM13.5 3v4a1.5 1.5 0 0 0 1.5 1.5h4M8 11h4M8 14h8M8 17h6" />
  </BridleIcon>
);

// upload
export const FileUp = (props) => (
  <BridleIcon {...props}>
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3M12 15V4M7.5 8.5 12 4l4.5 4.5" />
  </BridleIcon>
);

// folder-open
export function FolderOpen(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M3 20l2.5-8.5A2 2 0 0 1 7.4 10h13a.8.8 0 0 1 .8 1l-2.3 7.6A2 2 0 0 1 17 20Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M3 20V7a2 2 0 0 1 2-2h4.2l2 2.2H17a2 2 0 0 1 2 2V10H7.4a2 2 0 0 0-1.9 1.4Z" />
      </g>
      <path d="M3 20l2.5-8.5A2 2 0 0 1 7.4 10h13a.8.8 0 0 1 .8 1l-2.3 7.6A2 2 0 0 1 17 20Z" />
    </BridleIcon>
  );
}

// gallery
export function GalleryHorizontal(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M5.5 7h10a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h-10a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M8 3h11a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-11a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2Z" />
      </g>
      <path d="M5.5 7h10a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h-10a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5ZM3.5 18l4.5-4 3 2.5 3-3 4 4" />
      <path d="M7.5 11h.01" strokeWidth="2.6" />
    </BridleIcon>
  );
}

// git-branch
export function GitBranch(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M4.7 5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM4.7 19a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M4.7 19a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM14.7 6.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M7 7.3v9.4" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M17 8.8V10a4 4 0 0 1-4 4h-2a4 4 0 0 0-4 2.7" />
      </g>
      <path d="M4.7 5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM4.7 19a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM14.7 6.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z" />
    </BridleIcon>
  );
}

// pull-request
export function GitPullRequest(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M4.2 5.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM4.2 18.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M15.2 18.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M6.5 7.8v8.4" />
      </g>
      <g mask={`url(#${id}1)`}>
        <path d="M17.5 16.2V9A2.5 2.5 0 0 0 15 6.5h-3.5" />
      </g>
      <path d="M13.5 4.5l-2 2 2 2M4.2 5.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM4.2 18.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM15.2 18.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z" />
    </BridleIcon>
  );
}

// like
export const Heart = (props) => (
  <BridleIcon {...props}>
    <path d="M12 20.5S3.5 15.5 3.5 9.3A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 8.5 2c0 6.2-8.5 11.2-8.5 11.2Z" />
  </BridleIcon>
);

// image
export const Image = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM6.7 9a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0ZM3 17l5-5 4 4 3-3 6 6" />
  </BridleIcon>
);

// layers
export function Layers(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}1`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M12 3 21 8l-9 5-9-5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <path d="M3 16.5l9 5 9-5" />
      <g mask={`url(#${id}1)`}>
        <path d="M3 12.5l9 5 9-5" />
      </g>
      <path d="M12 3 21 8l-9 5-9-5Z" />
    </BridleIcon>
  );
}
export { Layers as Layers3 };

// grid-view
export const LayoutGrid = (props) => (
  <BridleIcon {...props}>
    <path d="M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2ZM15 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2ZM5 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2ZM15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2Z" />
  </BridleIcon>
);

// idea
export const Lightbulb = (props) => (
  <BridleIcon {...props}>
    <path d="M12 3a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.7V17h6v-.5c0-.7.3-1.3.8-1.7A6.5 6.5 0 0 0 12 3ZM9.5 20h5M10.5 22h3M10.5 12.5 12 10.5l1.5 2M3.5 5.5l1.4 1M20.5 5.5l-1.4 1M2.5 11h1.5M20 11h1.5" />
  </BridleIcon>
);

// link
export const Link2 = (props) => (
  <BridleIcon {...props}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </BridleIcon>
);

// loading
export const Loader = (props) => (
  <BridleIcon {...props}>
    <path d="M9.8 4.5a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM15.27 6.7a2.03 2.03 0 1 0 4.06 0a2.03 2.03 0 1 0 -4.06 0ZM17.64 12a1.86 1.86 0 1 0 3.72 0a1.86 1.86 0 1 0 -3.72 0ZM15.61 17.3a1.69 1.69 0 1 0 3.38 0a1.69 1.69 0 1 0 -3.38 0ZM10.48 19.5a1.52 1.52 0 1 0 3.04 0a1.52 1.52 0 1 0 -3.04 0ZM5.35 17.3a1.35 1.35 0 1 0 2.7 0a1.35 1.35 0 1 0 -2.7 0ZM3.32 12a1.18 1.18 0 1 0 2.36 0a1.18 1.18 0 1 0 -2.36 0ZM5.69 6.7a1.01 1.01 0 1 0 2.02 0a1.01 1.01 0 1 0 -2.02 0Z" />
  </BridleIcon>
);
export { Expand as Maximize2 };

// menu
export const Menu = (props) => (
  <BridleIcon {...props}>
    <path d="M4 6h16M4 12h16M4 18h10" />
  </BridleIcon>
);

// chat
export const MessageSquare = (props) => (
  <BridleIcon {...props}>
    <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM6.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM10.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0ZM14.8 10.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" />
  </BridleIcon>
);

// collapse
export const Minimize2 = (props) => (
  <BridleIcon {...props}>
    <path d="M20 4l-6 6M4 20l6-6M14 5v5h5M5 14h5v5" />
  </BridleIcon>
);

// desktop
export const Monitor = (props) => (
  <BridleIcon {...props}>
    <path d="M5 3.5h14a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h-14a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5ZM6.5 6.5h11a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-11a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1ZM12 16.5v4M8.5 20.5h7" />
  </BridleIcon>
);

// crescent-moon
export const Moon = (props) => (
  <BridleIcon {...props}>
    <path d="M3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0ZM12 3.5a8.5 8.5 0 0 1 0 17a5 8.5 0 0 0 0-17Z" />
  </BridleIcon>
);

// cursor
export const MousePointer2 = (props) => (
  <BridleIcon {...props}>
    <path d="M6 3.5v15l4-3.8 2.8 6 2.6-1.2-2.8-5.9H18Z" />
  </BridleIcon>
);

// astronomy-planet
export function Orbit(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M2 12a10 3 0 1 0 20 0a10 3 0 1 0 -20 0Z" />
      </g>
      <path d="M6.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0ZM2.6 12.6c1.7 2 9 2.4 13.8 1.2 2.6-.6 4.7-1.4 5.1-2.4" />
      <path d="M19 4.5h.01" strokeWidth="2.2" />
    </BridleIcon>
  );
}

// package
export const Package = (props) => (
  <BridleIcon {...props}>
    <path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7ZM3.5 7 12 11.2 20.5 7M12 11.2v10M7.8 4.9l8.5 4.2v3.4" />
  </BridleIcon>
);

// sidebar
export const PanelLeft = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM6.5 6.5h2a1 1 0 0 1 1 1v9a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-9a1 1 0 0 1 1 -1ZM13 9h5M13 12h3" />
  </BridleIcon>
);
export { PanelLeft as PanelLeftClose };

// paperclip
export const Paperclip = (props) => (
  <BridleIcon {...props}>
    <path d="M15 7.5l-6.3 6.3a1.8 1.8 0 0 0 2.6 2.6l7-7a4 4 0 0 0-5.7-5.7l-7 7a6.2 6.2 0 0 0 8.8 8.8l5.6-5.6" />
  </BridleIcon>
);

// pause
export const Pause = (props) => (
  <BridleIcon {...props}>
    <path d="M7.5 5h1A1.5 1.5 0 0 1 10 6.5v11A1.5 1.5 0 0 1 8.5 19h-1A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5ZM15.5 5h1A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 15.5 5Z" />
  </BridleIcon>
);

// pen
export const PenLine = (props) => (
  <BridleIcon {...props}>
    <path d="M15 4.5l4.5 4.5L9 19.5l-5.5 1 1-5.5ZM4.5 15l4.5 4.5-5.5 1ZM13 6.5l4.5 4.5" />
  </BridleIcon>
);

// play
export const Play = (props) => (
  <BridleIcon {...props}>
    <path d="M7 5.7v12.6a1 1 0 0 0 1.5.85l9.8-6.3a1 1 0 0 0 0-1.7L8.5 4.85A1 1 0 0 0 7 5.7Z" />
  </BridleIcon>
);

// plus
export const Plus = (props) => (
  <BridleIcon {...props}>
    <path d="M12 5v14M5 12h14" />
  </BridleIcon>
);

// quote
export const Quote = (props) => (
  <BridleIcon {...props}>
    <path d="M4 18v-4.5C4 9.8 5.8 7.2 9.5 6l.8 1.8C8.2 8.8 7.3 10.3 7.2 12H10v6ZM13.5 18v-4.5c0-3.7 1.8-6.3 5.5-7.5l.8 1.8c-2.1 1-3 2.5-3.1 4.2h2.8v6Z" />
  </BridleIcon>
);

// redo
export const Redo2 = (props) => (
  <BridleIcon {...props}>
    <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13M15 4l5 5-5 5" />
  </BridleIcon>
);

// refresh
export const RotateCcw = (props) => (
  <BridleIcon {...props}>
    <path d="M16 5.07A8 8 0 0 1 14.74 19.52M18.32 21.19L14.74 19.52L16.41 15.93M8 18.93A8 8 0 0 1 9.26 4.48M5.68 2.81L9.26 4.48L7.59 8.07" />
  </BridleIcon>
);

// list-view
export const Rows2 = (props) => (
  <BridleIcon {...props}>
    <path d="M4.2 4h1.6a1.2 1.2 0 0 1 1.2 1.2v1.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-1.6a1.2 1.2 0 0 1 1.2 -1.2ZM4.2 10h1.6a1.2 1.2 0 0 1 1.2 1.2v1.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-1.6a1.2 1.2 0 0 1 1.2 -1.2ZM4.2 16h1.6a1.2 1.2 0 0 1 1.2 1.2v1.6a1.2 1.2 0 0 1 -1.2 1.2h-1.6a1.2 1.2 0 0 1 -1.2 -1.2v-1.6a1.2 1.2 0 0 1 1.2 -1.2ZM10 6h11M10 12h11M10 18h11" />
  </BridleIcon>
);

// ocr-scan
export const ScanLine = (props) => (
  <BridleIcon {...props}>
    <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M8 9h8M8 12h8M8 15h5M5 12h14" />
  </BridleIcon>
);

// search
export const Search = (props) => (
  <BridleIcon {...props}>
    <path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0ZM15.4 15.4 20.5 20.5" />
  </BridleIcon>
);

// filter
export function Settings2(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M6.8 7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM5.3 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </g>
      <path d="M6.8 7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM12.8 12a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0ZM5.3 17a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0Z" />
    </BridleIcon>
  );
}
export { Settings2 as SlidersHorizontal };

// smartphone
export const Smartphone = (props) => (
  <BridleIcon {...props}>
    <path d="M9 2.5h6a3 3 0 0 1 3 3v13a3 3 0 0 1 -3 3h-6a3 3 0 0 1 -3 -3v-13a3 3 0 0 1 3 -3ZM10.5 5h3M9.9 8h4.2a1.4 1.4 0 0 1 1.4 1.4v3.2a1.4 1.4 0 0 1 -1.4 1.4h-4.2a1.4 1.4 0 0 1 -1.4 -1.4v-3.2a1.4 1.4 0 0 1 1.4 -1.4Z" />
    <path d="M12 18.3h.01" strokeWidth="2" />
  </BridleIcon>
);

// sparkles
export function Sparkles(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M10 5.5Q12.1 10.9 17.5 13Q12.1 15.1 10 20.5Q7.9 15.1 2.5 13Q7.9 10.9 10 5.5Z" />
      </g>
      <path d="M18.5 2.5Q19.34 4.66 21.5 5.5Q19.34 6.34 18.5 8.5Q17.66 6.34 15.5 5.5Q17.66 4.66 18.5 2.5ZM19 15.7Q19.5 17 20.8 17.5Q19.5 18 19 19.3Q18.5 18 17.2 17.5Q18.5 17 19 15.7Z" />
    </BridleIcon>
  );
}

// version-compare
export const Split = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM12 4v16M6 8.5h3M6 12h3M6 15.5h3M15 8.5h3M15 15.5h3M15 12h3" />
  </BridleIcon>
);

// stop
export const Square = (props) => (
  <BridleIcon {...props}>
    <path d="M8 5.5h8a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 16V8A2.5 2.5 0 0 1 8 5.5Z" />
  </BridleIcon>
);

// sunny
export const Sun = (props) => (
  <BridleIcon {...props}>
    <path d="M12 2.2L14.53 5.9L18.93 5.07L18.1 9.47L21.8 12L18.1 14.53L18.93 18.93L14.53 18.1L12 21.8L9.47 18.1L5.07 18.93L5.9 14.53L2.2 12L5.9 9.47L5.07 5.07L9.47 5.9ZM7.6 12a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0Z" />
  </BridleIcon>
);

// tablet
export const Tablet = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 3.5h9a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1 -2.5 2.5h-9a2.5 2.5 0 0 1 -2.5 -2.5v-12a2.5 2.5 0 0 1 2.5 -2.5ZM6.5 8h7M6.5 11.5h5M6.5 15h6M20.1 3.5h0a1.3 1.3 0 0 1 1.3 1.3v9.9a1.3 1.3 0 0 1 -1.3 1.3h0a1.3 1.3 0 0 1 -1.3 -1.3v-9.9a1.3 1.3 0 0 1 1.3 -1.3ZM18.8 16.5l1.3 3 1.3-3Z" />
  </BridleIcon>
);

// terminal
export const Terminal = (props) => (
  <BridleIcon {...props}>
    <path d="M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1 -2.5 2.5h-13a2.5 2.5 0 0 1 -2.5 -2.5v-11a2.5 2.5 0 0 1 2.5 -2.5ZM7 10l3 2.5L7 15M12 15h5" />
  </BridleIcon>
);

// text-box-tool
export function TextCursorInput(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M3.2 3.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM19.2 3.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM3.2 17.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM19.2 17.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M4 5h16v14H4Z" />
      </g>
      <path d="M3.2 3.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM19.2 3.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM3.2 17.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM19.2 17.7h1.6a0.5 0.5 0 0 1 0.5 0.5v1.6a0.5 0.5 0 0 1 -0.5 0.5h-1.6a0.5 0.5 0 0 1 -0.5 -0.5v-1.6a0.5 0.5 0 0 1 0.5 -0.5ZM8.5 9h7M12 9v6.5" />
    </BridleIcon>
  );
}

// trash
export const Trash2 = (props) => (
  <BridleIcon {...props}>
    <path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6M3.5 6h17M5.5 8.5h13l-1 11a2 2 0 0 1-2 1.8h-7a2 2 0 0 1-2-1.8ZM10 12v5.5M14 12v5.5" />
  </BridleIcon>
);

// light-prism
export function Triangle(props) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <BridleIcon {...props}>
      <mask
        id={`${id}0`}
        maskUnits="userSpaceOnUse"
        x="-2"
        y="-2"
        width="28"
        height="28"
      >
        <path d="M-2-2h28v28H-2Z" fill="#fff" stroke="none" />
        <path
          d="M12 4 20 18.5H4Z"
          fill="#000"
          stroke="#000"
          strokeWidth="3.6"
        />
      </mask>
      <g mask={`url(#${id}0)`}>
        <path d="M2 14 8.8 12.2" />
      </g>
      <path d="M12 4 20 18.5H4ZM15.5 10.5 21.5 9M16 11.5l5.5 2M16.5 12.5l4.5 4" />
    </BridleIcon>
  );
}

// font-size
export const Type = (props) => (
  <BridleIcon {...props}>
    <path d="M3 6h10M8 6v13M14 11h7M17.5 11v8" />
  </BridleIcon>
);

// undo
export const Undo2 = (props) => (
  <BridleIcon {...props}>
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11M9 4 4 9l5 5" />
  </BridleIcon>
);

// close
export const X = (props) => (
  <BridleIcon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </BridleIcon>
);
