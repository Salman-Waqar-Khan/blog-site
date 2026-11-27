import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, Clock3, Feather, Search, Sparkles } from 'lucide-react'

const API = 'https://jsonplaceholder.typicode.com/posts'
const categories = ['All stories', 'Mindful living', 'Culture & ideas', 'The creative life', 'Notes from nature']
const themes = [
  { name: 'Mindful living', color: 'bg-[#e8ece3] text-[#586c4c]', label: 'MINDFUL LIVING' },
  { name: 'Culture & ideas', color: 'bg-[#f2e6df] text-[#a36348]', label: 'CULTURE & IDEAS' },
  { name: 'The creative life', color: 'bg-[#e9e5f0] text-[#76648c]', label: 'THE CREATIVE LIFE' },
  { name: 'Notes from nature', color: 'bg-[#e4eceb] text-[#557471]', label: 'NOTES FROM NATURE' },
]
const coverGradients = ['from-[#dfe6d5] to-[#c8d1bd]', 'from-[#eadbd0] to-[#d9bba8]', 'from-[#dfd8e9] to-[#c4b8d5]', 'from-[#d3e2df] to-[#b5cfca]', 'from-[#e9e3cf] to-[#d8ceaa]']
const coverShapes = ['◒', '✳', '◉', '❋', '◌']
const readingTime = (body = '') => `${Math.max(2, Math.ceil(body.split(' ').length / 45))} min read`
const titleCase = (text = '') => text.charAt(0).toUpperCase() + text.slice(1)

function Header({ onHome, onCategory, activeCategory, query, setQuery }) {
  return <header className="sticky top-0 z-30 border-b border-[#e9e7df]/80 bg-paper/90 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
      <button onClick={onHome} className="group flex items-center gap-3 text-left" aria-label="Go to home">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition-transform group-hover:rotate-[-8deg]"><Feather size={18} /></span>
        <span><span className="block font-display text-xl leading-none tracking-tight">The Daily Journal</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.22em] text-stone-500">Stories for curious minds</span></span>
      </button>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Categories">
        {categories.slice(1, 4).map((item) => <button key={item} onClick={() => onCategory(item)} className={`text-[11px] font-semibold transition-colors ${activeCategory === item ? 'text-moss' : 'text-stone-600 hover:text-ink'}`}>{item}</button>)}
      </nav>
      <label className="hidden w-48 items-center gap-2 rounded-full border border-[#e3e0d7] bg-white/70 px-3 py-2 sm:flex"><Search size={14} className="text-stone-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a story..." className="w-full bg-transparent text-xs outline-none placeholder:text-stone-400" /></label>
      <button onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })} className="rounded-full bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-moss">Explore stories</button>
    </div>
  </header>
}

function StoryCard({ post, index, onDetails }) {
  const theme = themes[index % themes.length]
  return <article className="story-card group overflow-hidden rounded-[5px] border border-[#e8e5dc] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
    <button className={`relative grid h-48 w-full place-items-center overflow-hidden bg-gradient-to-br ${coverGradients[index % coverGradients.length]}`} onClick={() => onDetails(post)} aria-label={`Read ${titleCase(post.title)}`}>
      <span className="absolute -right-7 -top-12 h-44 w-44 rounded-full border border-white/50" /><span className="absolute -bottom-14 -left-6 h-44 w-44 rounded-full border border-white/50" /><span className="cover-mark relative font-display text-[94px] leading-none text-white/80 transition duration-500 group-hover:scale-110">{coverShapes[index % coverShapes.length]}</span>
      <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[.18em] text-ink/45">VOL. {String(index + 1).padStart(2, '0')}</span><span className="absolute right-4 top-4 rounded-full bg-white/55 px-2.5 py-1 text-[9px] font-bold tracking-[.13em] text-ink/70">{theme.label}</span>
    </button>
    <div className="p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2 text-[10px] font-medium text-stone-400"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#e9ece3] text-[8px] font-bold text-moss">{post.userId}</span><span>By Journal Editor</span><span className="mx-1 h-0.5 w-0.5 rounded-full bg-stone-300" /><Clock3 size={11} /><span>{readingTime(post.body)}</span></div>
      <h2 className="mb-2 font-display text-[21px] leading-[1.25] tracking-[-.02em] text-ink">{titleCase(post.title)}</h2>
      <p className="mb-5 line-clamp-3 text-[13px] leading-6 text-stone-500">{titleCase(post.body)}.</p>
      <button onClick={() => onDetails(post)} className="inline-flex items-center gap-2 text-[11px] font-bold text-moss transition-all hover:gap-3">Read the story <ArrowRight size={14} /></button>
    </div>
  </article>
}

function SkeletonCard() {
  return <div className="animate-pulse overflow-hidden rounded-[5px] border border-[#e8e5dc] bg-white"><div className="h-48 bg-[#e8e7df]" /><div className="space-y-3 p-6"><div className="h-3 w-2/5 rounded bg-[#eeede7]" /><div className="h-6 w-4/5 rounded bg-[#eeede7]" /><div className="h-3 rounded bg-[#eeede7]" /><div className="h-3 w-3/4 rounded bg-[#eeede7]" /></div></div>
}

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedPost, setSelectedPost] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All stories')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch(API, { signal: controller.signal }).then((response) => { if (!response.ok) throw new Error('We couldn’t reach the journal right now. Please try again.') ; return response.json() })
      .then((data) => setPosts(data)).catch((err) => { if (err.name !== 'AbortError') setError(err.message || 'Something went wrong while loading stories.') }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [])

  const visiblePosts = useMemo(() => posts.filter((post, index) => {
    const theme = themes[index % themes.length].name
    const matchesCategory = activeCategory === 'All stories' || theme === activeCategory
    const matchesSearch = `${post.title} ${post.body}`.toLowerCase().includes(query.toLowerCase().trim())
    return matchesCategory && matchesSearch
  }), [posts, activeCategory, query])
  const openHome = () => { setSelectedPost(null); setActiveCategory('All stories'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const pickCategory = (category) => { setActiveCategory(category); setSelectedPost(null); document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' }) }

  return <div className="min-h-screen bg-paper text-ink">
    <Header onHome={openHome} onCategory={pickCategory} activeCategory={activeCategory} query={query} setQuery={setQuery} />
    {selectedPost ? <main className="mx-auto min-h-[75vh] max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
      <button onClick={() => setSelectedPost(null)} className="mb-9 inline-flex items-center gap-2 text-xs font-semibold text-stone-500 transition hover:text-ink"><ArrowLeft size={15} /> Back to all stories</button>
      <article className="mx-auto max-w-3xl">
        <div className={`relative mb-10 grid h-56 place-items-center overflow-hidden bg-gradient-to-br sm:h-80 ${coverGradients[(selectedPost.id - 1) % coverGradients.length]}`}><span className="absolute -right-8 -top-16 h-72 w-72 rounded-full border border-white/50" /><span className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full border border-white/50" /><span className="font-display text-[130px] text-white/80">{coverShapes[(selectedPost.id - 1) % coverShapes.length]}</span><span className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[.2em] text-ink/45">THE DAILY JOURNAL · VOL. {String(selectedPost.id).padStart(2, '0')}</span></div>
        <span className={`rounded-full px-3 py-1.5 text-[9px] font-bold tracking-[.16em] ${themes[(selectedPost.id - 1) % themes.length].color}`}>{themes[(selectedPost.id - 1) % themes.length].label}</span>
        <h1 className="mb-5 mt-5 font-display text-4xl leading-[1.12] tracking-[-.03em] sm:text-6xl">{titleCase(selectedPost.title)}</h1>
        <div className="mb-9 flex items-center gap-3 border-b border-[#e6e3da] pb-7 text-xs text-stone-500"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#e9ece3] font-bold text-moss">{selectedPost.userId}</span><span><b className="block text-ink">Journal Editor</b><span className="mt-1 block">{readingTime(selectedPost.body)} · Issue {selectedPost.id}</span></span><span className="ml-auto flex items-center gap-1.5"><BookOpen size={14} /> Journal entry</span></div>
        <p className="whitespace-pre-line font-display text-xl leading-[1.9] text-stone-700 sm:text-2xl">{titleCase(selectedPost.body)}.</p>
        <div className="mt-12 border-t border-[#e6e3da] pt-7"><p className="font-display text-xl">Enjoyed this story?</p><button onClick={() => { setSelectedPost(null); document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' }) }} className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-moss">Discover another <ArrowRight size={14} /></button></div>
      </article>
    </main> : <>
      <main>
        <section className="relative overflow-hidden border-b border-[#e9e7df]">
          <div className="pointer-events-none absolute -right-20 top-0 h-[460px] w-[460px] rounded-full border border-[#e5e2d7] sm:right-[7%] sm:top-[-45px]"><div className="absolute inset-10 rounded-full border border-[#e5e2d7]" /><div className="absolute inset-24 rounded-full border border-[#e5e2d7]" /></div>
          <div className="relative mx-auto grid max-w-7xl gap-8 px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20 md:grid-cols-[1.15fr_.85fr] md:items-center lg:px-12 lg:py-24">
            <div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e4e1d7] bg-white/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.19em] text-moss"><Sparkles size={12} /> A little space to think</div><h1 className="max-w-2xl font-display text-[48px] leading-[.99] tracking-[-.045em] sm:text-7xl lg:text-[88px]">Words for the <span className="italic text-moss">in-between.</span></h1><p className="mt-6 max-w-md text-sm leading-7 text-stone-500 sm:text-base">Small observations, fresh perspectives, and stories worth slowing down for. Pour a cup and stay a while.</p><button onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })} className="mt-8 inline-flex items-center gap-3 rounded-full bg-moss px-5 py-3 text-xs font-semibold text-white transition hover:bg-ink">Find your next read <ArrowDown size={14} /></button></div>
            <div className="relative hidden min-h-[280px] items-center justify-center md:flex"><div className="relative h-[290px] w-[290px] rotate-[-5deg] border border-[#d8d5ca] bg-[#eeece4] p-3 shadow-[0_16px_40px_rgba(33,39,30,.08)]"><div className="relative flex h-full flex-col items-center justify-center overflow-hidden border border-[#dedbd0] bg-[#e5e4d8]"><span className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#d0d7c6]" /><span className="absolute -bottom-20 -left-7 h-60 w-60 rounded-full border border-white/70" /><span className="relative font-display text-[120px] text-[#718064]/70">✳</span><span className="relative mt-[-6px] text-[9px] font-bold uppercase tracking-[.26em] text-[#657257]">A slower kind of story</span></div><span className="absolute -bottom-7 -right-7 rotate-[7deg] bg-[#d6ae89] px-4 py-2 font-display text-lg italic text-white shadow-md">Take your time.</span></div><div className="absolute bottom-4 left-1/2 h-20 w-20 translate-x-[132px] rounded-full border border-[#e0ddd3]" /></div>
          </div>
        </section>
        <section id="stories" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end"><div><p className="mb-2 text-[9px] font-bold uppercase tracking-[.24em] text-clay">THE READING ROOM</p><h2 className="font-display text-4xl tracking-[-.03em] sm:text-5xl">Latest stories<span className="text-moss">.</span></h2></div><p className="max-w-xs text-xs leading-6 text-stone-500">Ideas to wander through, from the everyday to the unexpected.</p></div>
          <div className="mb-7 flex gap-2 overflow-x-auto pb-2">{categories.map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold transition ${activeCategory === category ? 'border-ink bg-ink text-white' : 'border-[#e4e1d8] bg-white/70 text-stone-500 hover:border-moss hover:text-moss'}`}>{category}</button>)}</div>
          {loading && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}</div>}
          {!loading && error && <div role="alert" className="rounded border border-[#e8c9bd] bg-[#f8eee9] p-7 text-center"><p className="font-display text-2xl">A little pause</p><p className="mt-2 text-sm text-stone-600">{error}</p><button onClick={() => window.location.reload()} className="mt-4 rounded-full bg-ink px-4 py-2 text-xs text-white">Try again</button></div>}
          {!loading && !error && visiblePosts.length > 0 && <><div className="mb-4 flex items-center justify-between text-[10px] text-stone-400"><span>{visiblePosts.length} stories to explore</span><span className="hidden sm:block">A new perspective is just a page away <ArrowRight size={12} className="ml-1 inline" /></span></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visiblePosts.map((post) => <StoryCard key={post.id} post={post} index={post.id - 1} onDetails={setSelectedPost} />)}</div></>}
          {!loading && !error && visiblePosts.length === 0 && <div className="rounded border border-[#e8e5dc] bg-white p-10 text-center"><p className="font-display text-2xl">No stories found</p><p className="mt-2 text-sm text-stone-500">Try a different search or category.</p><button onClick={() => { setQuery(''); setActiveCategory('All stories') }} className="mt-4 text-xs font-bold text-moss">Clear filters <ArrowRight className="ml-1 inline" size={13} /></button></div>}
        </section>
        <section className="border-y border-[#e8e5dc] bg-[#efeee8]"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-12 lg:px-12"><div><p className="mb-2 text-[9px] font-bold uppercase tracking-[.2em] text-clay">A NOTE TO YOURSELF</p><p className="font-display text-2xl sm:text-3xl">Make room for a good story.</p></div><div className="flex items-center gap-2 text-[11px] text-stone-500"><Check size={15} className="text-moss" /> No noise. Just words worth keeping.</div></div></section>
      </main>
      <footer className="bg-ink text-white"><div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Feather size={16} /></span><div><p className="font-display text-lg">The Daily Journal</p><p className="text-[9px] tracking-[.12em] text-white/50">A LITTLE INSPIRATION, EVERY DAY.</p></div></div><p className="text-[10px] text-white/45">Made for curious minds, wherever they wander.</p><p className="text-[10px] text-white/45">© 2025 The Daily Journal</p></div></footer>
    </>}
  </div>
}

export default App
