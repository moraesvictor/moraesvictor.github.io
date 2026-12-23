import { en } from "./en";
import { nl } from "./nl";
import { pt } from "./pt";

export const languages = [
  { code: "en", tag: "en", label: "English", prefix: "", copy: en },
  { code: "pt", tag: "pt-BR", label: "Português", prefix: "/pt", copy: pt },
  { code: "nl", tag: "nl", label: "Nederlands", prefix: "/nl", copy: nl },
];

export type Language = (typeof languages)[number];

export const languagePaths = () =>
  languages.map((language) => ({
    params: { lang: language.prefix.slice(1) || undefined },
    props: { language },
  }));
