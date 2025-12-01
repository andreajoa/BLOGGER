import React, { useMemo, useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { createClient } from '@supabase/supabase-js';

const css = `
<style>
.lux-article{font-family:'Merriweather','Georgia','Times New Roman',serif;color:#2F3D3C;line-height:1.9;max-width:100%;margin:0 auto;padding:0 1.5rem}
.lux-article h1{font-family:'Times New Roman',Times,serif;font-weight:400;color:#124C3F;font-size:2.4em;margin:0 0 .75rem}
.lux-article h2{font-family:'Merriweather','Georgia',serif;font-weight:500;color:#145C44;font-size:1.8em;margin:2rem 0 .75rem;border-bottom:4px solid #D4AF37;padding-bottom:.25rem}
.lux-article p{font-family:'Merriweather','Georgia','Times New Roman',serif;font-weight:400;font-size:1.06em;margin:0 0 1.25rem;text-align:justify}
.lux-article ul{margin:.5rem 0 1.25rem 1.5rem}
.lux-callout{background:#E8F3F7;color:#166A5D;border-left:8px solid #D4AF37;border-radius:14px;padding:1rem 1.25rem;font-style:italic;box-shadow:0 2px 0 rgba(0,0,0,.04);margin:1rem 0 1.25rem}
</style>`;

function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function num(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

const pools = {
  en: {
    creative:{
      intro:[`In ${new Date().getFullYear()}, topic gains sharp focus: a story guided by clear goals and observable results.`],
      plan:[`Action map: define objective, transform into observable steps, and execute short cycles.`],
      meth:[`Structure: scope delimitation, variables, validated instruments, and reproducible procedures.`],
      apps:[`Practical applications with gains between ${num(8,18)}% and ${num(19,32)}%.`],
      metrics:[`One main metric, two diagnostics, and one guardrail.`],
      faq:[`How long? ${num(7,14)} days.`],
      concl:[`Choose one lever, execute fast, and measure.`]
    },
    professional:{
      intro:[`topic treated with practical rigor: clear intent, measurable action, objective reporting.`],
      plan:[`Prioritize one lever, execute minimal change, and measure by step.`],
      meth:[`Delimitation, instruments, procedures, analysis with guardrails.`],
      apps:[`Typical gains between ${num(8,16)}% and ${num(17,29)}%.`],
      metrics:[`Evidence by step confirms leverage.`],
      faq:[`Cycles of ${num(7,14)} days.`],
      concl:[`Executive closing: clarity, cadence, predictable advance.`]
    }
  },
  pt: {
    professional:{
      intro:[`topic tratado com rigor prático: intenção clara, ação mensurável e relato objetivo.`],
      plan:[`Priorizar uma alavanca, executar mudança mínima e medir por etapa.`],
      meth:[`Delimitação, instrumentos, procedimentos e análise com guardrails.`],
      apps:[`Ganhos típicos entre ${num(8,16)}% e ${num(17,29)}%.`],
      metrics:[`Evidência por etapa confirma alavanca.`],
      faq:[`Ciclos de ${num(7,14)} dias.`],
      concl:[`Fechamento: clareza, cadência e avanço previsível.`]
    }
  }
};

function generateArticle({ topic, language, wordCount, style }){
  const lang = ['pt','en'].includes(language)?language:'en';
  const P = (pools[lang][style] || pools[lang].professional);
  const year = new Date().getFullYear();
  let title = lang==='pt'?`${topic} em ${year}: ${style==='creative'?'Narrativa sólida':'Estratégia profissional'}`:`${topic} in ${year}: ${style==='creative'?'Solid narrative':'Professional strategy'}`;
  let content = `${css}<section class="lux-article"><h1>${title}</h1>`;
  const hook = lang==='pt'?`Estrutura objetiva para ${topic} com foco em clareza, evidência e aplicabilidade em ${year}.`:`Objective structure for ${topic}, focused on clarity, evidence, and applicability in ${year}.`;
  content += `<div class="lux-callout">${hook}</div>`;
  const H = lang==='pt'?{intro:'Introdução',plan:'Plano de Ação',meth:'Método e Estrutura',apps:'Aplicações',metrics:'Métricas',faq:'Perguntas',concl:'Conclusão'}:{intro:'Introduction',plan:'Action Plan',meth:'Method and Structure',apps:'Applications',metrics:'Metrics',faq:'FAQs',concl:'Conclusion'};
  content += `<h2>${H.intro}</h2><p>${pick(P.intro)}</p>`;
  content += `<h2>${H.plan}</h2><p>${pick(P.plan)}</p>`;
  if (wordCount > 500) content += `<h2>${H.meth}</h2><p>${pick(P.meth)}</p>`;
  if (wordCount > 800) content += `<h2>${H.apps}</h2><p>${pick(P.apps)}</p>`;
  if (wordCount > 1200) content += `<h2>${H.metrics}</h2><p>${pick(P.metrics)}</p>`;
  content += `<h2>${H.faq}</h2><ul>${P.faq.map(f=>`<li>${f}</li>`).join('')}</ul>`;
  content += `<h2>${H.concl}</h2><p>${pick(P.concl)}</p>`;
  content += `</section>`;
  return { title, content, wordCount, language: lang, style, createdAt: new Date().toISOString() };
}

export default function IndexPage(){
  const [topic,setTopic]=useState('Growth');
  const [language,setLanguage]=useState('en');
  const [style,setStyle]=useState('professional');
  const [wordCount,setWordCount]=useState(1200);
  const [article,setArticle]=useState(null);

  const description = useMemo(()=>{
    if(!article) return 'Create professional articles in minutes';
    const tmp = document.createElement('div');
    tmp.innerHTML = article.content;
    const p = tmp.querySelector('.lux-article p');
    return p ? (p.textContent||'').slice(0,300) : article.title;
  },[article]);

  useEffect(()=>{
    if(typeof window==='undefined') return;
  },[]);

  const onGenerate=()=>{
    const a = generateArticle({ topic, language, wordCount, style });
    setArticle(a);
  };

  const slugify = (s)=> s.toLowerCase().replace(/[^a-z0-9\s-]/g,'').trim().replace(/\s+/g,'-').replace(/-+/g,'-');
  const onPublish = async ()=>{
    if(!article) return;
    const url = process.env.GATSBY_SUPABASE_URL;
    const key = process.env.GATSBY_SUPABASE_ANON_KEY;
    if(!url || !key){
      alert('Supabase env missing. Set GATSBY_SUPABASE_URL and GATSBY_SUPABASE_ANON_KEY');
      return;
    }
    const supabase = createClient(url, key);
    const slugBase = slugify(article.title);
    const slug = `${slugBase}-${Math.floor(Math.random()*10000)}`;
    const { error } = await supabase.from('articles').insert({ slug, title: article.title, content: article.content, language: article.language, createdAt: article.createdAt });
    if(error){ alert('Publish error: '+error.message); return; }
    const path = `/articles/${slug}`;
    alert(`Published: ${path}`);
    if(typeof window!=='undefined') window.open(path, '_blank');
  };

  const canonical = typeof window!=='undefined'?`${location.origin}${location.pathname}`:'/'
  const locale = language==='pt'?'pt_BR':'en_US';
  const title = article?article.title:'Blog Writer ULTRA';
  const image = '/icon-192.png';

  return (
    <main style={{fontFamily:'Inter, system-ui'}}>
      <Helmet>
        <html lang={language} />
        <title>{title}</title>
        <link rel="canonical" href={canonical} />
        <meta name="description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        <meta property="og:locale" content={locale} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <link rel="alternate" hrefLang="en-us" href={canonical} />
        <link rel="alternate" hrefLang="en-gb" href={canonical} />
        <link rel="alternate" hrefLang="en-au" href={canonical} />
        <link rel="alternate" hrefLang="en-ca" href={canonical} />
        <link rel="alternate" hrefLang="x-default" href={canonical} />
        <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"WebSite","name":"Blog Writer ULTRA","url":canonical})}</script>
        {article && <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"Article","headline":article.title,"inLanguage":article.language,"datePublished":article.createdAt,"dateModified":article.createdAt,"author":{"@type":"Organization","name":"Blog Writer ULTRA"},"publisher":{"@type":"Organization","name":"Blog Writer ULTRA"},"mainEntityOfPage":canonical,"description":description,"image":image})}</script>}
      </Helmet>
      <section style={{maxWidth:980,margin:'0 auto',padding:'1rem'}}>
        <h1>Blog Writer ULTRA</h1>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'1rem',marginTop:'1rem'}}>
          <input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Topic" style={{padding:'.6rem',border:'1px solid #ccc',borderRadius:8}} />
          <select value={language} onChange={e=>setLanguage(e.target.value)} style={{padding:'.6rem',border:'1px solid #ccc',borderRadius:8}}>
            <option value="en">English</option>
            <option value="pt">Português</option>
          </select>
          <select value={style} onChange={e=>setStyle(e.target.value)} style={{padding:'.6rem',border:'1px solid #ccc',borderRadius:8}}>
            <option value="professional">Professional</option>
            <option value="creative">Creative</option>
          </select>
          <input type="number" value={wordCount} onChange={e=>setWordCount(parseInt(e.target.value||'0'))} min={300} max={3000} style={{padding:'.6rem',border:'1px solid #ccc',borderRadius:8}} />
        </div>
        <div style={{display:'flex',gap:'.75rem',marginTop:'1rem'}}>
          <button onClick={onGenerate} style={{padding:'.8rem 1.2rem',border:'1px solid #111',borderRadius:8,background:'#111',color:'#fff',fontWeight:700}}>Generate Article</button>
          <button onClick={onPublish} disabled={!article} style={{padding:'.8rem 1.2rem',border:'1px solid #0a7f3b',borderRadius:8,background:'#0a7f3b',color:'#fff',fontWeight:700,opacity:article?1:.6,cursor:article?'pointer':'not-allowed'}}>Publish</button>
        </div>
        <div id="articleContent" style={{marginTop:'1.5rem'}} dangerouslySetInnerHTML={{__html: article?article.content:''}} />
      </section>
    </main>
  );
}

export const Head = () => (
  <>
    <meta name="robots" content="index,follow" />
  </>
);
