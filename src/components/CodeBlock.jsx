export default function CodeBlock({ code, language = 'jsx' }) {
  return (
    <div className="relative group">
      <div className="absolute top-3 right-3 text-xs text-slate-600 font-mono uppercase tracking-wider z-10">
        {language}
      </div>
      <pre className="bg-slate-950 border border-slate-800/60 rounded-xl p-5 overflow-x-auto text-[13px] leading-relaxed">
        <code className="text-slate-300 font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
