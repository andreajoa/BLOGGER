import React from 'react';
import { Helmet } from 'react-helmet';

export default function ArticleTemplate({ pageContext }){
  const { title, content, language, createdAt, slug } = pageContext || {};
  const description = (()=>{
    if(!content) return title;
    const div = typeof window!=='undefined'?document.createElement('div'):null;
    if(!div) return title;
    div.innerHTML = content;
    const p = div.querySelector('.lux-article p');
    return p ? (p.textContent||'').slice(0,300) : title;
  })();
  const canonical = typeof window!=='undefined'?`${location.origin}/articles/${slug}`:`/articles/${slug}`;
  const locale = language==='pt'?'pt_BR':'en_US';
  const image = '/icon-192.png';
  return (
    <main>
      <Helmet>
        <html lang={language||'en'} />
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
        <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"Article","headline":title,"inLanguage":language||'en',"datePublished":createdAt,"dateModified":createdAt,"author":{"@type":"Organization","name":"Blog Writer ULTRA"},"publisher":{"@type":"Organization","name":"Blog Writer ULTRA"},"mainEntityOfPage":canonical,"description":description,"image":image})}</script>
      </Helmet>
      <div id="articleContent" dangerouslySetInnerHTML={{__html: content}} />
    </main>
  );
}

