import { useState } from 'react';
import CodeBlock from './CodeBlock';

const categoryColors = {
  'Data Fetching': 'bg-violet-500/10 text-violet-400 ring-violet-500/20',
  'Forms & Mutations': 'bg-blue-500/10 text-blue-400 ring-blue-500/20',
  'Component API': 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
  'Document Management': 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
  'Error Handling': 'bg-rose-500/10 text-rose-400 ring-rose-500/20',
};

export default function FeatureCard({ feature }) {
  const [activeTab, setActiveTab] = useState('both');

  return (
    <div id={feature.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden scroll-mt-24">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-bold text-white">{feature.title}</h2>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${categoryColors[feature.category] || 'bg-slate-500/10 text-slate-400 ring-slate-500/20'}`}>
                {feature.category}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
          </div>
        </div>
        {feature.highlight && (
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-emerald-400">✦</span>
            <span className="text-emerald-400 font-medium">{feature.highlight}</span>
          </div>
        )}
      </div>

      <div className="flex border-b border-slate-800">
        {['both', 'react19', 'react16'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'text-white bg-slate-800'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab === 'both' ? '对比视图' : tab === 'react19' ? 'React 19' : 'React 16'}
          </button>
        ))}
      </div>

      <div className="p-4">
        {activeTab === 'both' ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold ring-1 ring-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  React 19
                </span>
              </div>
              <p className="text-slate-400 text-xs mb-3">{feature.react19.summary}</p>
              <CodeBlock code={feature.react19.code} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-500/10 text-slate-400 text-xs font-semibold ring-1 ring-slate-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  React 16
                </span>
              </div>
              <p className="text-slate-400 text-xs mb-3">{feature.react16.summary}</p>
              <CodeBlock code={feature.react16.code} />
            </div>
          </div>
        ) : activeTab === 'react19' ? (
          <div>
            <p className="text-slate-400 text-sm mb-4">{feature.react19.summary}</p>
            <CodeBlock code={feature.react19.code} />
          </div>
        ) : (
          <div>
            <p className="text-slate-400 text-sm mb-4">{feature.react16.summary}</p>
            <CodeBlock code={feature.react16.code} />
          </div>
        )}
      </div>
    </div>
  );
}
