import React, { useState, useRef, useEffect } from "react";
import {
  Plus,
  Search,
  MessageSquare,
  ArrowUp,
  Trash2,
  SlidersHorizontal,
  Paperclip,
  Code2,
  PenLine,
  Lightbulb,
  RotateCcw,
  PanelLeft,
  Undo2,
  Check,
} from "../../icons.jsx";
import { Identicon, useStore, ImportText, CopyText, Save } from "../shared";
export default function Orbit({ preview, run, mode }) {
  const [threads, save] = useStore(
    "orbit",
    [
      { title: "New conversation", log: [] },
      ...[
        "Color theory for the web",
        "React animation patterns",
        "Product launch ideas",
      ].map((title, i) => ({
        title,
        log: [
          { role: "user", content: title },
          {
            role: "assistant",
            content: [
              "Start with a neutral background and reserve one high-contrast accent for actions. Check text contrast at every size.",
              "Animate transform and opacity, key each moving element, and respect reduced motion.",
              "Invite a focused beta group, record a short walkthrough, and publish the changelog.",
            ][i],
          },
        ],
      })),
    ],
    preview,
  );
  const [id, pick] = useState(0),
    [q, type] = useState(""),
    [filter, search] = useState(""),
    [removed, restore] = useState(null),
    [renaming, rename] = useState(false),
    [settings, toggle] = useState(false),
    [aside, show] = useState(
      () => preview || typeof window === "undefined" || window.innerWidth > 800,
    );
  const thread = threads[id],
    log = thread.log,
    ref = useRef(),
    inputRef = useRef(),
    context = thread.context || "";
  const update = (props) =>
    save(threads.map((t, i) => (i === id ? { ...t, ...props } : t)));
  const edit = (context) => update({ context });
  const filtered = threads
    .map((t, i) => ({ ...t, i }))
    .filter((t) =>
      [t.title, ...t.log.map((x) => x.content)]
        .join(" ")
        .toLowerCase()
        .includes(filter.toLowerCase()),
    );
  function select(i) {
    pick(i);
    type("");
    rename(false);
    toggle(false);
    if (window.innerWidth < 800) show(false);
  }

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [thread]);
  function ask(input, retry = false) {
    if (!input.trim()) return;
    const messages = retry
      ? log.slice(0, -1)
      : [...log, { role: "user", content: input }];
    const demo = /code|react|function/i.test(input)
      ? "For a reusable React component, keep the state close to the interaction and expose a callback.\n\n```jsx\nconst [open, setOpen] = useState(false)\n```\nThen wire the trigger to setOpen(value => !value)."
      : /write|draft/i.test(input)
        ? "A first draft\n\nToday we’re opening our studio to a small group of early users. Bring one project you care about. We’ll help you get it ready to share."
        : "Try three directions\n\n01  A short visual walkthrough for first-time visitors.\n02  A hands-on sandbox with a working example.\n03  A gallery of finished work with notes from the creators.";
    run(
      [
        ...(context ? [{ role: "user", content: "Context: " + context }] : []),
        ...messages.slice(-20),
      ],
      demo,
      (answer) => {
        save(
          threads.map((t, i) =>
            i === id
              ? {
                  ...t,
                  title:
                    log.length || t.title !== "New conversation"
                      ? t.title
                      : input.slice(0, 32),
                  log: [...messages, { role: "assistant", content: answer }],
                }
              : t,
          ),
        );
        type("");
        toggle(false);
      },
    );
  }
  const text = log.map((m) => m.role + " · " + m.content).join("\n\n");
  return (
    <div className={"orbitLayout " + (!aside ? "collapsed" : "")}>
      <div className="threadRail">
        <button
          className="newThread"
          onClick={() => {
            save([{ title: "New conversation", log: [] }, ...threads]);
            pick(0);
            type("");
            search("");
            rename(false);
            toggle(false);
            if (window.innerWidth < 800) show(false);
          }}
        >
          <Plus />
          New chat
        </button>
        <label>
          <Search />
          <input
            value={filter}
            placeholder="Search chats"
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <small className="kicker">Recent · {filtered.length}</small>
        {filtered.map(({ i, title }) => (
          <button aria-pressed={i === id} key={i} onClick={() => select(i)}>
            <MessageSquare />
            {title}
          </button>
        ))}
        {!filtered.length && <small>No matching conversations</small>}
      </div>
      <div className="desk">
        <div className="srow">
          <button title="Chat history" onClick={() => show(!aside)}>
            <PanelLeft />
          </button>
          {renaming ? (
            <form
              className="srow"
              onSubmit={(e) => {
                e.preventDefault();
                const title = e.target.elements.title.value.trim();
                if (title) update({ title });
                rename(false);
              }}
            >
              <input
                name="title"
                autoFocus
                aria-label="Conversation title"
                defaultValue={thread.title}
                maxLength={60}
                onKeyDown={(e) => {
                  if (e.key === "Escape") rename(false);
                }}
              />
              <button title="Save title">
                <Check />
              </button>
            </form>
          ) : (
            <button
              className="threadName"
              title="Rename conversation"
              onClick={() => rename(true)}
            >
              <span>{thread.title}</span>
              <PenLine />
            </button>
          )}
          <div className="spacer" />
          <Save text={text} file="conversation.md" />
          <button
            title="Delete chat"
            onClick={() => {
              restore(thread);
              type("");
              save(
                threads.length > 1
                  ? threads.filter((_, i) => i !== id)
                  : [{ title: "New conversation", log: [] }],
              );
              pick(0);
              rename(false);
              toggle(false);
            }}
          >
            <Trash2 />
          </button>
        </div>
        {removed && (
          <div className="srow">
            <small>Chat removed</small>
            <button
              onClick={() => {
                save([removed, ...threads]);
                restore(null);
                select(0);
              }}
            >
              <Undo2 />
              Undo
            </button>
            <button onClick={() => restore(null)}>Dismiss</button>
          </div>
        )}
        {log.length ? (
          <div className="conversation" ref={ref}>
            {log.map((m, i) => (
              <div key={i} className={"bubble " + m.role}>
                {m.role === "assistant" ? (
                  <>
                    <div className="srow byline">
                      <Identicon address="Orbit" size={22} />
                      Orbit
                    </div>
                    {m.content.split(/(`{3}[\s\S]*?`{3})/g).map((part, j) =>
                      j % 2 ? (
                        <div className="answerCode" key={j}>
                          <CopyText
                            value={part.replace(/^`{3}[^\n]*\n?|`{3}$/g, "")}
                          />
                          <pre>{part.replace(/^`{3}[^\n]*\n?|`{3}$/g, "")}</pre>
                        </div>
                      ) : (
                        <p key={j}>
                          {part
                            .split(/(\*\*[^*]+\*\*)/g)
                            .map((v, k) =>
                              k % 2 ? (
                                <strong key={k}>{v.slice(2, -2)}</strong>
                              ) : (
                                v
                              ),
                            )}
                        </p>
                      ),
                    )}
                  </>
                ) : (
                  <p>{m.content}</p>
                )}
                {m.role === "assistant" && (
                  <div className="srow">
                    <CopyText value={m.content} />
                    {i === log.length - 1 && (
                      <button
                        title="Regenerate"
                        onClick={() => ask(log[i - 1].content, true)}
                      >
                        <RotateCcw />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="welcome">
            <div className="aura">
              <svg viewBox="-80 -80 160 160" aria-hidden="true">
                {Array.from({ length: 40 }, (_, i) => (
                  <ellipse
                    key={i}
                    rx={65}
                    ry={28 + 10 * Math.sin(i * 0.32)}
                    transform={"rotate(" + i * 4.5 + ")"}
                    stroke={"hsl(" + (194 + i * 2.8) + " 92% 80%)"}
                    fill="none"
                    strokeWidth=".8"
                  />
                ))}
              </svg>
            </div>
            <h3>
              What’s on your <em>mind?</em>
            </h3>
          </div>
        )}
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          {settings && (
            <textarea
              maxLength={18000}
              aria-label="Context"
              value={context}
              placeholder="Context for this conversation"
              onChange={(e) => edit(e.target.value)}
            />
          )}
          <textarea
            rows="2"
            ref={inputRef}
            aria-label="Message"
            value={q}
            placeholder="Ask Orbit anything…"
            onChange={(e) => type(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault();
                ask(q);
              }
            }}
          />
          <div className="srow">
            <ImportText
              label="Add a text file"
              accept=".txt,.md,.json,.js,.css"
              max={18000}
              onRead={(t) => {
                edit(t);
                toggle(true);
              }}
            >
              <Paperclip />
            </ImportText>

            <button
              type="button"
              title="Edit context"
              aria-pressed={settings}
              onClick={() => toggle(!settings)}
            >
              <SlidersHorizontal />
              Context{context && " •"}
            </button>
            <div className="spacer" />
            <button disabled={!q.trim()} className="send" aria-label="Send">
              <ArrowUp />
            </button>
          </div>
        </form>
        {!log.length && (
          <div className="suggest">
            {[
              [Code2, "Code", "Write a React hook for "],
              [PenLine, "Write", "Draft an announcement for "],
              [Lightbulb, "Brainstorm", "Brainstorm ideas for "],
            ].map(([Icon, label, msg]) => (
              <button
                key={label}
                onClick={() => {
                  type(msg);
                  inputRef.current.focus();
                }}
              >
                <Icon />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
