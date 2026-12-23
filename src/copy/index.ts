import { en, type Copy } from "./en";
import { it } from "./it";
import { nl } from "./nl";
import { pt } from "./pt";

interface LanguageOption {
  code: string;
  tag: string;
  locale: string;
  country: "gb" | "br" | "it" | "nl";
  label: string;
  prefix: string;
  copy: Copy;
}

export const languages: LanguageOption[] = [
  { code: "en", tag: "en", locale: "en_GB", country: "gb", label: "English", prefix: "", copy: en },
  { code: "pt", tag: "pt-BR", locale: "pt_BR", country: "br", label: "Português", prefix: "/pt", copy: pt },
  { code: "it", tag: "it", locale: "it_IT", country: "it", label: "Italiano", prefix: "/it", copy: it },
  { code: "nl", tag: "nl", locale: "nl_NL", country: "nl", label: "Nederlands", prefix: "/nl", copy: nl },
];

export type Language = LanguageOption;

export const languagePaths = () =>
  languages.map((language) => ({
    params: { lang: language.prefix.slice(1) || undefined },
    props: { language },
  }));
