import type { Metadata } from "next";
import JsonFormatterTool from "./JsonFormatterTool";

export const metadata: Metadata = {
  title: "Free JSON Formatter & Validator Online",
  description: "Format, beautify, and validate JSON online. Paste your JSON and get instant pretty-print output. No login required. Works in your browser.",
  keywords: "json formatter, json beautifier, json validator, format json online, pretty print json",
  openGraph: {
    title: "Free JSON Formatter & Validator Online",
    description: "Format and validate JSON instantly. Free, no signup required.",
    type: "website",
  },
};

export default function JsonFormatterPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        Free JSON Formatter & Validator
      </h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Paste your JSON below to format, beautify, and validate it instantly.
        No login required — runs entirely in your browser.
      </p>

      <JsonFormatterTool />

      {/* SEO content — visible but below the fold */}
      <section className="mt-12 prose prose-slate dark:prose-invert max-w-none">
        <h2>What is a JSON Formatter?</h2>
        <p>A JSON formatter takes minified or unformatted JSON and adds proper indentation...</p>
        {/* Add your FAQ section here for SEO */}
      </section>
    </div>
  );
}