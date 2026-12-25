// Only transform rendered prose. Leave code, URLs and the Markdown sources intact.
function normalize(html, title, strip) {
  let anchor = ''
  html = html.replace(/^\s*<h1\b([^>]*)>(.*?)<\/h1>/i, (all, attrs, text) => {
    if (strip(text).trim() !== title.trim()) return all
    anchor = (attrs.match(/\bid="[^"]+"/) || [''])[0]
    return ''
  })
  html = html.replace(/<blockquote>\s*<p><strong>版权声明：(?:keafmd)?<\/strong>(?:(?!<\/blockquote>)[\s\S])*?博主原文链接：(?:(?!<\/blockquote>)[\s\S])*?<\/blockquote>/g, '')
  html = html.split(/(<pre\b[^>]*>[\s\S]*?<\/pre>|<code\b[^>]*>[\s\S]*?<\/code>|<[^>]+>)/gi)
    .map((s,i) => i%2 ? s : s.replace(/==([^=\s](?:[^=\n]*[^=\s])?)==/g,'<mark>$1</mark>')).join('')
  html = html.replace(/==(<(?:strong|b)>[^<>]+<\/(?:strong|b)>)==/g,'<mark>$1</mark>')
  html = html.replace(/==([^<>=\n]+(?:<code>[^<>]+<\/code>[^<>=\n]*)+)==/g,'<mark>$1</mark>')
  // Preserve original fragment IDs. Reserve h1 for the article title.
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map(m=>Number(m[1]))
  const ranks = [...new Set(levels)].sort()
  html = html.replace(/<(\/?)(?:h)([1-6])(?=[\s>])/g, (_,slash,n) =>
    '<'+slash+'h'+Math.min(6,2+ranks.indexOf(Number(n))))
  return {html,anchor}
}
hexo.extend.helper.register('readingData', function (post) {
  const {html,anchor} = normalize(post.content,post.title,this.strip_html)
  const body = this.strip_html(html.replace(/<td class="gutter">[\s\S]*?<\/td>/g,'').replace(/<br\s*\/?>/g,' '))
    .replace(/&(?:#\w+|\w+);/g,' ')
  const cn = (body.match(/[\u3400-\u9fff]/g)||[]).length
  const en = (body.match(/[a-zA-Z0-9_]+/g)||[]).length
  const topics = p => [...p.tags.map(t=>t.name),...p.categories.map(t=>t.name)].map(s=>s.toLowerCase())
  const keys = new Set(topics(post))
  const score = p => topics(p).filter(k=>keys.has(k)).length
  const related = this.site.posts.toArray().filter(p=>p.path!==post.path && score(p))
    .sort((a,b)=>score(b)-score(a)||b.date-a.date).slice(0,3)
  return {html,anchor,related,count:cn+en,minutes:Math.max(1,Math.ceil(cn/300+en/160))}
})
