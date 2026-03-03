import { features, categories } from '../data/features';

export default function Sidebar({ activeCategory, setActiveCategory }) {
  const groupedFeatures = categories.reduce((acc, cat) => {
    acc[cat] = features.filter(f => f.category === cat);
    return acc;
  }, {});

  const scrollToFeature = (id) => {
    // 先清空过滤器，确保目标卡片存在于 DOM 中
    setActiveCategory(null);
    // 等待 React 重新渲染后再滚动，用两帧确保 DOM 已更新
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          // header 高度 64px + 额外间距 24px
          const offset = 88;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  };

  return (
    <aside className="w-64 shrink-0 hidden lg:block">
      <div className="sticky top-24">
        <div className="mb-4">
          <button
            onClick={() => setActiveCategory(null)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              !activeCategory
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            全部特性
          </button>
        </div>

        {Object.entries(groupedFeatures).map(([category, items]) => (
          <div key={category} className="mb-6">
            <button
              onClick={() => setActiveCategory(activeCategory === category ? null : category)}
              className="w-full text-left px-3 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
            >
              {category}
            </button>
            <ul className="mt-1 space-y-0.5">
              {items.map(feature => (
                <li key={feature.id}>
                  <a
                    href={`#${feature.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToFeature(feature.id);
                    }}
                    className="block px-3 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
                  >
                    {feature.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
