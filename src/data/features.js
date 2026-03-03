export const features = [
  {
    id: 'use-hook',
    title: 'use() Hook',
    category: 'Data Fetching',
    description: 'React 19 引入了 use() Hook，可以在渲染时读取 Promise 或 Context 的值，配合 Suspense 实现声明式数据获取。',
    react19: {
      summary: '原生支持 use() Hook，直接在组件中读取 Promise',
      code: `import { use, Suspense } from 'react';

function UserProfile({ userPromise }) {
  // 直接读取 Promise，Suspense 处理加载状态
  const user = use(userPromise);
  return <div>{user.name}</div>;
}

function App() {
  const userPromise = fetchUser(1);
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserProfile userPromise={userPromise} />
    </Suspense>
  );
}`,
    },
    react16: {
      summary: '需要 useEffect + useState 手动管理异步状态',
      code: `import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchUser(userId)
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error!</div>;
  return <div>{user.name}</div>;
}`,
    },
    highlight: '减少了大量样板代码，与 Suspense 深度整合',
  },
  {
    id: 'server-actions',
    title: 'Server Actions',
    category: 'Forms & Mutations',
    description: 'React 19 支持 Server Actions，允许直接在组件中定义服务端函数，通过 form action 属性无缝调用。',
    react19: {
      summary: 'form 的 action 属性支持直接传入异步函数',
      code: `// Server Component
async function submitForm(formData) {
  'use server';
  const name = formData.get('name');
  await db.users.create({ name });
}

function ContactForm() {
  return (
    <form action={submitForm}>
      <input name="name" type="text" />
      <button type="submit">Submit</button>
    </form>
  );
}`,
    },
    react16: {
      summary: '需要手动处理 fetch 请求和事件，额外配置 API 路由',
      code: `import { useState } from 'react';

function ContactForm() {
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    const formData = new FormData(e.target);
    
    try {
      await fetch('/api/submit', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.get('name')
        }),
        headers: { 'Content-Type': 'application/json' }
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" type="text" />
      <button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}`,
    },
    highlight: '消除客户端/服务端边界，无需手写 API 路由',
  },
  {
    id: 'use-form-status',
    title: 'useFormStatus',
    category: 'Forms & Mutations',
    description: 'useFormStatus 可以读取父级 form 的提交状态，让子组件感知表单状态而无需 prop drilling。',
    react19: {
      summary: '子组件直接读取父 form 状态，无需 props 传递',
      code: `import { useFormStatus } from 'react-dom';

function SubmitButton() {
  // 自动感知父级 form 的提交状态
  const { pending } = useFormStatus();
  
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

function MyForm() {
  return (
    <form action={serverAction}>
      <input name="email" type="email" />
      <SubmitButton />
    </form>
  );
}`,
    },
    react16: {
      summary: '需要通过 Context 或 Props 手动传递状态',
      code: `import { useState, createContext, useContext } from 'react';

const FormContext = createContext({ pending: false });

function SubmitButton() {
  // 需要通过 Context 读取状态
  const { pending } = useContext(FormContext);
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

function MyForm() {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPending(true);
    await submitData(new FormData(e.target));
    setPending(false);
  };

  return (
    <FormContext.Provider value={{ pending }}>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" />
        <SubmitButton />
      </form>
    </FormContext.Provider>
  );
}`,
    },
    highlight: '自动跨组件共享表单状态，无需 Context 样板',
  },
  {
    id: 'use-optimistic',
    title: 'useOptimistic',
    category: 'Forms & Mutations',
    description: 'useOptimistic 让乐观更新变得简单，在异步操作完成前展示预期结果，提升用户体验。',
    react19: {
      summary: '内置乐观更新，异步操作期间自动展示临时状态',
      code: `import { useOptimistic } from 'react';

function TodoList({ todos, addTodo }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo) => [...state, { ...newTodo, pending: true }]
  );

  const handleAdd = async (text) => {
    // 立即显示临时项目
    addOptimisticTodo({ id: Date.now(), text });
    // 实际提交到服务器
    await addTodo(text);
  };

  return (
    <ul>
      {optimisticTodos.map(todo => (
        <li key={todo.id} style={{ opacity: todo.pending ? 0.5 : 1 }}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}`,
    },
    react16: {
      summary: '需要手动管理乐观状态和错误回滚逻辑',
      code: `import { useState } from 'react';

function TodoList({ todos: initialTodos, addTodo }) {
  const [todos, setTodos] = useState(initialTodos);

  const handleAdd = async (text) => {
    const tempId = Date.now();
    const tempTodo = { id: tempId, text, pending: true };
    
    // 手动添加乐观项
    setTodos(prev => [...prev, tempTodo]);
    
    try {
      const newTodo = await addTodo(text);
      // 替换临时项为真实数据
      setTodos(prev => 
        prev.map(t => t.id === tempId ? newTodo : t)
      );
    } catch {
      // 手动回滚
      setTodos(prev => prev.filter(t => t.id !== tempId));
    }
  };

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} style={{ opacity: todo.pending ? 0.5 : 1 }}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}`,
    },
    highlight: '内置错误回滚，无需手写乐观更新的繁琐逻辑',
  },
  {
    id: 'ref-as-prop',
    title: 'ref 作为普通 prop',
    category: 'Component API',
    description: 'React 19 中 ref 可以像普通 prop 一样传递，无需再使用 forwardRef 包装。',
    react19: {
      summary: 'ref 直接作为 prop 传递，无需 forwardRef',
      code: `// 直接接收 ref 作为 prop
function Input({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}

function App() {
  const inputRef = useRef(null);
  
  return (
    <div>
      {/* 直接传递 ref */}
      <Input ref={inputRef} placeholder="Focus me" />
      <button onClick={() => inputRef.current.focus()}>
        Focus
      </button>
    </div>
  );
}`,
    },
    react16: {
      summary: '必须用 forwardRef 包装才能转发 ref',
      code: `import { forwardRef, useRef } from 'react';

// 必须用 forwardRef 包装
const Input = forwardRef(function Input(props, ref) {
  return <input ref={ref} {...props} />;
});

function App() {
  const inputRef = useRef(null);
  
  return (
    <div>
      <Input ref={inputRef} placeholder="Focus me" />
      <button onClick={() => inputRef.current.focus()}>
        Focus
      </button>
    </div>
  );
}`,
    },
    highlight: '简化组件 API，消除 forwardRef 的心智负担',
  },
  {
    id: 'document-metadata',
    title: 'Document Metadata',
    category: 'Document Management',
    description: 'React 19 支持在组件中直接使用 <title>、<meta>、<link> 标签，React 会自动将它们提升到 document head。',
    react19: {
      summary: '在组件中直接写 title/meta 标签，React 自动提升到 head',
      code: `function BlogPost({ post }) {
  return (
    <article>
      {/* 直接在组件中声明，React 自动处理 */}
      <title>{post.title} | My Blog</title>
      <meta name="description" content={post.excerpt} />
      <meta property="og:title" content={post.title} />
      <link rel="canonical" href={\`/posts/\${post.slug}\`} />
      
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}`,
    },
    react16: {
      summary: '需要 react-helmet 或 next/head 等第三方库',
      code: `import { Helmet } from 'react-helmet';
// 或者在 Next.js 中使用 next/head
// import Head from 'next/head';

function BlogPost({ post }) {
  return (
    <article>
      {/* 需要第三方库包装 */}
      <Helmet>
        <title>{post.title} | My Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <link rel="canonical" href={\`/posts/\${post.slug}\`} />
      </Helmet>
      
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}`,
    },
    highlight: '原生支持，无需安装额外依赖管理 SEO 元数据',
  },
  {
    id: 'asset-preloading',
    title: 'Asset 预加载 API',
    category: 'Document Management',
    description: 'React 19 提供了 preload、preinit 等资源预加载 API，可以在渲染时声明式地预加载资源。',
    react19: {
      summary: '内置 preload/prefetch API，声明式资源优化',
      code: `import { prefetchDNS, preconnect, preload, preinit } from 'react-dom';

function App() {
  // 在渲染时声明式预加载
  prefetchDNS('https://cdn.example.com');
  preconnect('https://api.example.com');
  preload('/fonts/inter.woff2', { as: 'font' });
  preinit('/scripts/analytics.js', { as: 'script' });

  return (
    <main>
      <h1>My App</h1>
    </main>
  );
}`,
    },
    react16: {
      summary: '需要在 HTML 或 Helmet 中手动添加 link 标签',
      code: `import { Helmet } from 'react-helmet';

function App() {
  return (
    <div>
      {/* 手动管理所有预加载提示 */}
      <Helmet>
        <link rel="dns-prefetch" href="https://cdn.example.com" />
        <link rel="preconnect" href="https://api.example.com" />
        <link 
          rel="preload" 
          href="/fonts/inter.woff2" 
          as="font" 
          crossOrigin="anonymous"
        />
        <script src="/scripts/analytics.js" async />
      </Helmet>
      
      <main>
        <h1>My App</h1>
      </main>
    </div>
  );
}`,
    },
    highlight: '在 JavaScript 代码中统一管理资源，而非分散在 HTML 中',
  },
  {
    id: 'error-boundaries',
    title: '增强的错误处理',
    category: 'Error Handling',
    description: 'React 19 改进了错误边界，提供更好的错误信息、onCaughtError/onUncaughtError 回调，并支持在 Suspense 中的错误恢复。',
    react19: {
      summary: '更详细的错误信息，新增 onCaughtError 等回调',
      code: `// createRoot 支持错误回调
const root = createRoot(document.getElementById('root'), {
  onCaughtError(error, errorInfo) {
    // 错误被错误边界捕获
    logError(error, errorInfo.componentStack);
  },
  onUncaughtError(error, errorInfo) {
    // 未被捕获的错误
    showErrorDialog(error);
  },
  onRecoverableError(error, errorInfo) {
    // 可恢复的错误（如 hydration 错误）
    logWarning(error);
  }
});

// 函数式错误边界（实验性）
function ErrorBoundary({ fallback, children }) {
  return (
    <React.ErrorBoundary fallback={<Error />}>
      {children}
    </React.ErrorBoundary>
  );
}`,
    },
    react16: {
      summary: '只能用类组件实现错误边界',
      code: `import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // 手动上报错误
    logErrorToService(error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}

// 使用时必须包装类组件
function App() {
  return (
    <ErrorBoundary fallback={<ErrorPage />}>
      <UserProfile />
    </ErrorBoundary>
  );
}`,
    },
    highlight: '不再强制使用类组件，错误信息更详细完整',
  },
  {
    id: 'context-improvements',
    title: 'Context 简化',
    category: 'Component API',
    description: 'React 19 中可以直接将 <Context> 作为 Provider 使用，无需再写 <Context.Provider>。',
    react19: {
      summary: '直接用 <Context> 代替 <Context.Provider>',
      code: `import { createContext, use } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    // 直接使用 Context 作为 Provider
    <ThemeContext value="dark">
      <Page />
    </ThemeContext>
  );
}

function Page() {
  // use() 可以在条件语句中调用
  const theme = use(ThemeContext);
  return <div className={theme}>Content</div>;
}`,
    },
    react16: {
      summary: '必须使用 <Context.Provider> 包装',
      code: `import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    // 必须写 .Provider
    <ThemeContext.Provider value="dark">
      <Page />
    </ThemeContext.Provider>
  );
}

function Page() {
  // useContext 不能在条件语句中调用
  const theme = useContext(ThemeContext);
  return <div className={theme}>Content</div>;
}`,
    },
    highlight: '更简洁的语法，use() 比 useContext 更灵活',
  },
];

export const categories = [...new Set(features.map(f => f.category))];
