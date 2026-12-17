import { Head, Html, Main, NextScript, type DocumentProps } from "next/document";

// The English App Router keeps its own document. Only translated service
// pages use this static document, so no visitor detection or JS is required.
export default function LocalizedDocument({ __NEXT_DATA__ }: DocumentProps) {
  const language: string = __NEXT_DATA__.props.pageProps?.lang ?? "en-GB";
  return (
    <Html lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <Head />
      <body><Main /><NextScript /></body>
    </Html>
  );
}
