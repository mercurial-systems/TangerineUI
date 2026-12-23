# Tangerine

Tangerine is a free, open-source library of React components, interface blocks, and complete AI app templates.

We’re [Mercurial Systems](https://github.com/mercurial-systems), the team building Verity. We use Tangerine to build the front end of most of our products and services for Verity. When we need a chart for a market dashboard, a tool approval in an agent workflow, or a streaming chat interface, we start here.

You can use the same code. Each component lives in a single JSX file with its styles included. Copy it into your project, connect your data, and change it to fit.

## Explore the library

- [Components and blocks](src/kit) include 258 examples, from small controls to interactive dashboards. Try [Market Breadth](src/kit/MarketBreadth.jsx), [Agent Fleet](src/kit/AgentFleet.jsx), or [Silk Waves](src/kit/SilkWaves.jsx).
- [Six AI apps](src/studio/pages) cover chat, code editing, interface generation, research, prompt comparison, and code review. Each app has a standalone download in [public/apps](public/apps).
- [Download the full kit](https://github.com/mercurial-systems/TangerineUI/raw/refs/heads/main/public/tangerine.zip) to get the components and all six apps together.

## Use a component

Copy [CopyButton.jsx](src/kit/CopyButton.jsx) into your React project. Its [Bridle](https://bridle.verity.dev) icons are drawn inside the file, so there is no icon package to install.

```jsx
import CopyButton from "./CopyButton";

export default function InviteLink({ url }) {
  return <CopyButton text={url} />;
}
```

The previews use example data. Replace it with your own props and callbacks to save changes or call a service.

## Run the library

Use Node.js 22.13 or newer and npm.

```sh
git clone https://github.com/mercurial-systems/TangerineUI.git
cd TangerineUI
npm ci
npm run dev
```

Open [localhost:5180](http://localhost:5180) to browse live previews, adjust props, and copy source. Edit the components directly in [src/kit](src/kit). Run `npm run build` to refresh the download archives and build the production site.

The AI apps run in sample mode without credentials. For live responses, set `GROQ_API_KEY` in the server environment before starting the dev server. Live prompts and attached context go to Groq. Keep credentials on the server. Add authentication and usage limits before exposing the AI routes publicly.

## License

Tangerine is free for anyone to use, modify, and distribute under the [MIT License](LICENSE), including in commercial projects. Keep the copyright and license notice with copies or substantial portions of the code. Third-party assets, including the sample photos, retain their own licenses.
