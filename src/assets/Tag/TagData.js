import HtmlIcon from "./TagIcons/HTML5.svg?react";
import CssIcon from "./TagIcons/CSS3.svg?react";
import JsIcon from "./TagIcons/JavaScript.svg?react";
import FigmaIcon from "./TagIcons/Figma.svg?react";
import GitIcon from "./TagIcons/Git.svg?react";
import GithubIcon from "./TagIcons/GitHub.svg?react";
import NextjsIcon from "./TagIcons/Next.js.svg?react";
import NodejsIcon from "./TagIcons/Node.js.svg?react";
import ReactIcon from "./TagIcons/React.svg?react";
import SassIcon from "./TagIcons/Sass.svg?react";
import SlackIcon from "./TagIcons/Slack.svg?react";
import TailwindIcon from "./TagIcons/Tailwind.svg?react";
import TypescriptIcon from "./TagIcons/TypeScript.svg?react";
import VsCodeIcon from "./TagIcons/VSCode.svg?react";
import ViteIcon from "./TagIcons/Vite.js.svg?react";
import VueIcon from "./TagIcons/Vue.js.svg?react";
import AdobePhotoshop from "./TagIcons/AdobePhotoshop.svg?react";
import AdobeIllustrator from "./TagIcons/AdobeIllustrator.svg?react";
import AdobePremierePro from "./TagIcons/AdobePremierePro.svg?react";
import AdobeAE from "./TagIcons/AdobeAE.svg?react";
import AdobeXD from "./TagIcons/AdobeXD.svg?react";
import MongoIcon from "./TagIcons/MongoDB.svg?react";
import PostgresIcon from "./TagIcons/PostgreSQL.svg?react";
import ExpressIcon from "./TagIcons/Express.svg?react";
import SupabaseIcon from "./TagIcons/Supabase.svg?react";
import ThreeIcon from "./TagIcons/Three.js.svg?react";
import TmdbIcon from "./TagIcons/TMDB.svg?react";
import GeminiIcon from "./TagIcons/Gemini.svg?react";
import ElevenLabsIcon from "./TagIcons/ElevenLabs.svg?react";
import StyledIcon from "./TagIcons/StyledComponents.svg?react";
import LovableIcon from "./TagIcons/Lovable.svg?react";
import AccessibilityIcon from "./TagIcons/accessibility.svg?react";
import HandshakeIcon from "./TagIcons/handshake.svg?react";
import LayoutDashboardIcon from "./TagIcons/layout-dashboard.svg?react";
import LightbulbIcon from "./TagIcons/lightbulb.svg?react";
import PaletteIcon from "./TagIcons/palette.svg?react";
import PenToolIcon from "./TagIcons/pen-tool.svg?react";
import PlugIcon from "./TagIcons/plug.svg?react";
import RefreshCwIcon from "./TagIcons/refresh-cw.svg?react";
import SmartphoneIcon from "./TagIcons/smartphone.svg?react";
import StethoscopeIcon from "./TagIcons/stethoscope.svg?react";
import TargetIcon from "./TagIcons/target.svg?react";
import UsersIcon from "./TagIcons/users.svg?react";
import Volume2Icon from "./TagIcons/volume-2.svg?react";
import WorkflowIcon from "./TagIcons/workflow.svg?react";

// color fills the pill on hover. Skills without a brand logo have a gradient: color + color2.
export const tagsData = {
  html: { name: "HTML5", color: "#dc4520", icon: HtmlIcon },
  css: { name: "CSS", color: "#1572b6", icon: CssIcon },
  javascript: { name: "JavaScript", color: "#f0db4f", icon: JsIcon },
  figma: { name: "Figma", color: "#a259ff", icon: FigmaIcon },
  git: { name: "Git", color: "#d8401b", icon: GitIcon },
  github: { name: "GitHub", color: "#24292f", icon: GithubIcon },
  nextjs: { name: "Next.js", color: "#111111", icon: NextjsIcon },
  nodejs: { name: "Node.js", color: "#83cd29", icon: NodejsIcon },
  reactjs: { name: "React.js", color: "#61dafb", icon: ReactIcon },
  sass: { name: "Sass", color: "#c2578a", icon: SassIcon },
  slack: { name: "Slack", color: "#4a154b", icon: SlackIcon },
  tailwind: { name: "Tailwind", color: "#38bdf8", icon: TailwindIcon },
  typescript: { name: "TypeScript", color: "#0a74bd", icon: TypescriptIcon },
  vscode: { name: "VSCode", color: "#0a74bd", icon: VsCodeIcon },
  vite: { name: "Vite", color: "#7c4dff", icon: ViteIcon },
  vue: { name: "Vue", color: "#41b883", icon: VueIcon },
  adobephotoshop: {
    name: "Adobe Photoshop",
    color: "#31a8ff",
    icon: AdobePhotoshop,
  },
  adobeillustrator: {
    name: "Adobe Illustrator",
    color: "#ffab2e",
    icon: AdobeIllustrator,
  },
  adobepremierepro: {
    name: "Adobe Premiere Pro",
    color: "#8a3ffc",
    icon: AdobePremierePro,
  },
  adobeae: {
    name: "Adobe After Effects",
    color: "#9999ff",
    icon: AdobeAE,
  },
  adobexd: {
    name: "Adobe XD",
    color: "#ff61f6",
    icon: AdobeXD,
  },
  MongoDB: { name: "MongoDB", color: "#2f8a36", icon: MongoIcon },
  PostgreSQL: { name: "PostgreSQL", color: "#4169e1", icon: PostgresIcon },
  Express: { name: "Express", color: "#2b2b2b", icon: ExpressIcon },
  Supabase: { name: "Supabase", color: "#3fcf8e", icon: SupabaseIcon },
  "Three.js": { name: "Three.js", color: "#111111", icon: ThreeIcon },
  "TMDB API": { name: "TMDB API", color: "#01b4e4", icon: TmdbIcon },
  "Gemini API": { name: "Gemini API", color: "#7b5bb0", icon: GeminiIcon },
  ElevenLabs: { name: "ElevenLabs", color: "#111111", icon: ElevenLabsIcon },
  "Styled Components": { name: "Styled Components", color: "#db7093", icon: StyledIcon },
  "React Hooks": { name: "React Hooks", color: "#61dafb", icon: ReactIcon },
  Flexbox: { name: "Flexbox", color: "#1572b6", icon: CssIcon },
  ES6: { name: "ES6", color: "#f0db4f", icon: JsIcon },
  APIs: { name: "APIs", color: "#ffd166", color2: "#ff9f5a", icon: PlugIcon },
  "Agile Methodology": { name: "Agile Methodology", color: "#a8e6cf", color2: "#6fcfc3", icon: RefreshCwIcon },
  Branding: { name: "Branding", color: "#ff9fc3", color2: "#ffc46b", icon: PaletteIcon },
  "Concept Development": { name: "Concept Development", color: "#ffe27a", color2: "#ffb84d", icon: LightbulbIcon },
  "Health Tech": { name: "Health Tech", color: "#ffb3bf", color2: "#ff8fa3", icon: StethoscopeIcon },
  Lovable: { name: "Lovable", color: "#ff9a5c", color2: "#ff7ab8", icon: LovableIcon },
  "Mobile Programming": { name: "Mobile Programming", color: "#b8c6ff", color2: "#8fa8ff", icon: SmartphoneIcon },
  "Pair Programming": { name: "Pair Programming", color: "#ffc9a3", color2: "#ff9d8a", icon: UsersIcon },
  "Process Design": { name: "Process Design", color: "#9fe3f5", color2: "#7dbdf5", icon: WorkflowIcon },
  "Product Idea": { name: "Product Idea", color: "#fff07a", color2: "#ffcf5c", icon: LightbulbIcon },
  Strategy: { name: "Strategy", color: "#ffb199", color2: "#ff8a8a", icon: TargetIcon },
  Teamwork: { name: "Teamwork", color: "#c5f0a4", color2: "#8fdca0", icon: HandshakeIcon },
  "UX Design": { name: "UX Design", color: "#e0b8ff", color2: "#b99cff", icon: PenToolIcon },
  "User-Friendly Interfaces": {
    name: "User-Friendly Interfaces",
    color: "#a6ecff",
    color2: "#a9c4ff",
    icon: LayoutDashboardIcon,
  },
  "Web Accessibility": { name: "Web Accessibility", color: "#9ad8ff", color2: "#8ef0d0", icon: AccessibilityIcon },
  "Web Audio API": { name: "Web Audio API", color: "#d9b3ff", color2: "#ff9fd6", icon: Volume2Icon },
};
