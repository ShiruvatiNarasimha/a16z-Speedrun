// Server-only: Shiki runs at build time and ships zero client JavaScript.
import { color } from "@ledgerline/tokens";
import { createHighlighterCore, type HighlighterCore, type ThemeRegistration } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

export type CodeLang = "ts" | "python";

const THEME = "ledgerline-ink";

// Every token color passes 4.5:1 on ink.
const theme: ThemeRegistration = {
  name: THEME,
  type: "dark",
  colors: {
    "editor.background": color.ink,
    "editor.foreground": color.paper,
  },
  settings: [
    { settings: { foreground: color.paper, background: color.ink } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: color.dataGrey, fontStyle: "italic" } },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control", "keyword.operator.new"],
      settings: { foreground: color.mist },
    },
    { scope: ["string", "string.quoted", "string.template", "punctuation.definition.string"], settings: { foreground: color.signalOnInk } },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: color.signalOnInk } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: color.mist } },
  ],
};

let highlighter: Promise<HighlighterCore> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [import("shiki/langs/typescript.mjs"), import("shiki/langs/python.mjs")],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

export async function highlight(code: string, lang: CodeLang) {
  const shiki = await getHighlighter();
  return shiki.codeToHtml(code, { lang: lang === "ts" ? "typescript" : "python", theme: THEME });
}
