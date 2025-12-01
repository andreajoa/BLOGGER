const { createClient } = require('@supabase/supabase-js');

exports.createPages = async ({ actions, reporter }) => {
  const { createPage } = actions;
  const url = process.env.SUPABASE_URL || process.env.GATSBY_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY || process.env.GATSBY_SUPABASE_ANON_KEY;
  if (!url || !key) {
    reporter.info('Supabase env not set — skipping dynamic article pages. Set SUPABASE_URL and SUPABASE_ANON_KEY.');
    return;
  }
  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase.from('articles').select('slug,title,content,language,createdAt');
    if (error) {
      reporter.warn('Supabase fetch error: ' + error.message);
      return;
    }
    (data||[]).forEach(row => {
      createPage({
        path: `/articles/${row.slug}`,
        component: require.resolve('./src/templates/article.jsx'),
        context: row
      });
    });
    reporter.info(`Created ${data ? data.length : 0} article pages.`);
  } catch (e) {
    reporter.warn('createPages error: ' + e.message);
  }
};

